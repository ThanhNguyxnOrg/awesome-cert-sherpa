#!/usr/bin/env npx tsx
/**
 * validate-bank.ts — Question Bank YAML Validator (Ajv-based)
 *
 * Validates schema, globally unique IDs, answer indexes and assessment quality
 * invariants that are easy to regress during bulk content additions.
 *
 * Exit 0 = all valid · Exit 1 = errors found
 */

import Ajv from "ajv";
import addFormats from "ajv-formats";
import { globSync } from "fast-glob";
import { readFileSync } from "fs";
import { parse } from "yaml";
import { resolve, relative } from "path";

const schemaPath = resolve(__dirname, "..", "bank", "schema.json");
const schema = JSON.parse(readFileSync(schemaPath, "utf-8"));
const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);
const validate = ajv.compile(schema);

const bankDir = resolve(__dirname, "..", "bank");
const files = globSync(["**/*.yml", "**/*.yaml"], {
  cwd: bankDir,
  absolute: true,
  ignore: ["**/node_modules/**"],
});

if (files.length === 0) {
  console.log("⚠  No YAML files found in bank/");
  process.exit(0);
}

console.log(`\n🔍 Validating ${files.length} bank file(s)...\n`);

const globalIds = new Map<string, string>();
const globalPrompts = new Map<string, string>();
let totalErrors = 0;
let totalQuestions = 0;
let mappedQuestions = 0;

for (const file of files) {
  const rel = relative(process.cwd(), file);
  const errors: string[] = [];
  let doc: unknown;

  try {
    doc = parse(readFileSync(file, "utf-8"));
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : String(e);
    errors.push(`YAML parse error — ${msg}`);
    printFileResult(rel, errors);
    totalErrors += errors.length;
    continue;
  }

  const valid = validate(doc);
  if (!valid && validate.errors) {
    for (const err of validate.errors) {
      errors.push(`${err.instancePath || "/"} ${err.message ?? "unknown schema error"}`);
    }
  }

  const bank = doc as {
    meta?: Record<string, unknown>;
    questions?: Array<Record<string, unknown>>;
  };

  const weights = bank.meta?.domainWeights;
  const nextWeights = bank.meta?.nextDomainWeights;
  for (const [name, value] of [["domainWeights", weights], ["nextDomainWeights", nextWeights]] as const) {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      const entries = Object.values(value).filter((v): v is number => typeof v === "number");
      const sum = entries.reduce((acc, n) => acc + n, 0);
      if (entries.length !== Object.keys(value).length || Math.abs(sum - 100) > 0.11) {
        errors.push(`meta/${name}: weights must sum to 100 (currently ${sum.toFixed(2)})`);
      }
    }
  }

  if (Array.isArray(bank.questions)) {
    totalQuestions += bank.questions.length;
    const answerCountsByChoiceCount = new Map<number, Map<number, number>>();
    const choiceCounts = new Map<number, number>();
    let bankMapped = 0;

    for (let i = 0; i < bank.questions.length; i++) {
      const q = bank.questions[i];
      const qId = typeof q.id === "string" ? q.id : `[index ${i}]`;
      const label = `questions/${i} (${qId})`;

      if (typeof q.id === "string") {
        if (globalIds.has(q.id)) {
          errors.push(`${label}: duplicate id — first seen in ${globalIds.get(q.id)}`);
        } else {
          globalIds.set(q.id, rel);
        }
      }

      const choices = Array.isArray(q.choices) ? q.choices : [];
      const answerIndex = q.answerIndex;
      if (typeof answerIndex === "number" && Number.isInteger(answerIndex)) {
        if (answerIndex < 0 || answerIndex >= choices.length) {
          errors.push(`${label}: answerIndex ${answerIndex} out of range [0..${choices.length - 1}]`);
        } else {
          const countsForSize = answerCountsByChoiceCount.get(choices.length) ?? new Map<number, number>();
          countsForSize.set(answerIndex, (countsForSize.get(answerIndex) ?? 0) + 1);
          answerCountsByChoiceCount.set(choices.length, countsForSize);
          choiceCounts.set(choices.length, (choiceCounts.get(choices.length) ?? 0) + 1);
        }
      }

      const normalizedChoices = choices
        .filter((choice): choice is string => typeof choice === "string")
        .map((choice) => normalizeChoice(choice));
      choices.forEach((choice, choiceIndex) => {
        const expectedLabel = `${String.fromCharCode(65 + choiceIndex)}. `;
        if (typeof choice === "string" && !choice.startsWith(expectedLabel)) {
          errors.push(`${label}: choice ${choiceIndex} must begin with ${JSON.stringify(expectedLabel)}`);
        }
      });
      if (new Set(normalizedChoices).size !== normalizedChoices.length) {
        errors.push(`${label}: duplicate answer choices after label/whitespace normalization`);
      }

      if (Array.isArray(q.objectiveIds) && q.objectiveIds.length > 0) {
        bankMapped++;
        mappedQuestions++;
      }

      if (typeof q.question === "string") {
        const promptKey = normalizePrompt(q.question);
        const first = globalPrompts.get(promptKey);
        if (promptKey.length >= 30 && first) {
          errors.push(`${label}: duplicate prompt — first seen in ${first}`);
        } else if (promptKey.length >= 30) {
          globalPrompts.set(promptKey, `${rel}#${qId}`);
        }
      }
    }

    // Four-choice banks with enough questions must not teach candidates to
    // guess from a predictable answer letter. Small samples are exempt.
    const fourChoiceCount = choiceCounts.get(4) ?? 0;
    if (fourChoiceCount >= 10) {
      const countsForFour = answerCountsByChoiceCount.get(4) ?? new Map<number, number>();
      const counts = [0, 1, 2, 3].map((index) => countsForFour.get(index) ?? 0);
      const maxShare = Math.max(...counts) / fourChoiceCount;
      if (counts.some((count) => count === 0) || maxShare > 0.55) {
        errors.push(
          `answer distribution: [${counts.join(", ")}] across ${fourChoiceCount} four-choice questions; no position may exceed 55%`,
        );
      }
    }

    // Two-choice questions are less common, so use a less strict threshold.
    const twoChoiceCount = choiceCounts.get(2) ?? 0;
    if (twoChoiceCount >= 10) {
      const countsForTwo = answerCountsByChoiceCount.get(2) ?? new Map<number, number>();
      const counts = [0, 1].map((index) => countsForTwo.get(index) ?? 0);
      if (Math.max(...counts) / twoChoiceCount > 0.65) {
        errors.push(
          `answer distribution: [${counts.join(", ")}] across ${twoChoiceCount} two-choice questions; no position may exceed 65%`,
        );
      }
    }

    printFileResult(rel, errors, bank.questions.length, bankMapped);
  } else {
    printFileResult(rel, errors);
  }

  totalErrors += errors.length;
}

const mappingPct = totalQuestions === 0 ? 0 : (mappedQuestions / totalQuestions) * 100;
console.log(
  `\n📊 Summary: ${files.length} file(s), ${totalQuestions} question(s), ${globalIds.size} unique ID(s), ${totalErrors} error(s)`,
);
console.log(
  `🧭 Explicit objective mapping: ${mappedQuestions}/${totalQuestions} questions (${mappingPct.toFixed(1)}%). Legacy topic-tagged questions are reported, not silently counted as objective-mapped.`,
);

if (totalErrors > 0) {
  console.log("\n❌ Validation FAILED\n");
  process.exit(1);
}
console.log("\n✅ All bank files valid\n");

function normalizeChoice(value: string): string {
  return value
    .trim()
    .replace(/^[A-D]\.\s*/i, "")
    .replace(/\s+/g, " ");
}

function normalizePrompt(value: string): string {
  return value
    // Canonical normalization preserves semantic distinctions such as 2⁸ vs 28
    // and chmod +x vs chmod -x; compatibility folding would collapse them.
    .normalize("NFC")
    .toLocaleLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function printFileResult(
  rel: string,
  errors: string[],
  questions?: number,
  mapped?: number,
): void {
  const count = questions === undefined ? "" : ` — ${questions} Q, ${mapped ?? 0} objective-mapped`;
  if (errors.length === 0) {
    console.log(`  ✅ ${rel}${count}`);
    return;
  }
  console.log(`  ❌ ${rel}${count} (${errors.length} error(s))`);
  for (const err of errors) console.log(`     • ${err}`);
}

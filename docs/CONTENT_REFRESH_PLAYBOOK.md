# Quy trình cập nhật dữ liệu chứng chỉ

## Mục đích

Dữ liệu CertSherpa phải phản ánh đúng đề cương, phiên bản sản phẩm và mốc hiệu lực mà thí sinh thực sự gặp trong kỳ thi. Tín hiệu từ cộng đồng và mạng xã hội dùng để phát hiện thay đổi cần điều tra, không dùng làm căn cứ cuối cùng để xác định nội dung đề thi.

## Quy trình nghiên cứu lấy cảm hứng từ last30days-skill

1. **Tìm tín hiệu trong cửa sổ 30 ngày gần nhất.** Theo dõi cộng đồng và kênh xuất bản phù hợp, chẳng hạn Reddit, X, Hacker News, YouTube, TikTok và diễn đàn chuyên ngành. Tìm thông báo về đề thi, phản hồi của thí sinh, thay đổi phiên bản và công nghệ mới. Luôn ghi riêng ngày bài viết được xuất bản và ngày thay đổi bắt đầu có hiệu lực.
2. **Coi nội dung cộng đồng là đầu mối chưa được xác minh.** Bài đăng, bình luận, video và số lượt tương tác có thể cho biết chủ đề nào đáng kiểm tra. Chúng không đủ làm bằng chứng để đổi đáp án, mục tiêu thi, phiên bản sản phẩm được kiểm tra hoặc trạng thái chứng chỉ.
3. **Xác minh bằng nguồn của đơn vị cấp chứng chỉ.** Ưu tiên exam guide, trang lịch sử phiên bản, thông báo chuyển đổi đề thi, candidate handbook và tài liệu sản phẩm chính thức của nhà cung cấp. Với thông tin về phiên bản sản phẩm, dùng trang chứng chỉ hoặc tài liệu phát hành chính thức.
4. **Lưu nguồn và tác động.** Mỗi thay đổi quan trọng cần có mã đề, phiên bản đề cũ/mới, ngày công bố, ngày hiệu lực, ngày xác minh gần nhất, URL nguồn chính thức, các bank/resource bị ảnh hưởng và hành động cần thực hiện.
5. **Tách khâu phát hiện khỏi khâu xuất bản.** Một phát hiện có thể dẫn đến: (a) cập nhật resource, (b) cập nhật metadata trạng thái/phiên bản bank, (c) tạo bank riêng cho mã đề mới hoặc (d) viết lại câu hỏi sau khi đối chiếu từng mục tiêu thi. Không biến một trải nghiệm cá nhân trên mạng xã hội thành đáp án chuẩn.
6. **Giữ nội dung đề cũ ở dạng lịch sử.** Không âm thầm đổi nhãn bank cũ thành phiên bản đề mới. Giữ bank cũ với `examStatus: retired` hoặc `historical`, sau đó tạo bank mới có nguồn riêng cho mã đề mới.
7. **Cập nhật ngày xác minh trung thực.** Chỉ đổi `last_verified` hoặc `lastVerified` sau khi thực sự kiểm tra nguồn tương ứng vào ngày đó. Một bài đăng mới trên mạng xã hội không làm cho resource tự động trở thành đã xác minh.
8. **Giữ cam kết chống exam dump.** Chỉ dùng câu hỏi tình huống tự biên soạn và ánh xạ tới mục tiêu thi được công bố. Không đưa câu hỏi nhớ lại từ kỳ thi thật, leaked questions, brain dumps hoặc nội dung vi phạm NDA vào kho.

## Quy ước metadata

- `examStatus`: `current`, `transition`, `retired` hoặc `historical`.
- `examCode` và `examVersion`: mã đề/phiên bản đề cụ thể mà bank đại diện.
- `blueprintVersion`: phiên bản exam guide hoặc ngày cập nhật mục tiêu kỹ năng do nhà cung cấp công bố.
- `effectiveDate`, `lastExamDate`, `nextEffectiveDate`: dùng định dạng ISO; chỉ ghi tới tháng nếu nhà cung cấp không công bố ngày chính xác.
- `domainWeights`: tỷ trọng chính thức của các domain, không phải tỷ lệ phân bố câu hỏi hiện có trong bank.
- `platformVersion`: phiên bản sản phẩm/nền tảng được đơn vị cấp chứng chỉ xác nhận là nội dung kiểm tra.
- `objectiveIds`: mã domain/mục tiêu thi khi có thể đối chiếu với blueprint chính thức.

## Chu kỳ rà soát

Thực hiện một lượt tìm tín hiệu và xác minh nguồn chính thức ít nhất mỗi 30 ngày, đồng thời rà soát trước mỗi lần chuyển đổi đề thi đã được công bố. Trước khi tuyên bố bank đã đồng bộ, cần đối chiếu câu hỏi với từng task statement mới. Ghi rõ khoảng trống chưa xử lý trong `alignmentNote`; không suy ra độ phủ chỉ từ tổng số câu hỏi.

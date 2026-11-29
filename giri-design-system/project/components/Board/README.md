Bảng chính của ứng dụng: một tờ giấy trong khung đá cát, với hàng thẻ chọn màn hình ở trên. Trên điện thoại hàng thẻ thành thanh điều hướng cố định ở đáy màn hình.

- Cấu trúc: `main.mk-board` chứa `nav.mk-tabs` và `div.mk-frame > div.mk-paper`. Mỗi màn hình là một hoặc nhiều `section.mk-sec` nằm trong tờ giấy, ngăn nhau bằng nét đứt.
- Thẻ là `button.mk-tab` gồm biểu tượng nét 2,5px và tên. Thẻ đang mở mang `aria-current="page"`, sáng màu hơn và dính liền với khung.
- Sáu màn hình theo thứ tự: Hôm nay, Project, Ghi chú, Khu vườn, Cảm xúc, Cài đặt.
- Trên máy tính, bảng nằm lệch về bên phải; bên trái là thẻ cây hôm nay và Giri đứng trong cảnh. Riêng màn Project mở rộng hết chiều ngang và ẩn hai thứ đó.
- Từ 640px trở xuống: hàng thẻ thành thanh cố định ở đáy, sáu ô bằng nhau, biểu tượng ở trên và tên 11px ở dưới; ô đang mở có nền `water-100`. Thanh cộng thêm phần an toàn của máy ở đáy, và mọi thứ nổi khác (góc đồng hồ, thông báo) nằm phía trên nó.
- Tiêu đề màn hình dùng `p.mk-h1`; nhãn nhóm dùng `p.mk-group` viết hoa, phần phụ trong `span` màu `ink-soft`.
- Vùng việc trễ là `section.mk-sec.mk-sec--late`, nền `ember-100`.
- Trạng thái trống dùng `p.mk-empty`, luôn nói bước tiếp theo: "Thêm việc đầu tiên của hôm nay ở ô phía trên."

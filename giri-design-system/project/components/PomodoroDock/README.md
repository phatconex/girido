Góc đồng hồ ở dưới bên phải màn hình: đồng hồ pomodoro của việc đang làm, và các thẻ nhắc uống nước, đứng dậy.

- Khung là `div.mk-dock`, cố định ở góc dưới bên phải, rộng tối đa 340px. Trên điện thoại nó trải gần hết chiều ngang và nằm ngay trên thanh điều hướng.
- Đồng hồ là `section.mk-pomo`, thêm `mk-pomo--focus` (xanh dương) hoặc `mk-pomo--break` (xanh lá). Từ trên xuống: tên pha và nút đóng, tên việc, số giờ còn lại kèm nút Tạm dừng hoặc Chạy tiếp, thanh tiến độ, rồi hàng đổi thời lượng.
- Hàng đổi thời lượng `div.mk-pomo__len` chỉ có ở pha tập trung: bốn nút chọn nhanh 15, 25, 45, 60 và một ô nhập số phút. Chọn số mới thì đồng hồ đếm lại từ đầu, và ứng dụng nhớ số phút đó cho riêng việc ấy.
- Trên điện thoại hàng đổi thời lượng ẩn đi; bấm vào số giờ (có gạch chấm bên dưới) thì hiện (`is-more`).
- Hết giờ tập trung: việc được cộng một pomodoro, phát âm báo, Giri ăn mừng vài giây, rồi tự chuyển sang pha nghỉ. Pha nghỉ có thêm nút "Bỏ qua".
- Số giờ dùng chữ số đều cột (`tabular-nums`) để không giật khi đếm. Tên tab của trình duyệt cũng hiện giờ còn lại.
- Thẻ nhắc là `div.mk-remind`, thêm `mk-remind--water` hoặc `mk-remind--stand`: biểu tượng tròn, tiêu đề và một câu, và một nút xác nhận ghi đúng việc đã làm ("Đã uống", "Đã đứng dậy"). Bấm nút là thẻ biến mất và âm báo đang phát dừng lại. Thẻ nằm đó cho tới khi được bấm.
- Mỗi lúc chỉ chạy pomodoro cho một việc.

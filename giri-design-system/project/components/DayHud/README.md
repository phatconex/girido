Thẻ cây của hôm nay, luôn ở góc trên bên trái: cây đang ở cấp nào, đã xong mấy việc, và nút trồng cây.

- Khung là `aside.mk-hud`. Hàng trên `div.mk-hud__top`: hình cây nhỏ (`Giri.plant` cỡ 64), tên `p.mk-hud__name` ghi "Mai vàng · cấp 2" kèm dòng phụ "Cây non · 1 / 3 việc", và một chip phần trăm (đổi thành "Đã trồng" màu xanh lá khi đã trồng).
- Giữa là thanh tiến độ lớn `gg-progress--lg`, đầy theo phần trăm việc đã xong.
- Nút chính `gg-btn--leaf` ghi đúng tình trạng: "Thêm việc để trồng cây", "Còn 2 việc nữa", "Trồng vào khu đất", hoặc "Đã trồng hôm nay". Chỉ bấm được khi mọi việc của hôm nay đã xong.
- Bấm "Trồng vào khu đất" đưa người dùng sang khu đất của tháng để chọn ô; cây chỉ được trồng sau khi chọn.
- Nút phụ "Đổi cây" mở bảng chọn loại cây; ẩn khi đã trồng.
- Hàng chip dưới cùng: chuỗi ngày (chỉ khi lớn hơn 0) và số cây của tháng.
- Nếu hôm nay đã trồng mà người dùng thêm việc hoặc bỏ tick một việc, cây quay về trạng thái chờ và có thông báo ngắn nói rõ lý do.
- Việc chưa hẹn ngày và ghi chú không tính vào số việc của hôm nay.
- Trên điện thoại thẻ nằm đầu trang, thu gọn và ẩn hàng chip.

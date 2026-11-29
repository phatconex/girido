Một dòng tùy chọn trong Cài đặt: tên và mô tả ở bên trái, phần điều khiển ở bên phải (công tắc, ô số phút, ô chọn, thanh âm lượng).

- Dòng là `div.mk-set`; chữ là `p.mk-set__text` với tên trong thẻ `b` và mô tả ngắn ngay sau.
- Công tắc là `button.mk-switch` mang `role="switch"` và `aria-checked`, đứng trước chữ. Bật thì nền `leaf-500`, núm trượt sang phải.
- Ô số phút là `label.mk-min` gồm `input.gg-input` kiểu số và chữ "phút". Người dùng gõ tự do; rời ô thì giá trị được kéo về khoảng cho phép rồi mới lưu. Ô mờ đi khi công tắc của dòng đang tắt.
- Thanh âm lượng là `label.mk-vol` với `input` kiểu range; thả tay ra thì phát thử một tiếng.
- Chọn một kiểu âm báo trong ô chọn thì phát thử ngay kiểu đó.
- Bật một công tắc nhắc nhở thì xin quyền thông báo của trình duyệt ngay trong lần bấm đó.
- Mỗi nhóm tùy chọn nằm trong một `section.mk-sec` có nhãn nhóm `p.mk-group`; chú thích chung của nhóm đặt ở cuối bằng `p.gg-muted`.
- Trên màn hình hẹp, phần điều khiển xuống dòng dưới chữ.

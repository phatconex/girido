Phần đầu của màn Project: hàng nút chọn project kèm phần trăm, và hai nút phụ để đổi tên, xóa project đang mở.

- Hàng chọn là `div.mk-ptabs`; mỗi project là `button.mk-ptab` gồm tên `span.mk-ptab__name` và phần trăm `span.mk-ptab__pct`. Project đang mở thêm `is-on` và `aria-pressed="true"`.
- Nút tạo project là `button.mk-ptab.mk-ptab--new`, viền nét đứt, luôn đứng cuối hàng.
- Tên project dài hơn 220px thì cắt bằng dấu ba chấm; nhiều project thì hàng tự xuống dòng.
- Hai nút phụ `button.mk-tool` nằm cùng hàng với tiêu đề màn hình, căn phải: không nền, có biểu tượng và chữ. Nút xóa thêm `mk-tool--danger` và chỉ đổi sang nền `ember-100` khi rê chuột vào; không tô màu nổi lúc bình thường.
- Xóa project luôn hỏi lại, ghi rõ số công việc và số việc sẽ mất theo.
- Không dùng nút lớn có cạnh đáy (`gg-btn`) cho việc chọn project: nó tranh chú ý với nút hành động chính.

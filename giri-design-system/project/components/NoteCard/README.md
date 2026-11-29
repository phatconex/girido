Một ghi chú trong tab Ghi chú: chữ người dùng viết, thời điểm sửa gần nhất và ba nút nhỏ.

- Thẻ là `article.mk-note`; ghi chú đã ghim thêm `is-pinned` (nền `sun-100`, viền `sun-400`) và luôn đứng đầu danh sách.
- Chữ là `button.mk-note__text`: giữ nguyên xuống dòng của người viết, cắt sau 8 dòng, bấm vào để mở hộp sửa.
- Chân thẻ `div.mk-note__foot`: thời điểm dạng "17/11 · 08:00" (thêm "Đã ghim · " ở trước nếu ghim), rồi ba nút `button.mk-tool` chỉ có biểu tượng: ghim, thêm thành việc hôm nay, xóa. Mỗi nút có `aria-label` và `title` ghi rõ hành động.
- "Thêm thành việc hôm nay" lấy dòng đầu của ghi chú làm tên một việc lẻ của hôm nay; ghi chú vẫn giữ lại.
- Xóa thì hỏi lại, kèm đoạn đầu của ghi chú.
- Danh sách `div.mk-notes` xếp lưới, mỗi cột rộng ít nhất 240px; trên điện thoại còn một cột. Thứ tự: ghim trước, rồi tới ghi chú mới sửa gần đây nhất.
- Ô viết ghi chú mới là `textarea.gg-input.mk-note__area`; lưu bằng nút "Lưu ghi chú" hoặc Ctrl/⌘ + Enter.
- Từ bốn ghi chú trở lên thì có ô tìm, không phân biệt dấu.
- Ghi chú không tính vào việc của ngày, nên không ảnh hưởng tới cây.

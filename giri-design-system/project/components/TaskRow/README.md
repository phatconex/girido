Một việc trong danh sách của ngày: ô tick, tên việc, các mục con, số pomodoro đã xong và nút bắt đầu pomodoro.

- Khung là `div.mk-todo` chứa một hàng `div.mk-item` và, nếu có, khối mục con `div.mk-subs`.
- Trong hàng: `input.gg-check`, rồi `button.mk-item__btn` mang tên việc (bấm để sửa), rồi nhóm nút `div.mk-item__acts`.
- Nhóm nút, theo thứ tự: nhãn đếm mục con `gg-chip` ("1/2", đổi sang `gg-chip--leaf` khi xong hết); nút thêm mục con `button.mk-focus.mk-subadd`; nhãn pomodoro `span.mk-pomos` (chấm đỏ kèm số); nút bắt đầu pomodoro `button.mk-focus`. Việc đang chạy pomodoro thì hàng có `is-focus` và nút được thay bằng nhãn "Đang làm" hoặc "Đang nghỉ".
- Mục con là `div.mk-sub` gồm ô tick nhỏ và `button.mk-sub__btn` (bấm để đổi tên hoặc xóa). Dòng nhập mục mới là `div.mk-sub.mk-sub--new`: Enter để thêm liên tiếp, Esc để đóng.
- Quy tắc tick: xong mục con cuối cùng thì việc tự xong; bỏ tick một mục con thì việc mở lại; tick thẳng việc thì mọi mục con cũng xong.
- Việc trễ nằm trong vùng `mk-sec--late`, có dòng phụ "Từ Thứ Ba, 10/11" dưới tên và nút "Mang sang" ở cuối nhóm nút.
- Nút pomodoro chỉ hiện ở việc chưa xong của hôm nay và ở việc trễ.
- Trên điện thoại, tên việc chiếm trọn dòng trên và nhóm nút xuống dòng dưới, căn phải.
- Bạn cung cấp: tên việc (một câu, bắt đầu bằng động từ), trạng thái xong, danh sách mục con và số pomodoro.

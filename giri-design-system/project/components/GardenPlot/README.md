Khu đất của một tháng, vẽ kiểu isometric: xong hết việc trong ngày thì được trồng một cây, và người dùng tự chọn ô để trồng. Hết tháng là một mảnh rừng nhỏ.

- Vẽ bằng `Giri.plot(cells, opts)`; `cells` là mảng đúng 36 phần tử (6 x 6, xếp từ góc xa đến góc gần), mỗi phần tử là `null` (ô trống) hoặc `{ day, kind }`: ngày trong tháng và khóa loại cây.
- `opts.pick` bật thì mọi ô trống sáng vàng, nhấp nháy và bấm được. `opts.selected` là số ô của cây đang được chọn để dời (cây đó lắc lư). `opts.fresh` là ngày vừa trồng xong: cây của ngày đó nảy lên một lần. `opts.size` là chiều rộng px.
- Cây là nhóm `g.gg-pl-tree` mang `data-day` và `data-slot`; ô trống là `ellipse.gg-pl-slot` mang `data-slot`.
- Luồng trồng: bấm "Trồng vào khu đất" thì chuyển sang chế độ chọn ô (`pick`), kèm dải hướng dẫn `mk-plotbar` và nút "Trồng chỗ nào cũng được" cho người không muốn chọn. Cây chỉ được trồng khi đã chọn ô.
- Luồng sắp xếp lại: bấm một cây, rồi bấm ô trống để dời tới, hoặc bấm cây khác để hai cây đổi chỗ.
- Ngoài hai chế độ đó, bấm vào một cây mở danh sách việc của ngày đó; bấm ô trống không làm gì.
- Chỉ được trồng cây của một ngày khi mọi việc của ngày đó đã tick xong. Khi còn việc, nút trồng ở trạng thái `disabled` và ghi "Còn 2 việc nữa".
- Cây trong khu đất luôn ở dạng trưởng thành. Sau khi trồng, gọi `Giri.burst(cây vừa trồng, 'confetti')`.

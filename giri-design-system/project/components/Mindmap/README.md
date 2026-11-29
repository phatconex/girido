Sơ đồ của một project: gốc là project, nhánh giữa là các công việc, lá bên phải là từng việc. Đường nối chuyển xanh khi việc đã xong.

- Khung là `div.mk-mind` (đặt trong `div.mk-mindwrap`); mọi nút là `mk-node`, đặt tuyệt đối bằng `left` và `top`. Đường nối là các `path.mk-link` trong một hình SVG phủ kín khung; nối tới việc đã xong thì thêm `mk-link--done`.
- Ba cột: gốc ở x = 0, công việc ở x = 262, việc ở x = 572. Mỗi dòng việc cao 50px.
- Gốc là `div.mk-root`: tên project, một `gg-chip` ghi "2 / 6 việc · 33%", và thanh tiến độ xanh lá.
- Công việc là `button.mk-work.gg-work` (bấm để đổi tên hoặc xóa): huy hiệu số `gg-work__num`, tên trong `span.mk-work__title` và dòng "1 / 3 việc". Mọi nút công việc cao đúng 76px; tên dài hơn hai dòng thì cắt bằng dấu ba chấm.
- Mỗi nhánh cao ít nhất 96px, để hai công việc ít việc không đè lên nhau; nhánh ít lá thì các lá nằm giữa khoảng đó.
- Nhánh "Việc chung" (`mk-work--direct`, huy hiệu là dấu tick) chứa việc nằm thẳng trong project, không qua công việc nào. Nó hiện khi project chưa có công việc nào, hoặc đã có việc chung.
- Việc là `div.mk-leaf`: nút tròn để tick, tên (bấm để sửa), và một chip ngày. Chip ghi "Hôm nay" (`gg-chip--sun`), "Trễ 10/11" (`gg-chip--ember`), ngày thường, hoặc "Chưa hẹn" với viền nét đứt (`mk-chip--open`) cho việc chưa đặt ngày.
- Việc chưa hẹn ngày xếp sau các việc có ngày, không thuộc ngày nào và không bao giờ bị coi là trễ.
- Hơn ba việc đã xong trong một nhánh thì gộp thành một lá "4 việc đã xong" có nút Mở ra, Thu lại.
- Cuối mỗi nhánh là `button.mk-leaf.mk-leaf--add` "+ Thêm việc"; cuối sơ đồ là "+ Thêm công việc".
- Ô việc rộng theo chỗ trống của bảng, từ 380 tới 620px.
- Trên điện thoại sơ đồ thành danh sách dọc: gốc, rồi từng công việc với các việc thụt vào bên dưới; đường nối ẩn đi.

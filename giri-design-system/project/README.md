Giri Garden là giao diện của Girido, một ứng dụng việc cần làm cá nhân chạy trên web: mỗi ngày có một cái cây, mỗi việc xong là một giọt nước, và khi xong hết việc trong ngày thì người dùng mang cây ra khu đất của tháng, tự chọn chỗ trồng. Chú hươu cao cổ Giri đi cùng suốt chặng đó. Cảm giác cần có: mát, mềm, vui như một trò chơi nhỏ, nhưng vẫn đọc nhanh như một danh sách việc.

Mã nguồn của hệ thống này nằm trong ứng dụng: token ở `src/styles/tokens.json`, thành phần `gg-*` ở `src/styles/components.css`, bố cục và thành phần `mk-*` ở `src/styles/app.css`, hàm vẽ ở `src/lib/giri.js` và `src/lib/world.js`. Lệnh `npm run design-system` gói chúng thành `components/bundle.css` và `components/bundle.js` ở đây.

## Giọng nói

Có hai giọng, không trộn lẫn.

- Giọng của Giri (bong bóng thoại, màn chào người mới): như một đứa bạn thân, hơi Gen Z. Xưng "mình", gọi người dùng là "bồ"; dùng "nha", "nè", "á", "hong", "xỉu", "chill", "xịn" ở mức vừa phải. Câu ngắn, một ý. Ví dụ: "Ê trưa rồi nè! Ăn trưa chưa đó? Đói là hong làm nổi đâu nha."
- Giọng của giao diện (nút, nhãn, mô tả, thông báo lỗi): tiếng Việt chuẩn, gọi người dùng là "bạn", không tiếng lóng. Ví dụ: "Chưa lưu được lên máy chủ. Thay đổi vẫn còn trên trang này, bạn thử lưu lại nhé."
- Giri chào theo buổi (sáng, trưa, chiều, tối, khuya) và theo mảnh cảm xúc người dùng đã chọn hôm nay. Ngày tệ thì an ủi, không cổ vũ gượng: "Ôm cái nè. Làm được nhiêu hay nhiêu, hong sao hết."
- Giri nói việc cụ thể kèm con số, không khen chung chung: "Xong 2 việc rồi á. Còn 1 việc nữa là trồng được cây!" thay vì "Tuyệt vời!".
- Việc trễ thì nhắc nhẹ, không trách: "Còn 2 việc từ bữa trước á. Mang qua hôm nay luôn hong?".
- Nút ghi đúng hành động: "Thêm việc", "Trồng vào khu đất", "Lưu ghi chú", "Đã uống". Không dùng "OK", "Xác nhận".
- Tên gọi dùng thống nhất: "việc" (một việc cần làm), "công việc" (một nhóm việc trong project), "việc chung" (việc nằm thẳng trong project), "việc lẻ" (việc không thuộc project nào), "mục con", "chưa hẹn ngày".
- Không dùng emoji trong giao diện. Hình vui đến từ Giri, cây, giọt nước và viên cảm xúc vẽ bằng SVG.

## Màu

- Nền luôn là `bg`; vùng đầu trang có thể chuyển dần sang `bg-deep`. Thẻ dùng `surface`, thẻ đặt trên hình dùng `glass` kèm blur 16px.
- Chữ chính `ink`, chữ phụ `ink-soft`. Không đặt chữ lên `water-400` hay `sun-400` trừ khi dùng `on-sun`.
- Màu nền của nút và nhãn là pastel, nên chữ đặt lên luôn là màu đậm: `on-water` trên `water-500`, `on-leaf` trên `leaf-500`, `on-sun` trên `sun-400`. Không đặt chữ trắng lên màu pastel.
- Xanh dương là hành động: nút chính, tab đang chọn và thẻ đầu trang dùng `water-500`. Thứ cần nhìn rõ trên nền sáng (phần đầy của tiến độ, viền hôm nay, giọt nước) dùng `water-600`.
- Xanh lá là hoàn thành: ô tick đã chọn và nút hoàn thành dùng `leaf-500`, tiến độ công việc `leaf-600`, nhãn xong `leaf-100` + `leaf-text`.
- Vàng cam `giri-fur` và `giri-spot` chỉ dành cho Giri. Vàng `sun-400` mỗi màn hình chỉ dùng cho một thứ: phần thưởng hoặc chuỗi ngày.
- Lá cây chỉ dùng bốn tông `tree-lime`, `tree-light`, `tree-mid`, `tree-dark` cùng `bark`. Hoa và trái dùng `cream`, `sun-400`, `blush`, `petal-red`, `fruit-orange`, `fruit-magenta`.
- Quá hạn dùng `ember-500` trên `ember-100` và luôn có chữ "Trễ" đi kèm; không báo trạng thái chỉ bằng màu.
- Năm màu `mood-awful`, `mood-bad`, `mood-meh`, `mood-good`, `mood-great` chỉ dùng cho viên cảm xúc, không dùng cho nút hay nhãn.
- Ứng dụng luôn hiển thị giao diện sáng, kể cả khi máy đang ở chế độ tối: thẻ, bảng và chữ không đổi màu. Thứ đổi theo giờ là cảnh nền (xem mục Giờ trong ngày). Các giá trị "Ban đêm" của token vẫn được giữ cho nơi khác cần dùng.

## Chất rừng

- Cả ứng dụng là một khu rừng mát: phía sau mọi màn hình là một cảnh hồ trong rừng phủ kín màn hình và đứng yên khi cuộn (thành phần ForestScene). Mọi thứ bấm được trông như phiến đá hoặc thảm cỏ đặt trên cảnh đó.
- Trên máy tính có ba khối: thẻ cây hôm nay ở góc trên bên trái (DayHud), Giri và cây hôm nay đứng trong cảnh ở góc dưới bên trái, và bảng việc lệch về bên phải (Board). Màn Project mở rộng bảng hết chiều ngang và ẩn hai khối bên trái.
- Trên điện thoại ba khối xếp dọc: thẻ cây thu gọn, Giri nhỏ đứng cùng hàng với bong bóng thoại, rồi tới bảng. Thanh điều hướng nằm cố định ở đáy màn hình.
- Chữ không đặt trực tiếp lên cảnh; mọi nội dung nằm trong thẻ, bảng hoặc bong bóng thoại.
- Đá cát (`sand-100`, `sand-300`, `sand-500`, chữ `sand-text`) là chất liệu ấm duy nhất: bong bóng thoại, bảng, khung thanh tiến độ, dải tên công việc, nút phụ. Dùng nó để làm nổi một thứ trên nền xanh, không phủ cả màn hình.
- Viền của nút, khung và huy hiệu cố ý hơi lệch (bốn góc bo khác nhau vài px quanh `radius-md` hoặc `radius-lg`) để trông như vật thật. Không làm lệch chip, tab và thanh tiến độ.
- Một project hiện thành sơ đồ (thành phần Mindmap): gốc là project, nhánh là công việc, lá là từng việc; trên điện thoại sơ đồ thành danh sách dọc. Project không có cây riêng; tiến độ của project hiện bằng thanh phần trăm ở gốc. Danh sách zíc zắc `gg-works` chỉ còn dùng cho màn hình nào cần liệt kê công việc mà không có việc bên trong.

## Chữ

- Tiêu đề dùng `display-xl`, `display-lg`, `title` (Baloo 2, tròn và đậm). Mỗi màn hình chỉ một `display`. Chữ trên nút, thẻ tên và huy hiệu số cũng dùng Baloo 2.
- Mọi thứ còn lại dùng Nunito: `heading` cho tên công việc, `body` cho việc cần làm, `caption` trong chip.
- Nhãn nhóm dùng `label`, viết hoa. Không viết hoa cả câu ở nơi khác.
- Số đếm (giọt nước, phần trăm, ngày) dùng `font-variant-numeric: tabular-nums`.

## Khối, viền và bóng

- Bo tròn theo vai trò: `radius-sm` cho ô tick, `radius-md` cho nút và dòng việc, `radius-lg` cho thẻ, `radius-pill` cho chip, tab và thanh tiến độ.
- Thứ bấm được có cạnh đáy cứng: `press-water`, `press-leaf`, `press-sun`, `press-sand`, `press-clay`. Khung chỉ để đọc có viền 3px `line` và cạnh đáy cùng màu.
- Viền thẻ dùng `line`; viền ô tick và ô nhập dùng `line-strong`.
- Focus: viền 3px `water-text` (hoặc `water-600` trên các nút nhỏ của bảng), cách 2px.
- Lề trang `space-4` trên điện thoại, khe giữa thẻ `space-6`, giữa các dòng việc `space-3`.

## Chuyển động

- Nhấn nút: lún 4px trong `dur-fast`, bóng đáy biến mất, thả ra thì nảy lại.
- Tick một việc: ô tick bật lên theo `ease-bounce` trong `dur-base`, chữ gạch ngang, 8 giọt nước bắn ra từ ô tick.
- Tưới cây: mưa rơi 0,5 giây, rồi cây lớn lên theo `ease-bounce` trong `dur-slow`, thanh cấp độ đầy theo.
- Ra trái: Giri nhảy, confetti 4 màu (`water-600`, `leaf-600`, `sun-400`, `blush`), tiêu đề `display-xl`.
- Chọn cảm xúc: nắp lọ bật mở, viên vừa chọn rơi vào, lăn và va vào các viên khác như bi thật rồi tự nằm yên; nắp đóng lại sau khoảng 1 giây.
- Lúc nghỉ, cổ Giri đung đưa, đuôi vẫy, tai thỉnh thoảng giật; cây đung đưa nhẹ; trong cảnh nền mây trôi, mặt hồ gợn, cỏ lay, lá rơi.
- Chuyển động liên tục tốn máy, nên có ba lớp bảo vệ. Người dùng chọn mức trong Cài đặt: Đầy đủ, Nhẹ (chỉ còn mây, sao và ánh lấp lánh) hoặc Tắt. Cảnh và Giri tự đứng yên khi tab bị che, cửa sổ mất tiêu điểm, hoặc 45 giây không ai chạm vào. Ban đêm cây đứng yên.
- Lắc lọ cảm xúc: lọ đi theo tay, các viên văng theo quán tính và kêu leng keng khi va vào thành lọ.
- Bấm vào Giri: nó nhảy lên và nói một câu, mỗi lần một câu khác.
- Khi máy bật giảm chuyển động, tắt hết hiệu ứng; trạng thái cuối vẫn hiển thị đủ.

## Linh vật, cây và lọ cảm xúc

- Giri là hươu cao cổ nhìn nghiêng, cổ dài quá khổ, mặt tỉnh bơ; dựng bằng khối CSS. Có năm trạng thái: `happy` (mặc định, mắt lim dim), `cheer` (vừa xong việc, xong một pomodoro, hoặc đã trồng cây), `sleepy` (hôm nay chưa có việc, hoặc đã khuya), `sad` (có việc trễ, hoặc lâu ngày mới gặp lại), `munch` (đang tưới cây). Buổi trưa Giri đội nón lá. Dựng bằng `Giri.mascot(mood, size, { hat })`.
- Giri luôn nói qua bong bóng thoại, không đứng một mình trên màn hình trống.
- Cây có sáu cấp: hạt, mầm, cây non, cây lớn, ra hoa, ra trái. Vẽ bằng `Giri.plant(stage, kind, size)`; có 19 loại cây Việt Nam trong `Giri.kinds`, chia ba nhóm trong `Giri.groups` (cây xanh, hoa, cây ăn trái), vẽ phẳng hai tông: nửa trái sáng, nửa phải đậm. Tên cấp luôn hiện cạnh thanh cấp độ.
- Cảm xúc có năm mức: Tồi tệ, Xấu, Tạm, Tốt, Tuyệt. Vẽ một viên bằng `Giri.orb(level, size)` và cả lọ của tháng bằng `Giri.jarLive(phần tử, levels, size, opts)`. Mỗi ngày một viên. Lọ cầm lắc được.
- Mỗi tháng có một khu đất isometric 36 ô (`Giri.plot`). Ngày nào xong hết việc của ngày đó thì được trồng một cây, và người dùng tự chọn ô để trồng; cây đã trồng dời hoặc đổi chỗ được. Còn việc chưa xong thì nút trồng cây bị khóa và ghi rõ còn mấy việc. Cây của mọi tháng xếp dọc lối mòn trong khu vườn lớn (`Giri.trail`).

## Giờ trong ngày

- Cảnh nền có ba bộ màu, chọn bằng thuộc tính `data-sky` trên thẻ `html`: sáng (5:00 đến 15:00), chiều (15:00 đến 18:30), tối (18:30 đến 5:00). Người dùng có thể ghim một cảnh trong Cài đặt.
- Buổi chiều dùng `sky-dusk-top`, `sky-dusk-low` cho trời, `sun-dusk` cho mặt trời đang lặn, `water-dusk` cho mặt hồ. Buổi tối dùng `sky-night-top`, `sky-night-low`, `water-night`, cùng `moon` cho trăng và sao, `firefly` cho đom đóm.
- Các màu này chỉ dùng trong cảnh nền. Thẻ, bảng, nút và chữ giữ nguyên màu ở cả ba buổi, nên độ tương phản của chữ không đổi.
- Màu chuyển dần trong khoảng 1,6 giây khi sang buổi mới.

## Âm thanh

- Âm báo ngắn, dưới hai giây, tự tổng hợp: tám kiểu tiếng (chuông gió, chuông ngân, giọt nước, mõ gỗ, hộp nhạc, chim hót, điện tử, cồng trầm). Người dùng chọn kiểu riêng cho nhắc uống nước, nhắc đứng dậy và hết giờ pomodoro, và chỉnh âm lượng.
- Mỗi loại nhắc có giai điệu riêng, để nghe là biết đang nhắc gì dù cùng một kiểu tiếng.
- File âm thanh dài thì chỉ phát 12 giây rồi nhỏ dần. Bấm nút xác nhận trên thẻ nhắc là tiếng dừng ngay.
- Âm thanh luôn đi kèm một thẻ nhìn thấy được; không báo điều gì chỉ bằng tiếng. Có một công tắc tắt hết âm báo.

## Điện thoại

- Từ 640px trở xuống: thanh điều hướng sáu ô nằm cố định ở đáy; góc đồng hồ, thông báo nằm ngay trên nó; hộp thoại trượt lên từ đáy.
- Một việc: tên chiếm trọn dòng trên, các nút xuống dòng dưới và căn phải. Không ép tên việc và nút vào cùng một dòng.
- Sơ đồ project thành danh sách dọc; ghi chú còn một cột.
- Mọi vùng chạm cao ít nhất 36px; nút chính cao 52px.

## Biểu tượng

- Chưa có bộ biểu tượng riêng. Dùng nét SVG 2,5px đầu tròn, màu theo chữ, vẽ trong khung 24 x 24 với lớp `mk-icon`. Giọt nước là hình CSS `gg-drop`.
- Nút chỉ có biểu tượng luôn có `aria-label` ghi rõ hành động.

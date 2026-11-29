Lọ cảm xúc của một tháng: mỗi ngày chọn một trong năm mức, nắp lọ mở ra, viên tương ứng rơi vào rồi lăn và nảy như bi thật. Cầm lọ kéo qua lại thì lắc được, các viên va vào thành lọ kêu leng keng.

- Dựng lọ bằng `Giri.jarLive(phần tử, levels, size, opts)`; `levels` là mảng các mức 1 đến 5 theo thứ tự ngày. Lọ hiện ra với các viên đã nằm yên sẵn, không rơi lại mỗi lần mở trang. Lọ chứa tối đa 32 viên.
- Hàm trả về ba lệnh: `add(level)` mở nắp, thả một viên mới rồi đóng nắp; `setLast(level)` đổi mặt viên của hôm nay và cho nó nảy lên; `count()` trả về số viên.
- Lắc lọ: kéo lọ bằng chuột hoặc ngón tay, lọ đi theo tay trong khoảng nhỏ và hơi nghiêng, các viên văng theo quán tính. Lọ có nắp nên lắc mạnh các viên cũng không văng ra ngoài. Buông tay thì lọ trôi về chỗ cũ.
- `opts.onClink(mạnh)` được gọi mỗi lần một viên chạm thành lọ hoặc chạm viên khác đủ mạnh trong lúc lắc (và khoảng hai giây sau khi buông); `mạnh` từ 0 đến 1. Bên ngoài phát một tiếng thủy tinh rất ngắn, to nhỏ theo `mạnh`, và tôn trọng công tắc Âm báo của người dùng. `opts.onGrab()` được gọi lúc bắt đầu cầm lọ, dùng để mở khóa âm thanh của trình duyệt.
- Dưới lọ có một dòng gợi ý ngắn: "Cầm lọ kéo qua lại để lắc, các viên sẽ kêu leng keng."
- Hàng chọn dùng `gg-moods` với năm `button.gg-mood`, mỗi nút gồm `Giri.orb(level, 44)` và tên mức trong `Giri.feelings`.
- Mỗi ngày một viên: lần chọn đầu trong ngày gọi `add`, các lần chọn lại gọi `setLast`.
- Cần hình lọ tĩnh thì dùng `Giri.jar(levels, size)`.
- Năm màu `mood-*` luôn đi kèm nét mặt và tên mức; không dùng riêng màu để nói cảm xúc.
- Khi máy bật giảm chuyển động thì lọ không lắc được và các viên không lăn.

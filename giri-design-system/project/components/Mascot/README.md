Giri, chú hươu cao cổ cổ dài quá khổ, dựng bằng các khối CSS, có năm trạng thái chuyển động và một chiếc nón lá cho buổi trưa.

- Gọi `Giri.mascot(mood, size, opts)`; hàm trả về chuỗi HTML gồm các `span` lồng nhau. `size` là chiều rộng px (mặc định 120); Giri cao khoảng 1,36 lần chiều rộng. `opts.hat` bật thì Giri đội nón lá.
- Năm trạng thái: `happy` (mắt lim dim, cổ đung đưa, đuôi vẫy), `cheer` (nhảy, cổ lắc như sợi mì, há miệng), `sleepy` (cổ gục dần, chữ z bay lên), `sad` (cổ rũ, tai cụp, rơi nước mắt), `munch` (nhai một chiếc lá).
- Chọn trạng thái theo dữ liệu thật, theo thứ tự ưu tiên: `munch` rồi `cheer` trong vài giây sau khi tick một việc; `cheer` khi đã trồng cây hoặc đã xong hết việc; `sad` khi có việc trễ; `sleepy` khi hôm nay chưa có việc nào hoặc khi đã khuya (sau 22 giờ); còn lại `happy`.
- Phản ứng tạm thời, hiện vài giây rồi về trạng thái thường: `cheer` kèm một câu khen khi vừa xong một pomodoro; `cheer` kèm một câu đùa khi người dùng bấm vào Giri; `sad` kèm câu "nhớ" khi người dùng vắng từ ba ngày trở lên.
- Nón lá chỉ đội trong khoảng 11 đến 13 giờ.
- Giri bấm được: bọc trong `button.mk-giri` có nhãn "Chọc Giri".
- Trên điện thoại Giri thu nhỏ và đứng cùng hàng với bong bóng thoại, không đứng cạnh cây.
- Cổ là năm đốt lồng nhau; đổi độ uốn bằng ba biến CSS trên phần tử gốc: `--bend`, `--wave`, `--speed`.
- Đầu Giri nghiêng về bên phải khi `sleepy` và `sad`, nên chừa trống bên phải ít nhất một phần ba chiều rộng.
- Không đổi màu, không lật ngược Giri. Giri luôn nhìn sang phải, về phía bong bóng thoại.

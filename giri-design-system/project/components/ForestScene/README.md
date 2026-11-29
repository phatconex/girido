Cảnh hồ trong rừng phủ kín phía sau cả ứng dụng, đổi theo giờ trong ngày: sáng, chiều có mặt trời lặn, tối có trăng sao và đom đóm.

- Dựng một lần bằng `Giri.scene()`; hàm trả về `div.mk-scene` chứa năm hình SVG chồng lên nhau, cùng khung nhìn 1600 x 900. Cảnh đứng yên khi trang cuộn và luôn nằm dưới mọi thứ khác.
- Năm lớp xen kẽ tĩnh và động: trời (sao, trăng, mặt trời, mây), đất (đồi, bờ xa, mặt hồ), hiệu ứng trên hồ và cây bờ xa, bãi cỏ gần, tiền cảnh (cây gần, cỏ, chim, đom đóm, lá rơi). Lớp động mang `mk-layer--moving`. Đừng gộp lại thành một hình: thứ gì chuyển động sẽ kéo cả cảnh vẽ lại.
- Giờ trong ngày đặt bằng thuộc tính `data-sky` trên thẻ `html`: không có hoặc `day` là buổi sáng, `dusk` là chiều, `night` là tối. Ứng dụng tự đổi: sáng từ 5:00, chiều từ 15:00, tối từ 18:30; người dùng có thể ghim một cảnh trong Cài đặt.
- Buổi chiều: trời ngả tím hồng, mặt trời cam xuống sát rặng núi, mặt hồ và bãi cỏ ánh vàng. Buổi tối: trời xanh đêm, trăng khuyết, sao lấp lánh, đom đóm ven hồ, cây đứng yên và tối màu lại.
- Mặt trời và trăng nằm ở khoảng trống giữa thẻ cây hôm nay và bảng việc, để giao diện không che mất.
- Mức chuyển động đặt bằng `data-motion` trên thẻ `html`: `full`, `lite` (chỉ còn mây trôi, sao và ánh lấp lánh) hoặc `off` (đứng yên hẳn).
- Thuộc tính `data-still` trên thẻ `html` tạm ngừng mọi hoạt ảnh của cảnh và của Giri. Ứng dụng tự bật nó khi tab bị che, cửa sổ mất tiêu điểm, hoặc 45 giây không ai chạm vào.
- Chữ không đặt trực tiếp lên cảnh; mọi nội dung nằm trong thẻ, bảng hoặc bong bóng thoại.

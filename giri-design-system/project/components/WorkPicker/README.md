Ô chọn có tìm kiếm, dùng để chọn nơi nhận việc mới (việc lẻ, việc chung của một project, hoặc một công việc) và để chọn các tùy chọn trong Cài đặt.

- Nút là `button.mk-pick__btn` nằm trong `div.mk-pick`: dòng nhỏ viết hoa là tên nhóm (tên project, hoặc nhãn của ô chọn), dòng đậm là lựa chọn hiện tại, cuối là mũi tên xoay 180 độ khi mở (`is-open`).
- Bảng chọn là `div.mk-pick__pop`, đặt ngay dưới nút, căn theo mép phải; hết chỗ phía dưới thì lật lên trên. Nó nằm ngoài tờ giấy để không bị cắt mép.
- Trong bảng: ô tìm `div.mk-pick__search`, rồi `div.mk-pick__list` gồm tiêu đề nhóm `p.mk-pick__group` và các lựa chọn `div.mk-pick__opt`. Lựa chọn đang chọn có dấu tick và `aria-selected="true"`; lựa chọn đang trỏ tới có `data-active="true"`.
- Tìm theo tên lựa chọn hoặc tên nhóm, không phân biệt dấu: gõ "dong bo" ra "Đồng bộ Supabase". Không có gì khớp thì hiện `p.mk-pick__empty` kèm từ đã gõ.
- Bàn phím: mũi tên lên xuống để di chuyển, Home và End về đầu cuối, Enter để chọn, Esc để đóng và trả tiêu điểm về nút.
- Thứ tự lựa chọn khi chọn nơi nhận việc: "Việc lẻ" đứng đầu, rồi tới từng project với "Việc chung" trước các công việc của nó.
- Không dùng thẻ `select` của trình duyệt ở bất cứ đâu trong ứng dụng.

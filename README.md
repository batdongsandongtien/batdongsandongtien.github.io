# Website bảng hàng Minh Trí Group

Trang tĩnh (HTML/CSS/JS, không cần build), chạy trên GitHub Pages.

| Trang | Nội dung |
|---|---|
| `index.html` | Trang mở đầu: giới thiệu Minh Trí Group, dịch vụ, cách làm việc, liên hệ (`?demo` tự chuyển sang bảng hàng) |
| `bang-hang.html` | Bảng hàng: thẻ sản phẩm, lọc khu vực / loại hình / giá, bảng so sánh nhanh |
| `gioi-thieu.html` | Chuyển hướng về trang mở đầu (giữ link cũ) |
| `ban-do.html` | Bản đồ: mỗi tòa một nhãn mã ở vị trí gần đúng, bấm vào xem ảnh, giá, lợi suất; lọc khu vực / giá; `?ma=<Mã SP>` mở sẵn một tòa |
| `toa-nha.html?ma=<Mã SP>` | Chi tiết một tòa: thông số, dòng tiền tự vận hành / cho thuê khoán, nút tự tính dòng tiền |
| `tinh-dong-tien.html` | Công cụ tính dòng tiền tòa nhà (có thể mở kèm số liệu của một tòa). Nút "Gửi phiếu qua Zalo" lưu khách vào Google Form (`formPhieu` trong `assets/config.js`), xem ở tab "Khách phiếu dòng tiền" của sheet câu trả lời |

## Dữ liệu
- Nguồn: Google Sheet **Bảng hàng web - Minh Trí Group (công khai)**, tab `Web` (ID trong `assets/config.js`).
- Tab đó tự lấy từ **Giỏ hàng chung** những dòng tick cột **Đăng web**, và chỉ những cột được phép công khai (không có địa chỉ cụ thể, phí môi giới, sale đầu chủ, ghi chú, link hồ sơ).
- File phải chia sẻ "Bất kỳ ai có đường liên kết: Người xem". Trang đọc qua `https://docs.google.com/spreadsheets/d/<ID>/gviz/tq?tqx=out:csv&sheet=Web`.
- Ảnh: cột "Ảnh đại diện" là link file ảnh trên Drive; file ảnh phải để "ai có link đều xem được".
- Bộ ảnh trang chi tiết: cột "Ảnh khác (web)" chứa thêm link file ảnh Drive, mỗi link một dòng (cũng để "ai có link đều xem được"). Ảnh hiện trọn khung, không cắt; trang chi tiết có mũi tên, ảnh nhỏ, vuốt và xem toàn màn hình. Không đưa ảnh sổ, giấy tờ pháp lý; ảnh lộ số nhà hoặc biển số xe vẫn được đăng.
- Mã SP theo khu vực (quận cũ) + số thứ tự trong khu vực: CG01, NTL02, DD03… Link cũ dạng `ZL-SPxxx` vẫn mở được nhờ cột "Mã cũ".
- Bản đồ dùng 2 cột "Vĩ độ (gần đúng, web)" và "Kinh độ (gần đúng, web)". Chỉ nhập vị trí gần đúng (đầu ngõ, đoạn đường), không nhập đúng nóc nhà. Tòa không có tọa độ thì không hiện trên bản đồ. Nền bản đồ: Esri World Topo (màu kiểu địa hình, không cần khóa, bắt buộc giữ dòng ghi nguồn Esri ở góc bản đồ). Nếu Esri lỗi, trang tự chuyển sang OpenStreetMap. Cần đọc lại điều khoản Esri về dùng cho kinh doanh; nếu Esri yêu cầu tài khoản thì đổi dòng đầu trong `nguon` ở ban-do.html.
- Mỗi lần sửa `assets/style.css` hoặc `assets/app.js`: đổi số `?v=` ở 5 file HTML (ví dụ `?v=20261205b` thành ngày sửa, thêm chữ cái nếu sửa nhiều lần trong ngày). Nếu không đổi, trình duyệt của khách có thể giữ bản cũ tới 10 phút, trang bị lệch giao diện.
- Xem bố cục với dữ liệu minh họa: mở `bang-hang.html?demo` (đọc `data/minh-hoa.csv`).

## Sửa thông tin liên hệ
`assets/config.js`. Thương hiệu, chuyên viên, điện thoại, Zalo dùng chung cho mọi trang.

## Quy tắc nội dung
- Không ghi số nhà; chỉ tên đường + quận.
- Không dùng từ so sánh tuyệt đối, không hứa lợi nhuận. Doanh thu/lợi suất là số hiện tại để tham khảo.
- Không đăng tòa chưa có hợp đồng môi giới hoặc ủy quyền của chủ nhà.

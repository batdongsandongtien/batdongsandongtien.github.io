/* =========================================================
   CẤU HÌNH WEBSITE – sửa ở đây, không cần đụng file khác
   ========================================================= */
window.CAU_HINH = {
  thuongHieu: "Minh Trí Group",
  khauHieu: "Dòng tiền thực nhận, tính trước khi mua",
  chuyenVien: "Khôi Trần",
  dienThoai: "0393222964",
  zalo: "0393222964",

  // File Google Sheet "Bảng hàng web - Minh Trí Group (công khai)", tab "Web".
  // File này chỉ chứa các cột được phép công khai, tự lấy từ Giỏ hàng chung
  // (những dòng tick "Đăng web"). Phải chia sẻ "Bất kỳ ai có đường liên kết: Người xem".
  sheetId: "1sO_HOUXE94h8Wmu2z9GkIya1xPx_1Y88cjnQ2ce9xAI",
  sheetTab: "Web",

  // Ô "tòa đang chào bán" đầu Bảng hàng: hiện "100+" vì có tòa bán kín không đăng web.
  // Khi số tòa đăng web vượt con số này thì trang tự lấy số thật. Đặt 0 để luôn hiện số đăng web.
  tongToaToiThieu: 100,

  // Trang "Sổ quản lý tòa nhà" (so-quan-ly.html)
  // File Sổ quản lý tòa nhà – BẢN GỐC (không dữ liệu); khách nhận link /copy.
  soQuanLyId: "1Ra-6SP_LizyQ6RtuznX50_NfGX7ahrAut8Fomjpx9s0",
  // Google Form nhận thông tin chủ tòa. Lấy từ "Nhận đường liên kết được điền sẵn":
  // formId là đoạn sau /forms/d/e/ ; mỗi cột là "entry.xxxxx" của câu hỏi tương ứng.
  // Còn trống thì trang vẫn giao sổ, nhưng thông tin chỉ đến khi khách tự nhắn Zalo.
  formSo: {
    formId: "1FAIpQLSf4Frs8HMr-OYOXD6P0ZuwmZUZq6mgmgp0w5UeyNa2G-3e7qw",
    cot: { ten: "entry.1586939944", sdt: "entry.1913914210", khuVuc: "entry.1343482710", soPhong: "entry.2121560787", dangDung: "entry.221969630", yDinhBan: "entry.616856493" }
  },

  // Nút "Gửi phiếu qua Zalo" ở trang Tính dòng tiền: lưu khách vào CÙNG Google Form trên.
  // Form chỉ có 6 câu nên dùng lại: tên tòa → "Khu vực", nội dung phiếu → "Đang quản lý bằng"
  // (luôn bắt đầu bằng "PHIẾU DÒNG TIỀN" để phân biệt), nhu cầu → "Ý định bán tòa".
  // Xóa formId nếu muốn tắt lưu.
  formPhieu: {
    formId: "1FAIpQLSf4Frs8HMr-OYOXD6P0ZuwmZUZq6mgmgp0w5UeyNa2G-3e7qw",
    cot: { ten: "entry.1586939944", sdt: "entry.1913914210", toa: "entry.1343482710", soPhong: "entry.2121560787", phieu: "entry.221969630", nhuCau: "entry.616856493" }
  }
};

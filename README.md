# Ứng dụng Quản lý Chi tiêu Cá nhân

Phiên bản thực dụng giúp bạn:

- Nhập nhanh chi tiêu theo ngày, loại và số tiền.
- Lưu lại ghi chú và ảnh hóa đơn tùy chọn.
- Xem số dư còn lại theo ngân sách tháng.
- Xem danh sách chi tiêu và mở chi tiết từng giao dịch.

## Cách chạy

1. Mở `index.html` trong trình duyệt.
2. Hoặc chạy server tĩnh nếu muốn: `python -m http.server`.

## Hướng dẫn sử dụng

- Nhập ngày, mục chi, số tiền và loại chi tiêu.
- Nhấn "Lưu chi tiêu" để thêm giao dịch.
- Nhấn vào một dòng trong danh sách để xem chi tiết.
- Nhập ngân sách tháng và nhấn "Lưu" để theo dõi số dư.

## Lưu ý

- Dữ liệu được lưu cục bộ trong trình duyệt với `localStorage`.
- Nếu muốn dùng nhiều thiết bị, cần thêm backend hoặc đồng bộ.

# Ứng dụng Quản lý Chi tiêu Cá nhân

Ứng dụng web này giúp bạn:

- Quản lý hồ sơ cá nhân (tên, email, ngân sách tháng).
- Thêm chi tiêu qua hai hình thức: chụp ảnh + nhập số tiền hoặc nhập tay.
- Tự động tính tổng chi, số dư còn lại và hiển thị danh sách chi tiêu.
- Lưu dữ liệu trực tiếp trong trình duyệt bằng `localStorage`.

## Tính năng chính

1. Profile cá nhân: tên, email, ngân sách tháng.
2. Chụp ảnh hàng hóa/hóa đơn rồi nhập số tiền.
3. Nhập tay chi tiêu với tên, loại, ngày và số tiền.
4. Hiển thị tổng chi tiêu, số dư, số lượng giao dịch.
5. Lưu dữ liệu local, mở lại trang sẽ giữ lại thông tin.

## Cách chạy

1. Mở `index.html` trong trình duyệt.
2. Hoặc chạy một server tĩnh nếu muốn (ví dụ bằng Live Server hoặc `python -m http.server`).

## Deploy lên GitHub

1. Tạo repository mới trên GitHub.
2. Đẩy toàn bộ thư mục `finance` lên repository.
3. Vào `Settings` &gt; `Pages`.
4. Chọn branch `main` và thư mục `/` hoặc `root`.
5. Lưu lại và truy cập link GitHub Pages được cung cấp.

## Lưu ý

- Ứng dụng hiện tại lưu dữ liệu trên trình duyệt, không dùng server.
- Nếu muốn dữ liệu đồng bộ nhiều thiết bị, bạn có thể mở rộng với backend và đăng nhập.

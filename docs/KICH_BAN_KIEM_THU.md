# Checklist kiểm tra ClubHub

## Chuẩn bị

- MongoDB đang chạy; `server/.env` có `MONGODB_URI` và `JWT_SECRET` hợp lệ.
- Đã cài package trong `server` và `client`.
- Muốn kiểm tra quyền Admin thì chạy `npm.cmd run seed` ở thư mục `server` và dùng tài khoản đã khai báo trong `.env`.
- Chạy backend và frontend ở hai terminal. Mở `http://localhost:5000/api/health` để xem backend có phản hồi.

## Các bước thử

### Tài khoản

- Đăng ký bằng email và mật khẩu.
- Đăng xuất rồi đăng nhập lại. Nếu tài khoản có số điện thoại, thử đăng nhập bằng số đó.
- Chỉ thử Google/Facebook khi đã cấu hình khóa tương ứng.

### Thành lập CLB

- Gửi hồ sơ có từ 5 đến 30 người sáng lập, trong đó có người nộp.
- Mở **Hồ sơ thành lập của tôi** và kiểm tra trạng thái chờ duyệt.
- Đăng nhập Admin, từ chối một hồ sơ kèm lý do; đăng nhập lại tài khoản gửi để xem phản hồi.
- Gửi hồ sơ khác và duyệt. Kiểm tra CLB mới xuất hiện, người đề xuất có vai trò Chủ nhiệm.

### Thành viên và sự kiện

- Gửi yêu cầu tham gia CLB; Chủ nhiệm duyệt yêu cầu trong trang CLB.
- Với quyền Chủ nhiệm/Điều phối viên, tạo sự kiện, sửa thông tin rồi xóa một sự kiện thử.
- Đăng ký sự kiện bằng tài khoản thành viên. Kiểm tra hủy đăng ký và mục **Hoạt động của tôi**.
- Với quyền quản lý, mở danh sách đăng ký và cập nhật điểm danh.

### Admin website

- Trong Dashboard, sửa thông tin CLB rồi tắt tùy chọn công khai. Kiểm tra CLB không còn ở danh sách công khai.
- Bật lại và kiểm tra trang chi tiết mở được.
- Chỉ xóa CLB mẫu khi database dùng riêng để kiểm tra; thao tác này xóa membership và sự kiện liên quan.

## Kiểm tra tự động

`npm.cmd run check` trong `server` kiểm tra cú pháp JavaScript. `npm.cmd run build` trong `client` biên dịch frontend. Hai lệnh này không thay cho việc thử các luồng trên với MongoDB đang chạy.

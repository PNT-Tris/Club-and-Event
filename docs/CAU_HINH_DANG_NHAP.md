# Cấu hình đăng nhập

Đăng nhập bằng email hoặc số điện thoại và mật khẩu hoạt động sau khi backend kết nối được MongoDB. Google và Facebook là lựa chọn bổ sung; nếu để trống khóa cấu hình, các nút đó sẽ báo chưa được bật.

## Tạo file môi trường

Trong thư mục dự án, tạo file local từ các mẫu:

```powershell
Copy-Item server/.env.example server/.env
Copy-Item client/.env.example client/.env
```

Trong `server/.env`, đặt `MONGODB_URI`, `JWT_SECRET` (ít nhất 32 ký tự) và `CLIENT_URL`. `client/.env` mặc định gọi API tại `http://localhost:5000/api`. Không đưa hai file `.env` này lên GitHub.

## Google

1. Tạo OAuth Client ID loại **Web application** trong Google Cloud Console.
2. Thêm `http://localhost:5173` vào danh sách **Authorized JavaScript origins**.
3. Gán cùng Client ID cho `VITE_GOOGLE_CLIENT_ID` trong `client/.env` và `GOOGLE_CLIENT_ID` trong `server/.env`.
4. Khi dùng domain khác, thêm domain đó vào cấu hình Google và cập nhật URL frontend.

Backend xác minh ID token trước khi tạo phiên đăng nhập. Chỉ nhập Client ID ở frontend là chưa đủ.

## Facebook

1. Tạo ứng dụng trên Meta for Developers và bật Facebook Login.
2. Khai báo domain localhost và domain triển khai trong phần cài đặt đăng nhập.
3. Điền `FACEBOOK_APP_ID` vào cả hai file môi trường; điền `FACEBOOK_APP_SECRET` ở backend.

Secret chỉ nằm ở server. Backend dùng secret để kiểm tra access token với Meta; không đặt secret trong biến `VITE_` hoặc mã frontend.

## Tài khoản Admin

`server/.env.example` có các biến `SEED_ADMIN_NAME`, `SEED_ADMIN_EMAIL` và `SEED_ADMIN_PASSWORD`. Hãy đổi mật khẩu mẫu trước khi dùng. Sau đó chạy `npm.cmd run seed` trong thư mục `server` để tạo Admin và dữ liệu mẫu.

Nếu email Admin đã tồn tại, lệnh seed không tự đổi mật khẩu hiện tại.

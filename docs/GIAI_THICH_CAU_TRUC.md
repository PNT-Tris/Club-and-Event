# Cấu trúc dự án

Ứng dụng có hai phần chạy riêng: React/Vite ở `client` và Express/Mongoose ở `server`. Frontend gọi backend qua các đường dẫn `/api/...`; MongoDB lưu tài khoản, CLB, membership, hồ sơ thành lập và sự kiện.

## Frontend

- `client/src/App.jsx`: khai báo URL của website, thanh điều hướng và tùy chỉnh giao diện.
- `client/src/main.jsx`: gắn React vào trang HTML và khởi tạo ngữ cảnh đăng nhập.
- `client/src/api.js`: gửi request tới API, thêm JWT khi người dùng đã đăng nhập và xử lý lỗi trả về.
- `client/src/context/AuthContext.jsx`: giữ thông tin tài khoản và phiên đăng nhập.
- `client/src/pages`: các trang người dùng, Admin, CLB, sự kiện và hồ sơ thành lập.
- `client/src/store/useEventStore.js`: giữ bộ lọc sự kiện phía client.
- `client/src/styles.css`: bố cục, màu sắc và thành phần dùng chung.

## Backend

- `server/src/server.js`: đọc biến môi trường, kết nối MongoDB rồi mở cổng HTTP.
- `server/src/app.js`: cấu hình Express, CORS, Helmet và các route `/api`.
- `server/src/routes`: xử lý đăng nhập, quản trị, CLB, hồ sơ thành lập và sự kiện.
- `server/src/models`: định nghĩa dữ liệu MongoDB bằng Mongoose.
- `server/src/middleware/auth.middleware.js`: xác thực JWT và kiểm tra quyền.
- `server/src/scripts/seed.js`: tạo Admin và dữ liệu mẫu khi phát triển.
- `server/src/scripts/check.js`: chạy `node --check` cho file JavaScript backend.

## Vai trò và luồng chính

`User.role` dùng cho quyền toàn website. Admin có thể xét duyệt hồ sơ thành lập và truy cập Dashboard. Quyền trong một CLB được lưu ở `Membership.role`: `owner`, `moderator` hoặc `member`. Người được duyệt thành lập CLB trở thành `owner` trong CLB đó, không được nâng thành Admin website.

Khi thành viên gửi hồ sơ, API lưu `ClubApplication` ở trạng thái `pending`. Admin xét duyệt qua route riêng. Nếu duyệt thành công, server tạo `Club`, tạo `Membership` cho người đề xuất và liên kết CLB mới vào hồ sơ.

Khi người dùng đăng ký sự kiện, backend kiểm tra trạng thái, sức chứa, thời điểm bắt đầu và điều kiện membership trước khi cập nhật dữ liệu. Người có quyền quản lý CLB có thể sửa sự kiện và điểm danh.

Các file `.env.example` chỉ chứa giá trị mẫu. Tạo `.env` riêng trên máy và không commit file đó.

# ClubHub

ClubHub là website quản lý câu lạc bộ sinh viên và sự kiện. Thành viên có thể xin vào CLB, đăng ký sự kiện và xem hoạt động của mình. Ban chủ nhiệm quản lý thành viên, sự kiện; Admin website xét duyệt hồ sơ thành lập và quản lý CLB.

## Chạy trên máy cá nhân

Cần Node.js 20.19 trở lên (hoặc 22.12 trở lên), npm và MongoDB đang chạy. Có thể dùng MongoDB cài tại máy hoặc MongoDB Atlas.

Mở PowerShell ở thư mục dự án, rồi chạy backend trong cửa sổ thứ nhất:

```powershell
cd server
Copy-Item .env.example .env
npm.cmd install
```

Mở `server/.env`. Điền `MONGODB_URI` và thay `JWT_SECRET` bằng chuỗi ngẫu nhiên dài ít nhất 32 ký tự. Muốn tạo tài khoản Admin và dữ liệu mẫu thì chạy:

```powershell
npm.cmd run seed
npm.cmd run dev
```

API mặc định chạy tại `http://localhost:5000`; có thể kiểm tra bằng `http://localhost:5000/api/health`.

Mở PowerShell thứ hai để chạy frontend:

```powershell
cd client
Copy-Item .env.example .env
npm.cmd install
npm.cmd run dev
```

Vite sẽ in địa chỉ trang web, mặc định là `http://localhost:5173`. Nếu PowerShell báo không chạy được `npm.ps1`, dùng `npm.cmd` như các lệnh trên.

Google và Facebook là lựa chọn bổ sung. Muốn dùng hai cách đăng nhập này, cần khai báo Client ID/App ID trong file môi trường và thêm domain localhost ở trang quản lý ứng dụng của nhà cung cấp. Xem [hướng dẫn đăng nhập](docs/CAU_HINH_DANG_NHAP.md).

## Kiểm tra nhanh

```powershell
# Trong thư mục server
npm.cmd run check

# Trong thư mục client
npm.cmd run build
```

`check` rà cú pháp JavaScript backend; `build` biên dịch frontend và tạo bản production trong `client/dist`.

## Chức năng

- Xem và lọc câu lạc bộ, sự kiện công khai.
- Gửi hồ sơ thành lập CLB. Admin duyệt hồ sơ; khi duyệt, hệ thống tạo CLB và gán người đề xuất làm Chủ nhiệm.
- Gửi yêu cầu tham gia CLB, duyệt thành viên và phân vai trò trong CLB.
- Tạo, sửa, xóa sự kiện; đăng ký tham gia và điểm danh.
- Admin website quản lý CLB, sự kiện và hồ sơ thành lập.
- Chọn giao diện sáng/tối và màu nhấn; tùy chọn được lưu trên thiết bị đang dùng.

## Cấu trúc thư mục

| Thư mục | Nội dung |
|---|---|
| `client/src/pages` | Trang CLB, sự kiện, hồ sơ thành lập, đăng nhập và quản trị |
| `client/src/context` | Trạng thái đăng nhập dùng chung |
| `client/src/store` | Bộ lọc sự kiện phía client |
| `server/src/routes` | API đăng nhập, CLB, hồ sơ thành lập, sự kiện và dashboard |
| `server/src/models` | Model MongoDB |
| `server/src/middleware` | Xác thực, phân quyền và xử lý lỗi |
| `server/src/scripts` | Tạo dữ liệu mẫu và kiểm tra cú pháp |

## Phần việc của nhóm

| Thành viên | Phần phụ trách | Nhánh |
|---|---|---|
| TV1 | Hồ sơ thành lập và quản trị CLB | `feat/tv1-club-application` |
| TV2 | Thành viên và vai trò trong CLB | `feat/tv2-club-membership` |
| TV3 | Danh sách và quản lý sự kiện | `feat/tv3-events` |
| TV4 | Đăng ký sự kiện và điểm danh | `feat/tv4-event-registration` |

Các lệnh làm việc nhóm nằm trong [Hướng dẫn Git](docs/HUONG_DAN_GIT_NHOM.md). Luồng thành lập CLB được mô tả trong [quy trình thành lập](docs/QUY_TRINH_THANH_LAP_CLB.md).

## Tài liệu nhóm

- [Cấu trúc dự án](docs/GIAI_THICH_CAU_TRUC.md)
- [Cấu hình đăng nhập](docs/CAU_HINH_DANG_NHAP.md)
- [Checklist kiểm tra](docs/KICH_BAN_KIEM_THU.md)
- [Ghi nhận rà soát](docs/BAO_CAO_RA_SOAT.md)
- [Ghi chú giao diện](docs/GHI_CHU_GIAO_DIEN.md)

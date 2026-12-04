# Quy trình thành lập câu lạc bộ

## Gửi hồ sơ

Người dùng cần đăng nhập trước khi mở form. Hồ sơ gồm tên và danh mục CLB, phần giới thiệu, kế hoạch hoạt động, thông tin cố vấn và danh sách từ 5 đến 30 thành viên sáng lập. Người gửi phải có tên trong danh sách; email hoặc số điện thoại cần khớp với thông tin tài khoản.

Backend kiểm tra dữ liệu khi nhận yêu cầu. Một tài khoản chỉ được có một hồ sơ đang chờ duyệt; tên CLB không được trùng với CLB đã có hoặc hồ sơ chờ khác.

## Admin xét duyệt

Trong Dashboard, Admin mở tab **Hồ sơ thành lập**, xem thông tin và chọn duyệt hoặc từ chối. Khi từ chối, Admin phải ghi lý do. Người gửi xem trạng thái và ghi chú ở mục **Hồ sơ thành lập của tôi**.

Trong lúc xét duyệt, hồ sơ chuyển sang `processing` để tránh hai Admin cùng xử lý một hồ sơ. Nếu có lỗi khi tạo CLB, backend đưa hồ sơ về trạng thái chờ để có thể thử lại.

## Sau khi duyệt

Hệ thống tạo bản ghi CLB và membership cho người nộp với vai trò `owner`. Vai trò này chỉ có hiệu lực trong CLB vừa tạo; tài khoản không tự trở thành Admin toàn website. Hồ sơ được đánh dấu `approved` và liên kết với CLB mới.

Admin có thể sửa thông tin, ẩn/hiện hoặc xóa CLB trong tab **Câu lạc bộ**. Tạo CLB trực tiếp qua API bị chặn; CLB mới phải đi qua bước nộp và duyệt hồ sơ.

## API liên quan

| Method | Đường dẫn | Ai dùng |
|---|---|---|
| `POST` | `/api/club-applications` | Thành viên gửi hồ sơ |
| `GET` | `/api/club-applications/mine` | Thành viên xem hồ sơ của mình |
| `GET` | `/api/club-applications/admin?status=pending` | Admin lọc hồ sơ |
| `PATCH` | `/api/club-applications/:id/review` | Admin duyệt hoặc từ chối |
| `GET` | `/api/clubs/manage/all` | Admin xem danh sách CLB |
| `PUT` / `DELETE` | `/api/clubs/:id` | Admin hoặc Chủ nhiệm cập nhật/xóa CLB |

Các bước cài đặt nằm trong [README](../README.md).

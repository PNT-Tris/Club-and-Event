# Hướng dẫn Git cho nhóm

Các nhánh công việc hiện có là `feat/tv1-club-application`, `feat/tv2-club-membership`, `feat/tv3-events` và `feat/tv4-event-registration`. Nhánh TV1 đang nhận các phần đã ghép. Khi sửa `Event.js`, `event.routes.js`, `EventDetail.jsx` hoặc `Dashboard.jsx`, báo nhóm trước để tránh sửa chồng lên nhau.

## Lấy nhánh của mình

Sau khi clone repository, dùng `git branch -a` để xem nhánh từ xa. Lần đầu chuyển sang nhánh TV2, ví dụ:

```powershell
git fetch origin
git switch --track origin/feat/tv2-club-membership
```

Nếu đã có nhánh local:

```powershell
git switch feat/tv2-club-membership
git pull
```

Thay tên nhánh bằng phần việc của mình.

## Trước khi commit

```powershell
git status
git diff
```

Kiểm tra danh sách thay đổi rồi chỉ thêm file liên quan:

```powershell
git add client/src/pages/ClubDetail.jsx
git commit -m "Thêm quản lý sự kiện trong trang CLB"
git push -u origin feat/tv2-club-membership
```

Không commit `.env`, `node_modules`, `client/dist` hoặc dữ liệu local. Commit message nên ghi rõ thay đổi, tránh dùng chung một câu như “update code”.

## Cập nhật trước khi gửi Pull Request

Đồng bộ phần đã ghép vào nhánh làm việc:

```powershell
git fetch origin
git merge origin/feat/tv1-club-application
```

Sau khi xử lý conflict và kiểm tra lại, mở Pull Request từ nhánh thành viên vào `feat/tv1-club-application`. Xem mục **Files changed** trước khi gửi; nếu có file ngoài nhiệm vụ thì bỏ khỏi commit hoặc hỏi nhóm.

Không dùng `git push --force` lên nhánh chung. Nếu gặp conflict mà chưa rõ nên giữ phiên bản nào, gửi tên file và đoạn conflict cho người phụ trách thay vì xóa một phía.

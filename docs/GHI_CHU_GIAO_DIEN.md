# Ghi chú giao diện

ClubHub dùng nền trung tính để nội dung CLB và sự kiện dễ đọc. Người dùng có thể chuyển giữa chế độ sáng và tối, chọn màu nhấn có sẵn hoặc mở bộ chọn màu.

Tùy chọn được lưu trong `localStorage` trên trình duyệt hiện tại. Màu nhấn được đặt qua biến CSS để nút và trạng thái tương tác dùng cùng màu. Nền và màu chữ đổi theo chế độ sáng/tối; khi thêm màu mới, cần kiểm tra độ tương phản của chữ, liên kết và trạng thái focus.

Phần điều khiển nằm trong `client/src/App.jsx`; biến màu và quy tắc nền ở `client/src/styles.css`.

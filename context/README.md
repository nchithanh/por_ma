# Context — Portal MA

- **Sản phẩm:** cổng tự phục vụ cho học viên và giáo viên MA Dance (xem lịch, gói học, điểm danh, lớp dạy).
- **Dữ liệu:** dùng chung API CRM. Giai đoạn 1 chưa nối API, dữ liệu hardcode trong `lib/mock-data.ts`.
- **Thương hiệu:** trắng – đen, logo MA (`public/brand/ma-dance-logo.jpeg`).
- **Đăng nhập:** TODO — chưa có auth. Cần chốt cơ chế (SĐT/username + PIN hoặc mật khẩu) trước khi nối API.
- **Ưu đãi / sự kiện:** menu **Ưu đãi** (`/student/promotions`, `/teacher/promotions`) — UI hardcode (`mocks/promotions.ts` + banner `public/promotions/winter-deal.jpg`). Sau login (mỗi lần vào cổng) hiện popup Winter Deal (`PromotionWelcomePopup`). Chưa nối CRM promotion API.
- **Phạm vi chưa làm:** đổi mật khẩu, thanh toán online, đặt lịch học thêm, thông báo đẩy, CRM-managed promotions.

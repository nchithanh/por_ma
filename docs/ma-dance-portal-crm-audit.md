# MA Dance Portal — Báo cáo Audit CRM

**Ngày audit:** 2026-12-12  
**Phạm vi kiểm tra:** `products/saas/backend/routes/crm.php`, `products/saas/backend/context/crm/*.md`, `products/saas/backend/app/Services/Crm/*`, `products/saas/crm/lib/*`.  
**Nguyên tắc:** Chỉ triển khai giao diện (FE hardcode/mock) cho các tính năng đã có nghiệp vụ thực tế trong CRM. Không tự chế business rules, không sửa backend.

---

## 1. Bảng Audit tổng hợp

| Tính năng | CRM hiện có | Bằng chứng trong source | Portal có thể triển khai | Gap / Ghi chú |
| --- | --- | --- | --- | --- |
| **Đăng nhập & Xác thực** | **Một phần** | `POST /crm/login`, `GET /crm/{org}` (`auth.md`, `AuthController`, `CrmAuthService`). Chỉ xác thực `organization_users` (`type=crm`, `status=active`). | **Một phần** | **Giáo viên** có tài khoản trong `organization_users` (`role=teacher`). **Học viên chưa có tài khoản đăng nhập** trong CRM (chỉ có bảng `students`). Portal mô phỏng form đăng nhập HV ở chế độ demo. |
| **Xem hồ sơ & tự sửa thông tin (`/me`)** | **Một phần** | `GET /me`, `PATCH /me` (`name`, `phone`) (`profile.md`, `ProfileController`). | **Một phần** | **Giáo viên** có thể xem hồ sơ + tự sửa `name`, `phone`. **Học viên** chỉ xem hồ sơ (read-only) vì chưa có auth/endpoint tự sửa. |
| **Học viên & Trạng thái học viên** | **Có** | `GET /students`, `GET /students/{id}` (`students.md`, `student-states.md`, view `v_student_states`). Trạng thái: `active \| hold \| expired \| no_package \| paused \| trial \| inactive`. | **Có** | Role `teacher` xem được danh sách HV nhưng **bị ẩn `phone`, `email`, `parent_phone`, `subscriptions`** theo RBAC CRM. |
| **Giáo viên & Chuyên môn** | **Có** | `GET /teachers`, `GET /teachers/{id}` (`teachers.md`, `teacher_profiles`: `styles`, `levels`, `teacher_status`: `active \| on_leave \| inactive`). | **Có** | Đầy đủ cho màn Hồ sơ giáo viên. |
| **Khóa học & Chi tiết lớp** | **Có** | `GET /courses`, `GET /courses/{id}`, `GET /courses/{id}/classes` (`courses.md`). | **Có** | Có thể dựng màn Chi tiết lớp (`/teacher/classes/[id]`), hiển thị danh sách HV từ roster (ẩn thông tin liên hệ/học phí). |
| **Lịch học / Lịch dạy** | **Có** | `GET /classes`, `GET /classes/{id}` (`classes.md`). Trạng thái buổi học: `upcoming \| ongoing \| completed \| cancelled`. | **Có** | Trước đây Portal dùng nhầm `done \| absent`; cần chuẩn hóa đúng 4 trạng thái CRM. |
| **Điểm danh** | **Có** | `GET /classes/{id}/attendance`, `PUT /classes/{id}/attendance/{student}`, `DELETE /classes/{id}/attendance/{student}` (`attendance.md`, `AttendanceService.php`). Trạng thái: `present \| absent \| excused`. | **Có** | `present`/`absent`/`excused` đều trừ 1 buổi (lớp `cancelled` → `waived`, không trừ). **Không có `late`**. HV đang `on_hold` bị chặn (`422`). Giáo viên có full quyền điểm danh. |
| **Gói học (Subscriptions & SKUs)** | **Có** | `GET /subscriptions`, `GET /subscriptions/{id}` (`subscriptions.md`). Trạng thái: `active \| expired \| cancelled`. | **Có (chỉ HV)** | `teacher` bị `403` trên toàn bộ API subscription. Portal chỉ hiển thị gói học ở cổng Học viên. |
| **Công nợ & Thanh toán (Finance)** | **Có** | `GET /installments` (`open \| partial \| paid \| void`), `GET /payments` (`receipt_no`, `cash \| transfer`) (`finance.md`). | **Có (chỉ HV)** | `teacher` bị `403`. Portal hiển thị lịch sử công nợ & phiếu thu ở cổng Học viên (chưa có cổng thanh toán online). |
| **Bảo lưu (Holds)** | **Một phần** | `GET/POST /holds`, `approve`, `reject`, `end` (`holds.md`). Trạng thái: `pending \| approved \| rejected \| done`. Bắt buộc có gói SKU `kind=hold`. | **Chỉ xem (read-only)** | Chỉ `boss/owner/reception` được tạo phiếu bảo lưu (`teacher` → `403`, HV chưa có auth). Portal chỉ hiển thị trạng thái bảo lưu nếu có, không tạo form gửi yêu cầu bảo lưu cho đến khi BE mở quyền. |
| **Xin nghỉ buổi (HV) / Báo nghỉ (GV)** | **Chưa có** | Không tồn tại controller/service/bảng trong `products/saas/backend/app/Services/Crm/`. | **Không** | Gỡ nút *Xin nghỉ buổi* và *Báo nghỉ* khỏi UI lịch để tránh tạo tính năng không có trong CRM. |
| **Học bù (Make-up Class)** | **Chưa có** | `products/saas/crm/lib/copy.ts:2121`: *"Present, absent, and excused each use 1 session. A cancelled session does not. No makeup class."* | **Không** | Không triển khai UI học bù. |
| **Thông báo in-app** | **Một phần** | `GET /notifications`, `unread-count`, `PATCH /{id}/read`, `POST /read-all` (`notifications.md`). Kinds: `info \| task \| shoot \| finance \| hold \| booking \| system`. | **Có (chỉ GV)** | Bảng `notifications` gắn `user_id` = `organization_users.id` → **Giáo viên** dùng được. **Chưa có** cho Học viên và chưa có push notification. |

---

## 2. Quyết định phạm vi triển khai Frontend (MVP Hardcode)

### Triển khai ngay (P0 + P1 đã có trong CRM)
- **Xác thực (`/login`):** Hiện/ẩn mật khẩu, validation, loading, lỗi đăng nhập giả lập, phân biệt vai trò, ghi chú rõ auth Học viên đang ở chế độ demo.
- **Chuẩn hóa Enum & Kiến trúc:** Tách `types/crm.ts`, `mocks/portal-data.ts`, `services/portal-repository.ts`; gắn nhãn `Dữ liệu demo · Chưa kết nối CRM`.
- **Cổng Học viên:** Dashboard, **Gói & Lớp (`/student/learning` — quản lý subscriptions, lớp đang theo học, lịch sử bảo lưu & form gửi yêu cầu bảo lưu mock theo luật CRM)**, Lịch học (4 trạng thái CRM, bỏ nút *Xin nghỉ buổi*), Lịch sử (điểm danh 3 trạng thái CRM + công nợ/phiếu thu CRM), Hồ sơ (thông tin, chi nhánh, gói học, trạng thái bảo lưu read-only).
- **Cổng Giáo viên:** Dashboard, Lịch dạy (4 trạng thái CRM, bỏ nút *Báo nghỉ*, nối nút *Điểm danh*), **Chi tiết lớp** (`/teacher/classes/[id]` — ẩn SĐT/email/học phí đúng RBAC), **Điểm danh** (`/teacher/attendance/[classId]` — 3 trạng thái CRM, khóa HV `on_hold`, tổng hợp sĩ số, xác nhận lưu, cảnh báo chưa lưu khi rời trang), **Trung tâm thông báo** (`/teacher/notifications` + chuông header), **Hồ sơ** (xem + sửa `name`, `phone` khớp `PATCH /me`).

### Không triển khai (Ghi nhận Gap / Đề xuất tương lai)
- Xin nghỉ từng buổi (Học viên) & Báo nghỉ dạy (Giáo viên) — CRM chưa có nghiệp vụ.
- Học bù (Make-up class) — CRM quy định rõ không có học bù.
- Học viên tự gửi yêu cầu bảo lưu / cập nhật hồ sơ / đăng ký lớp mới — CRM chưa có auth HV và endpoint tương ứng.
- Thông báo cho Học viên & Push notification — CRM chưa hỗ trợ.
- Đánh giá lớp học, tài liệu học tập, thống kê giảng dạy nâng cao (P2).

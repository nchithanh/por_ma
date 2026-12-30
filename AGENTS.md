# Dolphin MA — Portal Học viên & Giáo viên (FE)

Repo FE riêng cho cổng **học viên** và **giáo viên** của MA Dance. Dùng chung API với CRM (`products/saas/crm`, backend `products/saas/backend`).

## Trạng thái hiện tại

- Giai đoạn 1: dựng UI + layout, **data hardcode** (`lib/mock-data.ts`), chưa gọi API.
- Style: trắng – đen, logo MA (`public/brand/ma-dance-logo.jpeg`).
- Chưa có đăng nhập thật: `/login` chỉ chọn vai trò và chuyển trang.

## Chạy local

```bash
npm install
npm run dev      # http://localhost:3015
npm run typecheck
```

## Cấu trúc

| Path | Vai trò |
| --- | --- |
| `app/login/` | Chọn vai trò (học viên / giáo viên) |
| `app/student/` | Portal học viên: tổng quan, gói & lớp, **ưu đãi**, lịch học, lịch sử, hồ sơ. Layout hạng thành viên + point (hardcode) |
| `app/teacher/` | Portal giáo viên: tổng quan, lịch dạy, lớp, **ưu đãi**, hồ sơ, thông báo |
| `components/` | Shell, UI primitives, logo, `promotions-view` |
| `mocks/promotions.ts` | Hardcode ưu đãi/sự kiện (Winter Deal…) — chưa API |
| `components/promotion-welcome-popup.tsx` | Popup Winter Deal mỗi lần vào cổng sau login |
| `lib/mock-data.ts` | Data giả — thay bằng API khi nối |
| `components/membership-card.tsx` | Card hạng + point trên tổng quan / hồ sơ học viên (demo) |

## Quy tắc

- Không copy style / logic CRM (màu tím) sang đây; giữ palette trắng–đen.
- Khi nối API: đọc spec ở `products/saas/backend/context/crm/` và `products/saas/crm/context/`; cập nhật `context/` trong cùng task.
- Mọi copy UI tiếng Việt.

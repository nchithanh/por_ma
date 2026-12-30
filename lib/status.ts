import type {
  CrmAttendanceStatus,
  CrmClassStatus,
  CrmHoldStatus,
  CrmInstallmentStatus,
  CrmNotificationKind,
  CrmStudentComputedStatus,
  CrmSubscriptionStatus,
  CrmTeacherStatus,
  PortalMembershipTier,
} from "@/types/crm";

export type Tone = "success" | "warning" | "danger" | "info" | "violet" | "neutral";

/** Trạng thái buổi học — `classes.status` */
export const CLASS_STATUS: Record<CrmClassStatus, { label: string; tone: Tone }> = {
  upcoming: { label: "Sắp tới", tone: "info" },
  ongoing: { label: "Đang diễn ra", tone: "violet" },
  completed: { label: "Đã diễn ra", tone: "success" },
  cancelled: { label: "Đã hủy", tone: "neutral" },
};

/** Trạng thái điểm danh — `attendance.status` (CRM chỉ có 3 giá trị, không có late/makeup) */
export const ATTENDANCE_STATUS: Record<CrmAttendanceStatus, { label: string; tone: Tone }> = {
  present: { label: "Có mặt", tone: "success" },
  absent: { label: "Vắng", tone: "danger" },
  excused: { label: "Có phép", tone: "warning" },
};

/** Trạng thái công nợ — `installments.status` */
export const INSTALLMENT_STATUS: Record<CrmInstallmentStatus, { label: string; tone: Tone }> = {
  open: { label: "Chưa thanh toán", tone: "warning" },
  partial: { label: "Thanh toán một phần", tone: "info" },
  paid: { label: "Đã thanh toán", tone: "success" },
  void: { label: "Đã hủy", tone: "neutral" },
};

/** Trạng thái gói học — `subscriptions.status` */
export const SUBSCRIPTION_STATUS: Record<CrmSubscriptionStatus, { label: string; tone: Tone }> = {
  active: { label: "Đang dùng", tone: "success" },
  expired: { label: "Hết hạn", tone: "neutral" },
  cancelled: { label: "Đã hủy", tone: "danger" },
};

/** Trạng thái học viên — `v_student_states.computed_status` */
export const STUDENT_COMPUTED_STATUS: Record<
  CrmStudentComputedStatus,
  { label: string; tone: Tone }
> = {
  active: { label: "Đang học", tone: "success" },
  hold: { label: "Đang bảo lưu", tone: "violet" },
  expired: { label: "Hết gói", tone: "warning" },
  no_package: { label: "Chưa có gói", tone: "neutral" },
  paused: { label: "Tạm ngưng", tone: "warning" },
  trial: { label: "Học thử", tone: "info" },
  inactive: { label: "Ngừng học", tone: "danger" },
};

/** Trạng thái bảo lưu — `holds.status` */
export const HOLD_STATUS: Record<CrmHoldStatus, { label: string; tone: Tone }> = {
  pending: { label: "Chờ duyệt", tone: "warning" },
  approved: { label: "Đang bảo lưu", tone: "violet" },
  rejected: { label: "Từ chối", tone: "danger" },
  done: { label: "Đã kết thúc", tone: "neutral" },
};

/** Trạng thái giáo viên — `teacher_profiles.teacher_status` */
export const TEACHER_STATUS: Record<CrmTeacherStatus, { label: string; tone: Tone }> = {
  active: { label: "Đang dạy", tone: "success" },
  on_leave: { label: "Tạm nghỉ", tone: "warning" },
  inactive: { label: "Ngừng dạy", tone: "neutral" },
};

/** Hạng thành viên demo — ngưỡng point TODO, chưa phải luật CRM. */
export const MEMBERSHIP_TIER: Record<
  PortalMembershipTier,
  { label: string; tone: Tone; next: PortalMembershipTier | null }
> = {
  member: { label: "Thành viên", tone: "neutral", next: "loyal" },
  loyal: { label: "Thân thiết", tone: "info", next: "vip" },
  vip: { label: "VIP", tone: "warning", next: null },
};

export function formatPoints(n: number): string {
  return `${n.toLocaleString("vi-VN")} point`;
}

/** Loại thông báo — `notifications.kind` */
export const NOTIFICATION_KIND: Record<CrmNotificationKind, { label: string; tone: Tone }> = {
  info: { label: "Thông tin", tone: "info" },
  task: { label: "Tác vụ", tone: "violet" },
  shoot: { label: "Lịch quay", tone: "violet" },
  finance: { label: "Tài chính", tone: "warning" },
  hold: { label: "Bảo lưu", tone: "warning" },
  booking: { label: "Đặt phòng", tone: "info" },
  system: { label: "Hệ thống", tone: "neutral" },
};

/**
 * Types đồng bộ 100% với schema & enum của CRM Backend (`products/saas/backend/context/crm/`).
 * Khi tích hợp API thật, chỉ cần giữ nguyên các interface này và thay mock repository bằng API client.
 */

export type PortalRole = "student" | "teacher";

/**
 * Hạng thành viên theo point — layout demo.
 * Ngưỡng lên hạng chưa chốt với studio (TODO); số mock không phải luật CRM.
 */
export type PortalMembershipTier = "member" | "loyal" | "vip";

export interface PortalMembership {
  tier: PortalMembershipTier;
  points: number;
  /** Point cần để lên hạng kế. `0` khi đã VIP. */
  nextTierAt: number;
}

/** `classes.status` — `backend/context/crm/classes.md` */
export type CrmClassStatus = "upcoming" | "ongoing" | "completed" | "cancelled";

/** `attendance.status` — `backend/context/crm/attendance.md` */
export type CrmAttendanceStatus = "present" | "absent" | "excused";

/** `v_student_states.computed_status` — `backend/context/crm/student-states.md` */
export type CrmStudentComputedStatus =
  | "active"
  | "hold"
  | "expired"
  | "no_package"
  | "paused"
  | "trial"
  | "inactive";

/** `subscriptions.status` — `backend/context/crm/subscriptions.md` */
export type CrmSubscriptionStatus = "active" | "expired" | "cancelled";

/** `installments.status` — `backend/context/crm/finance.md` */
export type CrmInstallmentStatus = "open" | "partial" | "paid" | "void";

/** `crm_payments.method` — `backend/context/crm/finance.md` */
export type CrmPaymentMethod = "cash" | "transfer";

/** `holds.status` — `backend/context/crm/holds.md` */
export type CrmHoldStatus = "pending" | "approved" | "rejected" | "done";

/** `teacher_profiles.teacher_status` — `backend/context/crm/teachers.md` */
export type CrmTeacherStatus = "active" | "on_leave" | "inactive";

/** `notifications.kind` — `backend/context/crm/notifications.md` */
export type CrmNotificationKind =
  | "info"
  | "task"
  | "shoot"
  | "finance"
  | "hold"
  | "booking"
  | "system";

export type EventTone = "blue" | "violet" | "teal" | "amber";

export interface PortalClassSession {
  id: string;
  courseId: string;
  date: string; // YYYY-MM-DD
  className: string;
  time: string; // HH:mm – HH:mm
  room: string;
  teacher: string;
  studentsCount: number;
  capacity: number;
  eventTone: EventTone;
  status: CrmClassStatus;
}

export interface PortalCourse {
  id: string;
  code: string;
  name: string;
  scheduleLabel: string;
  room: string;
  teacher: string;
  studentsCount: number;
  capacity: number;
  eventTone: EventTone;
  active: boolean;
  nextDate?: string;
}

export interface PortalSubscription {
  id: string;
  skuName: string;
  kind: "course" | "hold";
  courseName?: string;
  sessions: number;
  remainingSessions: number;
  startDay: string;
  endDay: string;
  status: CrmSubscriptionStatus;
}

export interface PortalHold {
  id: string;
  fromDay: string;
  toDay: string;
  reason: string;
  status: CrmHoldStatus;
  rejectReason?: string;
  createdAt: string;
}

export interface PortalStudentProfile {
  id: string;
  code: string;
  name: string;
  phone: string;
  email: string;
  branch: string;
  level: "begin" | "inter" | "advance";
  computedStatus: CrmStudentComputedStatus;
  membership: PortalMembership;
  activeSubscription: {
    id: string;
    skuName: string;
    courseName: string;
    sessions: number;
    remainingSessions: number;
    startDay: string;
    endDay: string;
    status: CrmSubscriptionStatus;
  } | null;
  activeHold: {
    id: string;
    fromDay: string;
    toDay: string;
    reason: string;
    status: CrmHoldStatus;
  } | null;
}

export interface PortalAttendanceRecord {
  id: string;
  classId: string;
  date: string;
  className: string;
  status: CrmAttendanceStatus;
  waived: boolean;
  note?: string;
}

export interface PortalInstallment {
  id: string;
  title: string;
  amount: number;
  paid: number;
  dueDay: string;
  status: CrmInstallmentStatus;
  payments: {
    id: string;
    receiptNo: string;
    amount: number;
    method: CrmPaymentMethod;
    day: string;
  }[];
}

export interface PortalTeacherProfile {
  id: string;
  code: string;
  username: string;
  name: string;
  phone: string;
  email: string;
  branch: string;
  styles: string[];
  levels: string[];
  teacherStatus: CrmTeacherStatus;
}

/**
 * Roster học viên trả về cho Giáo viên (`GET /classes/{id}/attendance`).
 * Lưu ý RBAC CRM: Giáo viên KHÔNG nhận được `phone`, `email`, `parent_phone`, hay dữ liệu học phí.
 */
export interface TeacherRosterStudent {
  studentId: string;
  code: string;
  name: string;
  level: "begin" | "inter" | "advance";
  remainingSessions: number;
  onHold: boolean;
  status: CrmAttendanceStatus | null;
}

export interface PortalNotification {
  id: string;
  kind: CrmNotificationKind;
  title: string;
  body: string;
  link?: string;
  read: boolean;
  createdAt: string; // ISO or display date
}

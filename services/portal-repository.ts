"use client";

import {
  initialCourseRosters,
  initialStudentHolds,
  initialStudentSubscriptions,
  initialTeacherNotifications,
  initialTeacherProfile,
  teacherCourses,
  teacherSessions,
  TODAY,
} from "@/mocks/portal-data";
import type {
  CrmAttendanceStatus,
  PortalClassSession,
  PortalCourse,
  PortalHold,
  PortalNotification,
  PortalSubscription,
  PortalTeacherProfile,
  TeacherRosterStudent,
} from "@/types/crm";

/**
 * Mock Repository (FE-only, in-memory).
 * Thiết kế interface khớp với CRM API để sau này thay thế trực tiếp bằng `crmFetch`.
 */

type Listener = () => void;
const listeners = new Set<Listener>();

function emit() {
  for (const fn of listeners) fn();
}

export function subscribePortalStore(fn: Listener): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

// Mutable mock state
let teacherProfileState: PortalTeacherProfile = { ...initialTeacherProfile };
let notificationsState: PortalNotification[] = initialTeacherNotifications.map((n) => ({ ...n }));
const sessionRosters = new Map<string, TeacherRosterStudent[]>();

function cloneRoster(courseId: string): TeacherRosterStudent[] {
  const base = initialCourseRosters[courseId] ?? [];
  return base.map((s) => ({ ...s }));
}

export function getTeacherProfile(): PortalTeacherProfile {
  return teacherProfileState;
}

/** Khớp `PATCH /crm/{org}/me` (chỉ cho sửa `name`, `phone`) */
export function updateTeacherMe(patch: { name: string; phone: string }): PortalTeacherProfile {
  teacherProfileState = {
    ...teacherProfileState,
    name: patch.name.trim(),
    phone: patch.phone.trim(),
  };
  emit();
  return teacherProfileState;
}

export function getTeacherCourseById(courseId: string): PortalCourse | null {
  return teacherCourses.find((c) => c.id === courseId) ?? null;
}

export function getCourseRoster(courseId: string): TeacherRosterStudent[] {
  return cloneRoster(courseId);
}

export function getSessionById(classId: string): PortalClassSession | null {
  return teacherSessions.find((s) => s.id === classId) ?? null;
}

/** Khớp `GET /crm/{org}/classes/{class}/attendance` */
export function getSessionRoster(classId: string): TeacherRosterStudent[] {
  const existing = sessionRosters.get(classId);
  if (existing) return existing.map((s) => ({ ...s }));

  const session = getSessionById(classId);
  const seeded = cloneRoster(session?.courseId ?? "c-hh-b1");
  sessionRosters.set(classId, seeded);
  return seeded.map((s) => ({ ...s }));
}

/** Khớp `PUT / DELETE /crm/{org}/classes/{class}/attendance/{student}` (batch save trong UI) */
export function saveSessionAttendance(
  classId: string,
  marks: Record<string, CrmAttendanceStatus | null>,
): TeacherRosterStudent[] {
  const current = getSessionRoster(classId);
  const updated = current.map((s) => {
    if (s.onHold) return s; // CRM chặn điểm danh HV đang bảo lưu (422)
    return {
      ...s,
      status: marks[s.studentId] ?? null,
    };
  });
  sessionRosters.set(classId, updated);
  emit();
  return updated.map((s) => ({ ...s }));
}

/** Khớp `GET /crm/{org}/notifications` */
export function getTeacherNotifications(): PortalNotification[] {
  return notificationsState;
}

export function getUnreadNotificationCount(): number {
  return notificationsState.filter((n) => !n.read).length;
}

/** Khớp `PATCH /crm/{org}/notifications/{id}/read` */
export function markNotificationRead(id: string): void {
  notificationsState = notificationsState.map((n) => (n.id === id ? { ...n, read: true } : n));
  emit();
}

/** Khớp `POST /crm/{org}/notifications/read-all` */
export function markAllNotificationsRead(): void {
  notificationsState = notificationsState.map((n) => ({ ...n, read: true }));
  emit();
}

// Student subscriptions & holds (mock)
let studentSubscriptionsState: PortalSubscription[] = initialStudentSubscriptions.map((s) => ({
  ...s,
}));
let studentHoldsState: PortalHold[] = initialStudentHolds.map((h) => ({ ...h }));

export function getStudentSubscriptions(): PortalSubscription[] {
  return studentSubscriptionsState;
}

export function getStudentHolds(): PortalHold[] {
  return studentHoldsState;
}

export function hasActiveHoldPackage(): boolean {
  return studentSubscriptionsState.some(
    (s) => s.kind === "hold" && s.status === "active" && s.endDay >= TODAY,
  );
}

export function hasOpenHold(): boolean {
  return studentHoldsState.some(
    (h) => h.status === "pending" || (h.status === "approved" && h.toDay >= TODAY),
  );
}

/** Mô phỏng `POST /crm/{org}/holds` tuân thủ luật CRM (gói bảo lưu bắt buộc + chỉ 1 phiếu mở) */
export function createStudentHold(input: {
  fromDay: string;
  toDay: string;
  reason: string;
}): { ok: true; hold: PortalHold } | { ok: false; message: string } {
  if (!hasActiveHoldPackage()) {
    return {
      ok: false,
      message: "Bạn chưa có gói bảo lưu (SKU hold) còn hạn. Vui lòng liên hệ lễ tân.",
    };
  }
  if (hasOpenHold()) {
    return {
      ok: false,
      message: "Bạn đang có một phiếu bảo lưu chờ duyệt hoặc đang hiệu lực.",
    };
  }
  const hold: PortalHold = {
    id: `hold-${Date.now()}`,
    fromDay: input.fromDay,
    toDay: input.toDay,
    reason: input.reason.trim(),
    status: "pending",
    createdAt: "11/12/2026",
  };
  studentHoldsState = [hold, ...studentHoldsState];
  emit();
  return { ok: true, hold };
}

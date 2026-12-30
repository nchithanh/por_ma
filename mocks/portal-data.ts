import { addDays, isInWeek, weekdayIndex } from "@/lib/date";
import type {
  CrmClassStatus,
  EventTone,
  PortalAttendanceRecord,
  PortalClassSession,
  PortalCourse,
  PortalHold,
  PortalInstallment,
  PortalNotification,
  PortalStudentProfile,
  PortalSubscription,
  PortalTeacherProfile,
  TeacherRosterStudent,
} from "@/types/crm";

export const TODAY = "2026-12-11";

type CoursePattern = {
  id: string;
  code: string;
  name: string;
  weekdays: number[]; // 0=CN, 1=T2 ... 6=T7
  time: string;
  room: string;
  teacher: string;
  studentsCount: number;
  capacity: number;
  eventTone: EventTone;
};

const COURSE_PATTERNS: CoursePattern[] = [
  {
    id: "c-hh-b1",
    code: "hiphop-begin-t2t4",
    name: "Hip-hop Begin · T2-T4",
    weekdays: [1, 3],
    time: "18:00 – 19:30",
    room: "Phòng A",
    teacher: "Trần Quốc Huy",
    studentsCount: 11,
    capacity: 15,
    eventTone: "blue",
  },
  {
    id: "c-kp-i1",
    code: "kpop-inter-t6",
    name: "K-pop Inter · T6",
    weekdays: [5],
    time: "19:45 – 21:00",
    room: "Phòng B",
    teacher: "Trần Quốc Huy",
    studentsCount: 9,
    capacity: 12,
    eventTone: "violet",
  },
  {
    id: "c-hh-a2",
    code: "hiphop-adv-t3t5",
    name: "Hip-hop Advance · T3-T5",
    weekdays: [2, 4],
    time: "20:00 – 21:30",
    room: "Phòng A",
    teacher: "Trần Quốc Huy",
    studentsCount: 8,
    capacity: 12,
    eventTone: "teal",
  },
  {
    id: "c-ch-b1",
    code: "choreo-basics-t7",
    name: "Choreo Basics · T7",
    weekdays: [6],
    time: "09:00 – 10:30",
    room: "Phòng B",
    teacher: "Lê Minh Thảo",
    studentsCount: 12,
    capacity: 15,
    eventTone: "amber",
  },
];

function scheduleLabel(p: CoursePattern): string {
  const days = p.weekdays.map((d) => (d === 0 ? "CN" : `T${d + 1}`)).join(" · ");
  return `${days} · ${p.time}`;
}

function statusFor(date: string, courseId: string): CrmClassStatus {
  if (date > TODAY) return "upcoming";
  if (date === TODAY) return "ongoing";
  if (date === "2026-11-30" && courseId === "c-hh-b1") return "cancelled";
  if (date === "2026-12-03" && courseId === "c-hh-a2") return "cancelled";
  return "completed";
}

function buildSessions(courseIds: string[]): PortalClassSession[] {
  const patterns = COURSE_PATTERNS.filter((p) => courseIds.includes(p.id));
  const out: PortalClassSession[] = [];
  for (let d = "2026-11-01"; d <= "2027-01-31"; d = addDays(d, 1)) {
    const wd = weekdayIndex(d);
    for (const p of patterns) {
      if (!p.weekdays.includes(wd)) continue;
      out.push({
        id: `${p.id}-${d}`,
        courseId: p.id,
        date: d,
        className: p.name,
        time: p.time,
        room: p.room,
        teacher: p.teacher,
        studentsCount: p.studentsCount,
        capacity: p.capacity,
        eventTone: p.eventTone,
        status: statusFor(d, p.id),
      });
    }
  }
  return out;
}

export const studentSessions = buildSessions(["c-hh-b1", "c-ch-b1"]);
export const teacherSessions = buildSessions(["c-hh-b1", "c-kp-i1", "c-hh-a2"]);

export const initialStudentProfile: PortalStudentProfile = {
  id: "st-142",
  code: "HV-0142",
  name: "Nguyễn Minh Anh",
  phone: "0908 *** 421",
  email: "minhanh@example.com",
  branch: "MA Dance · Quận 10",
  level: "begin",
  computedStatus: "active",
  // Layout demo: HV mẫu đang Thân thiết. Ngưỡng 400 point lên VIP = TODO, chưa chốt với studio.
  membership: {
    tier: "loyal",
    points: 240,
    nextTierAt: 400,
  },
  activeSubscription: {
    id: "sub-88",
    skuName: "Gói 12 buổi · Hip-hop Begin",
    courseName: "Hip-hop Begin · T2-T4",
    sessions: 12,
    remainingSessions: 7,
    startDay: "2026-11-01",
    endDay: "2027-03-31",
    status: "active",
  },
  activeHold: null,
};

export const studentCourses: PortalCourse[] = COURSE_PATTERNS.filter((p) =>
  ["c-hh-b1", "c-ch-b1"].includes(p.id),
).map((p) => ({
  id: p.id,
  code: p.code,
  name: p.name,
  scheduleLabel: scheduleLabel(p),
  room: p.room,
  teacher: p.teacher,
  studentsCount: p.studentsCount,
  capacity: p.capacity,
  eventTone: p.eventTone,
  active: true,
  nextDate: studentSessions.find((s) => s.courseId === p.id && s.date >= TODAY)?.date,
}));

export const studentAttendanceHistory: PortalAttendanceRecord[] = studentSessions
  .filter((s) => s.date < TODAY)
  .slice(-8)
  .reverse()
  .map((s, i) => ({
    id: `att-${s.id}`,
    classId: s.id,
    date: s.date,
    className: s.className,
    status: i === 2 ? "excused" : i === 4 ? "absent" : "present",
    waived: s.status === "cancelled",
    note:
      s.status === "cancelled"
        ? "Lớp hủy — không trừ buổi"
        : i === 2
          ? "Báo lễ tân trước buổi học"
          : undefined,
  }));

export const studentUpcomingSessions = studentSessions
  .filter((s) => s.date >= TODAY && s.status !== "cancelled")
  .slice(0, 4);

export const studentWeekCount = studentSessions.filter(
  (s) => isInWeek(s.date, TODAY) && s.status !== "cancelled",
).length;

export const studentInstallments: PortalInstallment[] = [
  {
    id: "inst-102",
    title: "Học phí tháng 12 · Choreo Basics",
    amount: 1200000,
    paid: 0,
    dueDay: "2026-12-15",
    status: "open",
    payments: [],
  },
  {
    id: "inst-101",
    title: "Gói 12 buổi · Hip-hop Begin",
    amount: 2400000,
    paid: 2400000,
    dueDay: "2026-11-05",
    status: "paid",
    payments: [
      {
        id: "pay-501",
        receiptNo: "PT-2611-0042",
        amount: 2400000,
        method: "transfer",
        day: "2026-11-01",
      },
    ],
  },
];

export const initialTeacherProfile: PortalTeacherProfile = {
  id: "gv-7",
  code: "GV-0007",
  username: "huy.tran",
  name: "Trần Quốc Huy",
  phone: "0912 345 678",
  email: "quochuy@example.com",
  branch: "MA Dance · Quận 10",
  styles: ["Hip-hop", "K-pop"],
  levels: ["Begin", "Inter", "Advance"],
  teacherStatus: "active",
};

export const teacherTodaySessions = teacherSessions.filter((s) => s.date === TODAY);

export const teacherCourses: PortalCourse[] = COURSE_PATTERNS.filter((p) =>
  ["c-hh-b1", "c-kp-i1", "c-hh-a2"].includes(p.id),
).map((p) => ({
  id: p.id,
  code: p.code,
  name: p.name,
  scheduleLabel: scheduleLabel(p),
  room: p.room,
  teacher: p.teacher,
  studentsCount: p.studentsCount,
  capacity: p.capacity,
  eventTone: p.eventTone,
  active: true,
  nextDate: teacherSessions.find((s) => s.courseId === p.id && s.date >= TODAY)?.date,
}));

export const teacherWeekStats = {
  thisWeek: teacherSessions.filter((s) => isInWeek(s.date, TODAY) && s.status !== "cancelled")
    .length,
  thisMonth: teacherSessions.filter(
    (s) => s.date.startsWith(TODAY.slice(0, 7)) && s.status !== "cancelled",
  ).length,
  students: teacherCourses.reduce((sum, c) => sum + c.studentsCount, 0),
};

/**
 * Roster học viên mẫu theo khóa (ẩn phone/email/học phí đúng RBAC CRM của role `teacher`).
 */
export const initialCourseRosters: Record<string, TeacherRosterStudent[]> = {
  "c-hh-b1": [
    { studentId: "st-142", code: "HV-0142", name: "Nguyễn Minh Anh", level: "begin", remainingSessions: 7, onHold: false, status: "present" },
    { studentId: "st-145", code: "HV-0145", name: "Phạm Gia Bảo", level: "begin", remainingSessions: 5, onHold: false, status: "present" },
    { studentId: "st-148", code: "HV-0148", name: "Lê Hoàng Châu", level: "begin", remainingSessions: 9, onHold: false, status: "excused" },
    { studentId: "st-151", code: "HV-0151", name: "Trần Thảo Vy", level: "begin", remainingSessions: 4, onHold: true, status: null },
    { studentId: "st-153", code: "HV-0153", name: "Đỗ Quang Minh", level: "begin", remainingSessions: 6, onHold: false, status: "absent" },
    { studentId: "st-156", code: "HV-0156", name: "Võ Ngọc Hân", level: "begin", remainingSessions: 10, onHold: false, status: null },
  ],
  "c-kp-i1": [
    { studentId: "st-201", code: "HV-0201", name: "Hoàng Khánh Linh", level: "inter", remainingSessions: 8, onHold: false, status: "present" },
    { studentId: "st-204", code: "HV-0204", name: "Nguyễn Bảo Trâm", level: "inter", remainingSessions: 3, onHold: false, status: "present" },
    { studentId: "st-209", code: "HV-0209", name: "Bùi Anh Thư", level: "inter", remainingSessions: 6, onHold: true, status: null },
    { studentId: "st-212", code: "HV-0212", name: "Đặng Minh Khôi", level: "inter", remainingSessions: 11, onHold: false, status: null },
  ],
  "c-hh-a2": [
    { studentId: "st-301", code: "HV-0301", name: "Lý Gia Huy", level: "advance", remainingSessions: 9, onHold: false, status: "present" },
    { studentId: "st-305", code: "HV-0305", name: "Trương Nhật Nam", level: "advance", remainingSessions: 4, onHold: false, status: "present" },
    { studentId: "st-308", code: "HV-0308", name: "Phan Tú Anh", level: "advance", remainingSessions: 7, onHold: false, status: null },
  ],
};

export const initialTeacherNotifications: PortalNotification[] = [
  {
    id: "noti-1",
    kind: "info",
    title: "Nhắc điểm danh buổi K-pop Inter · T6",
    body: "Buổi học hôm nay 19:45 – 21:00 tại Phòng B có 9 học viên.",
    link: "/teacher/attendance/c-kp-i1-2026-12-11",
    read: false,
    createdAt: "11/12/2026 · 18:30",
  },
  {
    id: "noti-2",
    kind: "hold",
    title: "Học viên Trần Thảo Vy đang bảo lưu",
    body: "Phiếu bảo lưu đã được duyệt từ 08/12 đến 22/12. Hệ thống tự khóa điểm danh trong khoảng thời gian này.",
    link: "/teacher/classes/c-hh-b1",
    read: false,
    createdAt: "10/12/2026 · 14:15",
  },
  {
    id: "noti-3",
    kind: "shoot",
    title: "Lịch quay cuối khóa Hip-hop Advance",
    body: "Studio đã xếp lịch quay cho lớp Hip-hop Advance vào T5 tuần sau tại Phòng A.",
    link: "/teacher/schedule",
    read: true,
    createdAt: "08/12/2026 · 10:00",
  },
];

export const initialStudentSubscriptions: PortalSubscription[] = [
  {
    id: "sub-88",
    skuName: "Gói 12 buổi · Hip-hop Begin",
    kind: "course",
    courseName: "Hip-hop Begin · T2-T4",
    sessions: 12,
    remainingSessions: 7,
    startDay: "2026-11-01",
    endDay: "2027-03-31",
    status: "active",
  },
  {
    id: "sub-89",
    skuName: "Gói 8 buổi · Choreo Basics",
    kind: "course",
    courseName: "Choreo Basics · T7",
    sessions: 8,
    remainingSessions: 5,
    startDay: "2026-11-15",
    endDay: "2027-02-28",
    status: "active",
  },
  {
    id: "sub-hold-1",
    skuName: "Gói bảo lưu tiêu chuẩn (SKU Hold)",
    kind: "hold",
    sessions: 1,
    remainingSessions: 1,
    startDay: "2026-11-01",
    endDay: "2027-05-01",
    status: "active",
  },
  {
    id: "sub-54",
    skuName: "Gói 8 buổi · Hip-hop Begin",
    kind: "course",
    courseName: "Hip-hop Begin · T2-T4",
    sessions: 8,
    remainingSessions: 0,
    startDay: "2026-08-01",
    endDay: "2026-10-31",
    status: "expired",
  },
];

export const initialStudentHolds: PortalHold[] = [
  {
    id: "hold-12",
    fromDay: "2026-09-10",
    toDay: "2026-09-20",
    reason: "Đi công tác ngoài tỉnh",
    status: "done",
    createdAt: "08/09/2026",
  },
];

export function formatVnd(amount: number): string {
  return `${amount.toLocaleString("vi-VN")} ₫`;
}

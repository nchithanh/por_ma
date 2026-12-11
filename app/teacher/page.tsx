import Link from "next/link";
import { EmptyState, PageHeader, Section, StatCard, TonePill } from "@/components/ui";
import { formatDateVi, weekdayShort } from "@/lib/date";
import { CLASS_STATUS } from "@/lib/status";
import {
  initialTeacherProfile,
  teacherCourses,
  teacherTodaySessions,
  teacherWeekStats,
} from "@/mocks/portal-data";

export default function TeacherOverviewPage() {
  return (
    <>
      <PageHeader
        title={`Xin chào, ${initialTeacherProfile.name}`}
        subtitle={`${initialTeacherProfile.branch} · Mã ${initialTeacherProfile.code}`}
      />

      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard label="Buổi dạy tuần này" value={String(teacherWeekStats.thisWeek)} />
        <StatCard label="Buổi dạy tháng này" value={String(teacherWeekStats.thisMonth)} />
        <StatCard label="Tổng học viên" value={String(teacherWeekStats.students)} />
      </div>

      <Section
        title="Lịch dạy hôm nay"
        action={
          <Link href="/teacher/schedule" className="text-sm font-semibold underline underline-offset-4">
            Xem lịch tháng
          </Link>
        }
      >
        {teacherTodaySessions.length === 0 ? (
          <EmptyState text="Hôm nay bạn không có buổi dạy nào." />
        ) : (
          <div className="space-y-3">
            {teacherTodaySessions.map((s) => {
              const st = CLASS_STATUS[s.status];
              return (
                <div
                  key={s.id}
                  className="card flex flex-wrap items-center justify-between gap-3 p-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{s.className}</span>
                      <TonePill tone={st.tone}>{st.label}</TonePill>
                    </div>
                    <div className="text-sm text-[var(--muted)]">
                      {weekdayShort(s.date)} · {formatDateVi(s.date)} · {s.time} · {s.room} ·{" "}
                      {s.studentsCount}/{s.capacity} học viên
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link href={`/teacher/classes/${s.courseId}`} className="btn-outline btn-sm">
                      Chi tiết lớp
                    </Link>
                    <Link href={`/teacher/attendance/${s.id}`} className="btn-save btn-sm">
                      Điểm danh
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Section>

      <Section
        title="Lớp đang phụ trách"
        action={
          <Link href="/teacher/classes" className="text-sm font-semibold underline underline-offset-4">
            Xem tất cả
          </Link>
        }
      >
        {teacherCourses.length === 0 ? (
          <EmptyState text="Chưa có lớp nào được phân công." />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {teacherCourses.map((c) => (
              <Link
                key={c.id}
                href={`/teacher/classes/${c.id}`}
                className="card block space-y-2 p-4 transition hover:border-[var(--ink)]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="font-semibold">{c.name}</div>
                  <TonePill tone={c.active ? "success" : "neutral"}>
                    {c.active ? "Đang dạy" : "Tạm ngưng"}
                  </TonePill>
                </div>
                <div className="text-sm text-[var(--muted)]">
                  {c.scheduleLabel} · {c.room}
                </div>
                <div className="text-xs text-[var(--muted)]">
                  Sĩ số: {c.studentsCount}/{c.capacity} học viên
                  {c.nextDate ? ` · Buổi kế tiếp ${formatDateVi(c.nextDate)}` : ""}
                </div>
              </Link>
            ))}
          </div>
        )}
      </Section>
    </>
  );
}

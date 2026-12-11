import { ArrowLeft, CalendarCheck2, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { EmptyState, Field, PageHeader, Section, TonePill } from "@/components/ui";
import { formatDateVi, weekdayShort } from "@/lib/date";
import { CLASS_STATUS } from "@/lib/status";
import {
  initialCourseRosters,
  teacherCourses,
  teacherSessions,
  TODAY,
} from "@/mocks/portal-data";

/** Static export (GitHub Pages): pre-render mọi lớp đang phụ trách. */
export function generateStaticParams() {
  return teacherCourses.map((c) => ({ id: c.id }));
}

export default async function TeacherClassDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const course = teacherCourses.find((c) => c.id === id);

  if (!course) {
    return (
      <div className="space-y-4">
        <Link href="/teacher/classes" className="btn-cancel btn-sm inline-flex">
          <ArrowLeft size={15} />
          Quay lại danh sách lớp
        </Link>
        <EmptyState text="Không tìm thấy thông tin lớp học." />
      </div>
    );
  }

  const roster = initialCourseRosters[course.id] ?? [];
  const upcomingSessions = teacherSessions
    .filter((s) => s.courseId === course.id && s.date >= TODAY)
    .slice(0, 3);

  return (
    <>
      <div className="space-y-3">
        <Link href="/teacher/classes" className="btn-cancel btn-sm inline-flex">
          <ArrowLeft size={15} />
          Danh sách lớp
        </Link>
        <PageHeader
          title={course.name}
          subtitle={`Mã khóa: ${course.code} · ${course.scheduleLabel}`}
        />
      </div>

      <Section title="Thông tin lớp">
        <div className="card grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4">
          <Field label="Lịch học" value={course.scheduleLabel} />
          <Field label="Phòng học" value={course.room} />
          <Field label="Sĩ số" value={`${course.studentsCount}/${course.capacity} học viên`} />
          <div>
            <div className="label-muted">Trạng thái</div>
            <div className="mt-1">
              <TonePill tone={course.active ? "success" : "neutral"}>
                {course.active ? "Đang dạy" : "Tạm ngưng"}
              </TonePill>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Buổi học sắp tới">
        {upcomingSessions.length === 0 ? (
          <EmptyState text="Không còn buổi học sắp tới cho lớp này." />
        ) : (
          <div className="card divide-y divide-[var(--line)]">
            {upcomingSessions.map((s) => {
              const st = CLASS_STATUS[s.status];
              return (
                <div
                  key={s.id}
                  className="flex flex-wrap items-center justify-between gap-3 p-4"
                >
                  <div>
                    <div className="font-semibold">
                      {weekdayShort(s.date)} · {formatDateVi(s.date)} · {s.time}
                    </div>
                    <div className="text-xs text-[var(--muted)]">{s.room}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <TonePill tone={st.tone}>{st.label}</TonePill>
                    <Link href={`/teacher/attendance/${s.id}`} className="btn-save btn-sm">
                      <CalendarCheck2 size={14} />
                      Điểm danh
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Section>

      <Section title={`Danh sách học viên (${roster.length})`}>
        <div className="mb-3 flex items-start gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5 text-xs text-[var(--muted)]">
          <ShieldAlert size={15} className="mt-0.5 shrink-0" />
          <span>
            Theo phân quyền CRM của vai trò Giáo viên, thông tin liên hệ (SĐT, email, phụ huynh) và
            học phí của học viên được ẩn.
          </span>
        </div>

        {roster.length === 0 ? (
          <EmptyState text="Chưa có học viên nào trong lớp này." />
        ) : (
          <div className="card divide-y divide-[var(--line)]">
            {roster.map((st) => (
              <div
                key={st.studentId}
                className="flex flex-wrap items-center justify-between gap-3 p-4"
              >
                <div>
                  <div className="font-semibold">{st.name}</div>
                  <div className="text-xs text-[var(--muted)]">
                    {st.code} · Cấp độ: {st.level.toUpperCase()} · Còn {st.remainingSessions} buổi
                  </div>
                </div>
                {st.onHold ? (
                  <TonePill tone="violet">Đang bảo lưu</TonePill>
                ) : (
                  <TonePill tone="success">Đang học</TonePill>
                )}
              </div>
            ))}
          </div>
        )}
      </Section>
    </>
  );
}

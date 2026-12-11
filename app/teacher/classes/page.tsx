import Link from "next/link";
import { EmptyState, PageHeader, Section, TonePill } from "@/components/ui";
import { formatDateVi } from "@/lib/date";
import { teacherCourses } from "@/mocks/portal-data";

export default function TeacherClassesPage() {
  return (
    <>
      <PageHeader title="Lớp dạy" subtitle={`${teacherCourses.length} lớp đang phụ trách`} />

      <Section title="Danh sách lớp">
        {teacherCourses.length === 0 ? (
          <EmptyState text="Chưa có lớp nào được phân công." />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {teacherCourses.map((c) => (
              <Link
                key={c.id}
                href={`/teacher/classes/${c.id}`}
                className="card block space-y-2.5 p-5 transition hover:border-[var(--ink)]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="text-base font-bold tracking-tight">{c.name}</div>
                  <TonePill tone={c.active ? "success" : "neutral"}>
                    {c.active ? "Đang dạy" : "Tạm ngưng"}
                  </TonePill>
                </div>
                <div className="text-sm text-[var(--muted)]">
                  {c.scheduleLabel} · {c.room}
                </div>
                <div className="flex items-center justify-between pt-1 text-xs text-[var(--muted)]">
                  <span>
                    Sĩ số: <strong className="text-[var(--ink)]">{c.studentsCount}/{c.capacity}</strong>
                  </span>
                  {c.nextDate && <span>Buổi kế: {formatDateVi(c.nextDate)}</span>}
                </div>
              </Link>
            ))}
          </div>
        )}
      </Section>
    </>
  );
}

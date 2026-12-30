import Link from "next/link";
import { MembershipCard } from "@/components/membership-card";
import { EmptyState, PageHeader, Section, StatCard, TonePill } from "@/components/ui";
import { formatDateVi, weekRange, weekdayShort } from "@/lib/date";
import { CLASS_STATUS, INSTALLMENT_STATUS, SUBSCRIPTION_STATUS } from "@/lib/status";
import {
  formatVnd,
  initialStudentProfile,
  studentCourses,
  studentInstallments,
  studentUpcomingSessions,
  studentWeekCount,
  TODAY,
} from "@/mocks/portal-data";

export default function StudentOverviewPage() {
  const sub = initialStudentProfile.activeSubscription;
  const openInstallments = studentInstallments.filter(
    (i) => i.status === "open" || i.status === "partial",
  );
  const { start, end } = weekRange(TODAY);

  return (
    <>
      <PageHeader
        title={`Xin chào, ${initialStudentProfile.name}`}
        subtitle={`${initialStudentProfile.branch} · Mã ${initialStudentProfile.code}`}
      />

      <MembershipCard membership={initialStudentProfile.membership} />

      {sub ? (
        <div className="card space-y-4 p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="label-muted">Gói học hiện tại</div>
              <div className="text-lg font-bold tracking-tight">{sub.skuName}</div>
              <div className="text-xs text-[var(--muted)]">
                Lớp: {sub.courseName} · Hết hạn {formatDateVi(sub.endDay)}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <TonePill tone={SUBSCRIPTION_STATUS[sub.status].tone}>
                {SUBSCRIPTION_STATUS[sub.status].label}
              </TonePill>
              <span className="pill-solid">Còn {sub.remainingSessions} buổi</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs text-[var(--muted)]">
              <span>
                Đã dùng {sub.sessions - sub.remainingSessions} / {sub.sessions} buổi
              </span>
              <span>Còn {sub.remainingSessions} buổi</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[var(--surface)]">
              <div
                className="h-full rounded-full bg-[var(--ink)]"
                style={{
                  width: `${Math.round(((sub.sessions - sub.remainingSessions) / sub.sessions) * 100)}%`,
                }}
              />
            </div>
          </div>
        </div>
      ) : (
        <EmptyState text="Bạn chưa có gói học nào đang hoạt động. Liên hệ lễ tân studio để đăng ký." />
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <StatCard
          label="Buổi học tuần này"
          value={String(studentWeekCount)}
          hint={`${formatDateVi(start)} – ${formatDateVi(end)}`}
        />
        <StatCard
          label="Lớp đang theo học"
          value={String(studentCourses.length)}
          hint={studentCourses.map((c) => c.name).join(" · ")}
        />
      </div>

      <Section
        title="Buổi học sắp tới"
        action={
          <Link href="/student/schedule" className="text-sm font-semibold underline underline-offset-4">
            Xem lịch tháng
          </Link>
        }
      >
        {studentUpcomingSessions.length === 0 ? (
          <EmptyState text="Chưa có buổi học nào sắp tới." />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {studentUpcomingSessions.map((s) => {
              const st = CLASS_STATUS[s.status];
              return (
                <div key={s.id} className="card space-y-2 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="font-semibold">{s.className}</div>
                    <TonePill tone={st.tone}>{st.label}</TonePill>
                  </div>
                  <div className="text-sm text-[var(--muted)]">
                    {weekdayShort(s.date)} · {formatDateVi(s.date)} · {s.time}
                  </div>
                  <div className="text-xs text-[var(--muted)]">
                    {s.room} · GV {s.teacher}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Section>

      {openInstallments.length > 0 && (
        <Section
          title="Cần thanh toán"
          action={
            <Link href="/student/history" className="text-sm font-semibold underline underline-offset-4">
              Xem lịch sử
            </Link>
          }
        >
          <div className="card divide-y divide-[var(--line)]">
            {openInstallments.map((item) => {
              const st = INSTALLMENT_STATUS[item.status];
              const remaining = item.amount - item.paid;
              return (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 p-4"
                >
                  <div>
                    <div className="font-semibold">{item.title}</div>
                    <div className="text-xs text-[var(--muted)]">
                      Hạn thanh toán: {formatDateVi(item.dueDay)}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold">{formatVnd(remaining)}</span>
                    <TonePill tone={st.tone}>{st.label}</TonePill>
                  </div>
                </div>
              );
            })}
          </div>
        </Section>
      )}
    </>
  );
}

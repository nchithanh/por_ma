import { EmptyState, PageHeader, Section, TonePill } from "@/components/ui";
import { formatDateVi } from "@/lib/date";
import { ATTENDANCE_STATUS, INSTALLMENT_STATUS } from "@/lib/status";
import {
  formatVnd,
  studentAttendanceHistory,
  studentInstallments,
} from "@/mocks/portal-data";

export default function StudentHistoryPage() {
  const presentCount = studentAttendanceHistory.filter((a) => a.status === "present").length;

  return (
    <>
      <PageHeader title="Lịch sử" subtitle="Điểm danh và công nợ / thanh toán theo CRM" />

      <Section title={`Điểm danh · ${presentCount}/${studentAttendanceHistory.length} buổi có mặt`}>
        {studentAttendanceHistory.length === 0 ? (
          <EmptyState text="Chưa có lịch sử điểm danh." />
        ) : (
          <div className="card divide-y divide-[var(--line)]">
            {studentAttendanceHistory.map((item) => {
              const st = ATTENDANCE_STATUS[item.status];
              return (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 p-4"
                >
                  <div>
                    <div className="font-semibold">{formatDateVi(item.date)}</div>
                    <div className="text-xs text-[var(--muted)]">
                      {item.className}
                      {item.note ? ` · ${item.note}` : ""}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.waived && <TonePill tone="neutral">Không trừ buổi</TonePill>}
                    <TonePill tone={st.tone}>{st.label}</TonePill>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Section>

      <Section title="Công nợ & Thanh toán">
        {studentInstallments.length === 0 ? (
          <EmptyState text="Chưa có khoản công nợ hay phiếu thu nào." />
        ) : (
          <div className="card divide-y divide-[var(--line)]">
            {studentInstallments.map((inst) => {
              const st = INSTALLMENT_STATUS[inst.status];
              return (
                <div key={inst.id} className="space-y-2 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold">{inst.title}</div>
                      <div className="text-xs text-[var(--muted)]">
                        Hạn: {formatDateVi(inst.dueDay)} · Đã đóng {formatVnd(inst.paid)} /{" "}
                        {formatVnd(inst.amount)}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold">{formatVnd(inst.amount)}</span>
                      <TonePill tone={st.tone}>{st.label}</TonePill>
                    </div>
                  </div>

                  {inst.payments.length > 0 && (
                    <div className="rounded-xl bg-[var(--surface)] px-3 py-2 text-xs text-[var(--muted)]">
                      {inst.payments.map((p) => (
                        <div key={p.id} className="flex flex-wrap justify-between gap-2">
                          <span>
                            Phiếu <strong className="text-[var(--ink)]">{p.receiptNo}</strong> ·{" "}
                            {p.method === "transfer" ? "Chuyển khoản" : "Tiền mặt"} ·{" "}
                            {formatDateVi(p.day)}
                          </span>
                          <span className="font-semibold text-[var(--ink)]">
                            {formatVnd(p.amount)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </Section>
    </>
  );
}

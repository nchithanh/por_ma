"use client";

import { AlertCircle, CheckCircle2, PauseCircle, Plus, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { EmptyState, PageHeader, Section, TonePill } from "@/components/ui";
import { formatDateVi } from "@/lib/date";
import { HOLD_STATUS, SUBSCRIPTION_STATUS } from "@/lib/status";
import { studentCourses, TODAY } from "@/mocks/portal-data";
import {
  createStudentHold,
  getStudentHolds,
  getStudentSubscriptions,
  hasActiveHoldPackage,
  hasOpenHold,
  subscribePortalStore,
} from "@/services/portal-repository";
import type { PortalHold, PortalSubscription } from "@/types/crm";

export default function StudentLearningPage() {
  const [subscriptions, setSubscriptions] = useState<PortalSubscription[]>(() =>
    getStudentSubscriptions(),
  );
  const [holds, setHolds] = useState<PortalHold[]>(() => getStudentHolds());
  const [canHoldPkg, setCanHoldPkg] = useState(() => hasActiveHoldPackage());
  const [openHoldExists, setOpenHoldExists] = useState(() => hasOpenHold());

  // Hold request modal
  const [modalOpen, setModalOpen] = useState(false);
  const [fromDay, setFromDay] = useState("2026-12-15");
  const [toDay, setToDay] = useState("2026-12-25");
  const [reason, setReason] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    return subscribePortalStore(() => {
      setSubscriptions([...getStudentSubscriptions()]);
      setHolds([...getStudentHolds()]);
      setCanHoldPkg(hasActiveHoldPackage());
      setOpenHoldExists(hasOpenHold());
    });
  }, []);

  function openHoldModal() {
    setFormError(null);
    setFeedback(null);
    setReason("");
    setModalOpen(true);
  }

  function handleSubmitForm(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    if (!fromDay || !toDay) {
      setFormError("Vui lòng chọn đầy đủ ngày bắt đầu và ngày kết thúc.");
      return;
    }
    if (fromDay < TODAY) {
      setFormError("Ngày bắt đầu bảo lưu phải từ hôm nay trở đi.");
      return;
    }
    if (toDay < fromDay) {
      setFormError("Ngày kết thúc phải lớn hơn hoặc bằng ngày bắt đầu.");
      return;
    }
    if (!reason.trim()) {
      setFormError("Vui lòng nhập lý do bảo lưu.");
      return;
    }
    setConfirmOpen(true);
  }

  function confirmCreateHold() {
    const res = createStudentHold({ fromDay, toDay, reason });
    setConfirmOpen(false);
    if (!res.ok) {
      setFormError(res.message);
      return;
    }
    setModalOpen(false);
    setFeedback("Đã gửi yêu cầu bảo lưu (trạng thái Chờ duyệt · dữ liệu demo).");
  }

  const activeSubs = subscriptions.filter((s) => s.status === "active");
  const pastSubs = subscriptions.filter((s) => s.status !== "active");

  return (
    <>
      <PageHeader
        title="Gói học & Lớp đang học"
        subtitle="Quản lý subscriptions, lớp đang theo học và phiếu bảo lưu"
      />

      {feedback && (
        <div className="flex items-center gap-2 rounded-xl border border-[#a7f3d0] bg-[#ecfdf5] px-4 py-3 text-sm font-medium text-[#047857]">
          <CheckCircle2 size={16} />
          <span>{feedback}</span>
        </div>
      )}

      {/* 1. Lớp đang theo học */}
      <Section
        title={`Lớp đang theo học (${studentCourses.length})`}
        action={
          <Link href="/student/schedule" className="text-sm font-semibold underline underline-offset-4">
            Xem lịch học
          </Link>
        }
      >
        {studentCourses.length === 0 ? (
          <EmptyState text="Bạn chưa ghi danh lớp học nào." />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {studentCourses.map((c) => (
              <div key={c.id} className="card space-y-2 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="font-semibold">{c.name}</div>
                  <TonePill tone={c.active ? "success" : "neutral"}>
                    {c.active ? "Đang học" : "Tạm ngưng"}
                  </TonePill>
                </div>
                <div className="text-sm text-[var(--muted)]">
                  {c.scheduleLabel} · {c.room}
                </div>
                <div className="text-xs text-[var(--muted)]">
                  GV {c.teacher}
                  {c.nextDate ? ` · Buổi kế tiếp ${formatDateVi(c.nextDate)}` : ""}
                </div>
              </div>
            ))}
          </div>
        )}
      </Section>

      {/* 2. Gói học (Subscriptions) */}
      <Section title={`Gói học đang hoạt động (${activeSubs.length})`}>
        {activeSubs.length === 0 ? (
          <EmptyState text="Không có gói học nào đang hoạt động." />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {activeSubs.map((sub) => {
              const st = SUBSCRIPTION_STATUS[sub.status];
              const used = sub.sessions - sub.remainingSessions;
              const pct = sub.sessions > 0 ? Math.round((used / sub.sessions) * 100) : 0;
              return (
                <div key={sub.id} className="card space-y-3 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-0.5">
                      <div className="font-semibold">{sub.skuName}</div>
                      <div className="text-xs text-[var(--muted)]">
                        {sub.kind === "hold"
                          ? "Gói quyền bảo lưu (SKU hold)"
                          : `Lớp: ${sub.courseName}`}
                      </div>
                    </div>
                    <TonePill tone={st.tone}>{st.label}</TonePill>
                  </div>

                  {sub.kind === "course" && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs text-[var(--muted)]">
                        <span>
                          Đã dùng {used}/{sub.sessions} buổi
                        </span>
                        <span className="font-semibold text-[var(--ink)]">
                          Còn {sub.remainingSessions} buổi
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-[var(--surface)]">
                        <div
                          className="h-full rounded-full bg-[var(--ink)]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between text-xs text-[var(--muted)]">
                    <span>Bắt đầu: {formatDateVi(sub.startDay)}</span>
                    <span>Hết hạn: {formatDateVi(sub.endDay)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Section>

      {pastSubs.length > 0 && (
        <Section title={`Gói đã hết hạn / đã hủy (${pastSubs.length})`}>
          <div className="card divide-y divide-[var(--line)]">
            {pastSubs.map((sub) => {
              const st = SUBSCRIPTION_STATUS[sub.status];
              return (
                <div
                  key={sub.id}
                  className="flex flex-wrap items-center justify-between gap-3 p-4"
                >
                  <div>
                    <div className="font-semibold">{sub.skuName}</div>
                    <div className="text-xs text-[var(--muted)]">
                      {formatDateVi(sub.startDay)} – {formatDateVi(sub.endDay)} · Còn{" "}
                      {sub.remainingSessions}/{sub.sessions} buổi
                    </div>
                  </div>
                  <TonePill tone={st.tone}>{st.label}</TonePill>
                </div>
              );
            })}
          </div>
        </Section>
      )}

      {/* 3. Bảo lưu (Holds) */}
      <Section
        title="Bảo lưu (Holds)"
        action={
          <button
            type="button"
            onClick={openHoldModal}
            disabled={!canHoldPkg || openHoldExists}
            className="btn-primary btn-sm disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus size={15} />
            Gửi yêu cầu bảo lưu
          </button>
        }
      >
        <div className="mb-3 flex items-start gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5 text-xs text-[var(--muted)]">
          <PauseCircle size={15} className="mt-0.5 shrink-0" />
          <span>
            Quy tắc CRM: Cần có <strong>gói bảo lưu (SKU hold)</strong> còn hạn và chỉ được mở{" "}
            <strong>1 phiếu bảo lưu</strong> tại một thời điểm. Khi được duyệt, hệ thống tự khóa
            điểm danh trong khoảng ngày bảo lưu.
          </span>
        </div>

        {holds.length === 0 ? (
          <EmptyState text="Chưa có phiếu bảo lưu nào." />
        ) : (
          <div className="card divide-y divide-[var(--line)]">
            {holds.map((h) => {
              const st = HOLD_STATUS[h.status];
              return (
                <div
                  key={h.id}
                  className="flex flex-wrap items-start justify-between gap-3 p-4"
                >
                  <div className="space-y-1">
                    <div className="font-semibold">
                      {formatDateVi(h.fromDay)} – {formatDateVi(h.toDay)}
                    </div>
                    <div className="text-sm text-[var(--muted)]">{h.reason}</div>
                    {h.rejectReason && (
                      <div className="text-xs text-[#b91c1c]">
                        Lý do từ chối: {h.rejectReason}
                      </div>
                    )}
                    <div className="text-xs text-[var(--muted)]">Ngày tạo: {h.createdAt}</div>
                  </div>
                  <TonePill tone={st.tone}>{st.label}</TonePill>
                </div>
              );
            })}
          </div>
        )}
      </Section>

      {/* Modal gửi yêu cầu bảo lưu */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Gửi yêu cầu bảo lưu"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="card w-full max-w-md space-y-4 p-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="label-muted">Bảo lưu gói học</div>
                <h3 className="text-lg font-bold tracking-tight">Gửi yêu cầu bảo lưu</h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Đóng"
                className="btn-icon h-8 w-8"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSubmitForm} className="space-y-4" noValidate>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label htmlFor="hold-from" className="label-muted block">
                    Từ ngày
                  </label>
                  <input
                    id="hold-from"
                    type="date"
                    value={fromDay}
                    onChange={(e) => setFromDay(e.target.value)}
                    className="w-full rounded-xl border border-[var(--line)] bg-white px-3 py-2 text-sm outline-none focus:border-[var(--ink)]"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="hold-to" className="label-muted block">
                    Đến ngày
                  </label>
                  <input
                    id="hold-to"
                    type="date"
                    value={toDay}
                    onChange={(e) => setToDay(e.target.value)}
                    className="w-full rounded-xl border border-[var(--line)] bg-white px-3 py-2 text-sm outline-none focus:border-[var(--ink)]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="hold-reason" className="label-muted block">
                  Lý do bảo lưu
                </label>
                <textarea
                  id="hold-reason"
                  rows={3}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Ví dụ: Đi công tác, bận lịch thi..."
                  className="w-full rounded-xl border border-[var(--line)] bg-white px-3 py-2 text-sm outline-none focus:border-[var(--ink)]"
                />
              </div>

              {formError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-[#fecaca] bg-[#fef2f2] px-3 py-2 text-xs font-medium text-[#b91c1c]"
                >
                  <AlertCircle size={14} className="mt-0.5 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <div className="flex items-center justify-end gap-2 border-t border-[var(--line)] pt-3">
                <button
                  type="button"
                  className="btn-cancel btn-sm"
                  onClick={() => setModalOpen(false)}
                >
                  Hủy
                </button>
                <button type="submit" className="btn-save btn-sm">
                  Gửi yêu cầu
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={confirmOpen}
        title="Xác nhận gửi yêu cầu bảo lưu?"
        description={`Khoảng thời gian: ${formatDateVi(fromDay)} – ${formatDateVi(toDay)}. Phiếu sẽ ở trạng thái Chờ duyệt cho đến khi quản lý xử lý.`}
        confirmLabel="Gửi yêu cầu"
        tone="save"
        onConfirm={confirmCreateHold}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  );
}

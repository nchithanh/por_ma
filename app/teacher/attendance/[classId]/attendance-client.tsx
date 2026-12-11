"use client";

import { ArrowLeft, CheckCircle2, Lock, RotateCcw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { EmptyState, PageHeader, StatCard, TonePill } from "@/components/ui";
import { formatDateVi, weekdayShort } from "@/lib/date";
import { ATTENDANCE_STATUS, CLASS_STATUS } from "@/lib/status";
import {
  getSessionById,
  getSessionRoster,
  saveSessionAttendance,
} from "@/services/portal-repository";
import type { CrmAttendanceStatus, TeacherRosterStudent } from "@/types/crm";

const STATUS_OPTIONS: CrmAttendanceStatus[] = ["present", "absent", "excused"];

export function TeacherAttendanceClient({ classId }: { classId: string }) {
  const router = useRouter();

  const session = useMemo(() => getSessionById(classId), [classId]);
  const [savedRoster, setSavedRoster] = useState<TeacherRosterStudent[]>(() =>
    getSessionRoster(classId),
  );
  const [draft, setDraft] = useState<Record<string, CrmAttendanceStatus | null>>(() => {
    const initial: Record<string, CrmAttendanceStatus | null> = {};
    for (const s of savedRoster) initial[s.studentId] = s.status;
    return initial;
  });

  const [confirmSaveOpen, setConfirmSaveOpen] = useState(false);
  const [confirmLeaveOpen, setConfirmLeaveOpen] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState<string | null>(null);

  const isDirty = useMemo(() => {
    return savedRoster.some((s) => !s.onHold && (draft[s.studentId] ?? null) !== s.status);
  }, [savedRoster, draft]);

  const counts = useMemo(() => {
    let present = 0;
    let absent = 0;
    let excused = 0;
    let unmarked = 0;
    let onHold = 0;

    for (const s of savedRoster) {
      if (s.onHold) {
        onHold++;
        continue;
      }
      const st = draft[s.studentId] ?? null;
      if (st === "present") present++;
      else if (st === "absent") absent++;
      else if (st === "excused") excused++;
      else unmarked++;
    }
    return { present, absent, excused, unmarked, onHold };
  }, [savedRoster, draft]);

  if (!session) {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => router.push("/teacher/schedule")}
          className="btn-cancel btn-sm"
        >
          <ArrowLeft size={15} />
          Quay lại lịch dạy
        </button>
        <EmptyState text="Không tìm thấy buổi học để điểm danh." />
      </div>
    );
  }

  function setStatus(studentId: string, status: CrmAttendanceStatus | null) {
    setSavedFeedback(null);
    setDraft((prev) => ({
      ...prev,
      [studentId]: prev[studentId] === status ? null : status,
    }));
  }

  function handleSave() {
    const updated = saveSessionAttendance(classId, draft);
    setSavedRoster(updated);
    setConfirmSaveOpen(false);
    setSavedFeedback("Đã lưu điểm danh buổi học (dữ liệu demo, chưa gửi về CRM).");
  }

  function handleBack() {
    if (isDirty) setConfirmLeaveOpen(true);
    else router.push("/teacher/schedule");
  }

  const classSt = CLASS_STATUS[session.status];

  return (
    <>
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button type="button" onClick={handleBack} className="btn-cancel btn-sm">
            <ArrowLeft size={15} />
            Lịch dạy
          </button>
          <div className="flex items-center gap-2">
            {isDirty ? (
              <TonePill tone="warning">Có thay đổi chưa lưu</TonePill>
            ) : (
              <TonePill tone="success">Đã đồng bộ</TonePill>
            )}
          </div>
        </div>

        <PageHeader
          title={`Điểm danh · ${session.className}`}
          subtitle={`${weekdayShort(session.date)} · ${formatDateVi(session.date)} · ${session.time} · ${session.room}`}
        />
      </div>

      {savedFeedback && (
        <div className="flex items-center gap-2 rounded-xl border border-[#a7f3d0] bg-[#ecfdf5] px-4 py-3 text-sm font-medium text-[#047857]">
          <CheckCircle2 size={16} />
          <span>{savedFeedback}</span>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Có mặt" value={String(counts.present)} />
        <StatCard label="Vắng" value={String(counts.absent)} />
        <StatCard label="Có phép" value={String(counts.excused)} />
        <StatCard
          label="Chưa điểm danh"
          value={String(counts.unmarked)}
          hint={counts.onHold > 0 ? `${counts.onHold} HV đang bảo lưu` : undefined}
        />
      </div>

      <div className="card-muted flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs text-[var(--muted)]">
        <span>
          Quy tắc CRM: <strong>Có mặt</strong>, <strong>Vắng</strong>, <strong>Có phép</strong> đều
          trừ 1 buổi trên gói hợp lệ (lớp hủy không trừ buổi). Học viên đang bảo lưu bị khóa điểm
          danh.
        </span>
        <TonePill tone={classSt.tone}>{classSt.label}</TonePill>
      </div>

      {savedRoster.length === 0 ? (
        <EmptyState text="Chưa có học viên nào trong danh sách điểm danh của buổi này." />
      ) : (
        <div className="card divide-y divide-[var(--line)]">
          {savedRoster.map((st) => {
            const current = draft[st.studentId] ?? null;
            return (
              <div
                key={st.studentId}
                className="flex flex-wrap items-center justify-between gap-3 p-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{st.name}</span>
                    {st.onHold && (
                      <TonePill tone="violet">
                        <Lock size={11} />
                        Đang bảo lưu
                      </TonePill>
                    )}
                  </div>
                  <div className="text-xs text-[var(--muted)]">
                    {st.code} · Còn {st.remainingSessions} buổi
                  </div>
                </div>

                {st.onHold ? (
                  <span className="text-xs text-[var(--muted)]">Không thể điểm danh</span>
                ) : (
                  <div className="flex flex-wrap items-center gap-1.5">
                    {STATUS_OPTIONS.map((opt) => {
                      const active = current === opt;
                      const meta = ATTENDANCE_STATUS[opt];
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setStatus(st.studentId, opt)}
                          className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                            active
                              ? opt === "present"
                                ? "border-[#059669] bg-[#059669] text-white"
                                : opt === "absent"
                                  ? "border-[#dc2626] bg-[#dc2626] text-white"
                                  : "border-[#d97706] bg-[#d97706] text-white"
                              : "border-[var(--line)] bg-white text-[var(--ink-soft)] hover:bg-[var(--surface)]"
                          }`}
                        >
                          {meta.label}
                        </button>
                      );
                    })}
                    {current && (
                      <button
                        type="button"
                        onClick={() => setStatus(st.studentId, null)}
                        aria-label="Xóa điểm danh"
                        title="Xóa điểm danh"
                        className="btn-icon h-8 w-8"
                      >
                        <RotateCcw size={13} />
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-end gap-2">
        <button type="button" onClick={handleBack} className="btn-cancel">
          Đóng
        </button>
        <button
          type="button"
          disabled={!isDirty}
          onClick={() => setConfirmSaveOpen(true)}
          className="btn-save disabled:cursor-not-allowed disabled:opacity-50"
        >
          Lưu điểm danh
        </button>
      </div>

      <ConfirmDialog
        open={confirmSaveOpen}
        title="Xác nhận lưu điểm danh?"
        description={`Có mặt: ${counts.present} · Vắng: ${counts.absent} · Có phép: ${counts.excused} · Chưa điểm danh: ${counts.unmarked}.`}
        confirmLabel="Lưu điểm danh"
        tone="save"
        onConfirm={handleSave}
        onCancel={() => setConfirmSaveOpen(false)}
      />

      <ConfirmDialog
        open={confirmLeaveOpen}
        title="Rời màn hình khi chưa lưu?"
        description="Bạn đang có thay đổi điểm danh chưa được lưu. Nếu rời đi, các thay đổi này sẽ bị mất."
        confirmLabel="Rời đi"
        cancelLabel="Ở lại"
        tone="danger"
        onConfirm={() => router.push("/teacher/schedule")}
        onCancel={() => setConfirmLeaveOpen(false)}
      />
    </>
  );
}

"use client";

import { CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { Field, PageHeader, Section, TonePill } from "@/components/ui";
import { TEACHER_STATUS } from "@/lib/status";
import {
  getTeacherProfile,
  subscribePortalStore,
  updateTeacherMe,
} from "@/services/portal-repository";
import type { PortalTeacherProfile } from "@/types/crm";

export default function TeacherProfilePage() {
  const [profile, setProfile] = useState<PortalTeacherProfile>(() => getTeacherProfile());
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [error, setError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    return subscribePortalStore(() => {
      const latest = getTeacherProfile();
      setProfile(latest);
    });
  }, []);

  function startEdit() {
    setName(profile.name);
    setPhone(profile.phone);
    setError(null);
    setSavedMsg(null);
    setEditing(true);
  }

  function handleSaveClick(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!name.trim()) {
      setError("Họ và tên không được để trống.");
      return;
    }
    if (phone.trim().length < 8) {
      setError("Số điện thoại không hợp lệ.");
      return;
    }
    setConfirmOpen(true);
  }

  function confirmSave() {
    updateTeacherMe({ name, phone });
    setConfirmOpen(false);
    setEditing(false);
    setSavedMsg("Đã cập nhật thông tin cá nhân (mô phỏng PATCH /me).");
  }

  const st = TEACHER_STATUS[profile.teacherStatus];

  return (
    <>
      <PageHeader title="Hồ sơ" subtitle="Thông tin giáo viên và chuyên môn" />

      {savedMsg && (
        <div className="flex items-center gap-2 rounded-xl border border-[#a7f3d0] bg-[#ecfdf5] px-4 py-3 text-sm font-medium text-[#047857]">
          <CheckCircle2 size={16} />
          <span>{savedMsg}</span>
        </div>
      )}

      <Section
        title="Thông tin"
        action={
          !editing ? (
            <button type="button" onClick={startEdit} className="btn-outline btn-sm">
              Chỉnh sửa
            </button>
          ) : null
        }
      >
        {editing ? (
          <form onSubmit={handleSaveClick} className="card space-y-4 p-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="t-name" className="label-muted block">
                  Họ và tên
                </label>
                <input
                  id="t-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-[var(--line)] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[var(--ink)]"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="t-phone" className="label-muted block">
                  Số điện thoại
                </label>
                <input
                  id="t-phone"
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-[var(--line)] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[var(--ink)]"
                />
              </div>
            </div>

            {error && (
              <p className="text-xs font-medium text-[#b91c1c]" role="alert">
                {error}
              </p>
            )}

            <p className="text-xs text-[var(--muted)]">
              Theo CRM (`PATCH /me`), giáo viên chỉ được tự cập nhật họ tên và số điện thoại.
            </p>

            <div className="flex items-center justify-end gap-2 border-t border-[var(--line)] pt-3">
              <button
                type="button"
                className="btn-cancel btn-sm"
                onClick={() => setEditing(false)}
              >
                Hủy
              </button>
              <button type="submit" className="btn-save btn-sm">
                Lưu thay đổi
              </button>
            </div>
          </form>
        ) : (
          <div className="card grid gap-4 p-5 sm:grid-cols-2">
            <Field label="Họ và tên" value={profile.name} />
            <Field label="Mã giáo viên" value={profile.code} />
            <Field label="Số điện thoại" value={profile.phone} />
            <Field label="Email" value={profile.email} />
            <Field label="Chi nhánh" value={profile.branch} />
            <div>
              <div className="label-muted">Trạng thái</div>
              <div className="mt-1">
                <TonePill tone={st.tone}>{st.label}</TonePill>
              </div>
            </div>
          </div>
        )}
      </Section>

      <Section title="Chuyên môn">
        <div className="card space-y-4 p-5">
          <div>
            <div className="label-muted mb-2">Bộ môn</div>
            <div className="flex flex-wrap gap-2">
              {profile.styles.map((s) => (
                <span key={s} className="pill">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div>
            <div className="label-muted mb-2">Cấp độ</div>
            <div className="flex flex-wrap gap-2">
              {profile.levels.map((l) => (
                <span key={l} className="pill">
                  {l}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <ConfirmDialog
        open={confirmOpen}
        title="Lưu thay đổi hồ sơ?"
        description="Cập nhật họ tên và số điện thoại hiển thị của bạn trên hệ thống."
        confirmLabel="Lưu"
        tone="save"
        onConfirm={confirmSave}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  );
}

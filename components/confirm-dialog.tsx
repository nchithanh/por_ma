"use client";

import { X } from "lucide-react";

type Props = {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: "save" | "danger" | "primary";
  onConfirm: () => void;
  onCancel: () => void;
};

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Xác nhận",
  cancelLabel = "Hủy",
  tone = "save",
  onConfirm,
  onCancel,
}: Props) {
  if (!open) return null;

  const confirmClass =
    tone === "danger" ? "btn-danger" : tone === "primary" ? "btn-primary" : "btn-save";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onCancel}
    >
      <div
        className="card w-full max-w-md space-y-4 p-5 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-bold tracking-tight">{title}</h3>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Đóng hộp thoại"
            className="btn-icon h-8 w-8 shrink-0"
          >
            <X size={16} />
          </button>
        </div>

        <p className="text-sm leading-relaxed text-[var(--muted)]">{description}</p>

        <div className="flex items-center justify-end gap-2 border-t border-[var(--line)] pt-3">
          <button type="button" className="btn-cancel btn-sm" onClick={onCancel}>
            {cancelLabel}
          </button>
          <button type="button" className={`${confirmClass} btn-sm`} onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

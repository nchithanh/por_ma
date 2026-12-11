"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";

export default function PortalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="card max-w-md space-y-4 p-6 text-center">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#fef2f2] text-[#b91c1c]">
          <AlertTriangle size={20} />
        </div>
        <div className="space-y-1">
          <h2 className="text-lg font-bold tracking-tight">Không thể tải trang</h2>
          <p className="text-sm text-[var(--muted)]">
            {error?.message || "Đã xảy ra lỗi ngoài ý muốn. Vui lòng thử lại."}
          </p>
        </div>
        <button type="button" onClick={reset} className="btn-primary btn-sm mx-auto">
          <RotateCcw size={15} />
          Thử lại
        </button>
      </div>
    </div>
  );
}

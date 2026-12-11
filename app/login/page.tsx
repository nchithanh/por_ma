"use client";

import { AlertCircle, Eye, EyeOff, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { MaLogo } from "@/components/logo";
import type { PortalRole } from "@/types/crm";

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<PortalRole>("student");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleRoleChange(next: PortalRole) {
    setRole(next);
    setError(null);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const u = username.trim();
    const p = password.trim();

    if (!u || !p) {
      setError(
        role === "student"
          ? "Vui lòng nhập số điện thoại và mã PIN."
          : "Vui lòng nhập tên đăng nhập và mật khẩu.",
      );
      return;
    }

    if (p.length < 4) {
      setError("Mật khẩu / mã PIN phải có ít nhất 4 ký tự.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      if (p.toLowerCase() === "sai") {
        setLoading(false);
        setError("Thông tin đăng nhập không đúng (mô phỏng lỗi 401 từ CRM).");
        return;
      }
      router.push(`/${role}`);
    }, 450);
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-[var(--surface)] px-4 py-10">
      <div className="card w-full max-w-md space-y-6 p-6 sm:p-8">
        <div className="flex flex-col items-center text-center">
          <MaLogo size={56} className="mb-3" />
          <h1 className="text-2xl font-bold tracking-tight">MA Dance Portal</h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Cổng thông tin dành cho Học viên &amp; Giáo viên
          </p>
        </div>

        {/* Role selector */}
        <div
          role="tablist"
          aria-label="Chọn vai trò đăng nhập"
          className="grid grid-cols-2 gap-1 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1"
        >
          {(
            [
              { id: "student", label: "Học viên" },
              { id: "teacher", label: "Giáo viên" },
            ] as const
          ).map((tab) => {
            const active = role === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleRoleChange(tab.id)}
                className={`rounded-lg py-2 text-sm font-semibold transition ${
                  active ? "bg-[var(--ink)] text-white" : "text-[var(--ink-soft)] hover:bg-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="space-y-1.5">
            <label htmlFor="username" className="block text-sm font-semibold">
              {role === "student" ? "Số điện thoại" : "Tên đăng nhập"}
            </label>
            <input
              id="username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={role === "student" ? "0908 123 421" : "huy.tran"}
              disabled={loading}
              className="w-full rounded-xl border border-[var(--line)] bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[var(--ink)] disabled:opacity-60"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="password" className="block text-sm font-semibold">
              {role === "student" ? "Mã PIN" : "Mật khẩu"}
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPass ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={role === "student" ? "••••" : "••••••••"}
                disabled={loading}
                className="w-full rounded-xl border border-[var(--line)] bg-white py-2.5 pl-3.5 pr-10 text-sm outline-none transition focus:border-[var(--ink)] disabled:opacity-60"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                aria-label={showPass ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[var(--muted)] hover:text-[var(--ink)]"
              >
                {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-[#fecaca] bg-[#fef2f2] px-3.5 py-2.5 text-xs font-medium text-[#b91c1c]"
            >
              <AlertCircle size={15} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-70">
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Đang đăng nhập...
              </>
            ) : role === "student" ? (
              "Vào cổng Học viên"
            ) : (
              "Vào cổng Giáo viên"
            )}
          </button>
        </form>

        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--muted)]">
          <span className="font-semibold text-[var(--ink)]">Chế độ demo (chưa nối CRM):</span> nhập
          bất kỳ tài khoản &amp; mật khẩu ≥ 4 ký tự để vào thử.
          {role === "student" && (
            <span> (Lưu ý: CRM hiện chưa có tài khoản đăng nhập riêng cho Học viên.)</span>
          )}
        </div>
      </div>
    </div>
  );
}

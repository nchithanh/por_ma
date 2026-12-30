"use client";

import { Bell, Gift } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MaLogo } from "./logo";
import { MembershipPills } from "./membership-card";
import { PromotionWelcomePopup } from "./promotion-welcome-popup";
import {
  getUnreadNotificationCount,
  subscribePortalStore,
} from "@/services/portal-repository";
import type { PortalMembership } from "@/types/crm";

export type NavItem = { href: string; label: string; giftBadge?: boolean };

const NAV: Record<"student" | "teacher", NavItem[]> = {
  student: [
    { href: "/student", label: "Tổng quan" },
    { href: "/student/learning", label: "Gói & Lớp" },
    { href: "/student/promotions", label: "Ưu đãi", giftBadge: true },
    { href: "/student/schedule", label: "Lịch học" },
    { href: "/student/history", label: "Lịch sử" },
    { href: "/student/profile", label: "Hồ sơ" },
  ],
  teacher: [
    { href: "/teacher", label: "Tổng quan" },
    { href: "/teacher/schedule", label: "Lịch dạy" },
    { href: "/teacher/classes", label: "Lớp dạy" },
    { href: "/teacher/promotions", label: "Ưu đãi", giftBadge: true },
    { href: "/teacher/profile", label: "Hồ sơ" },
  ],
};

export function PortalShell({
  role,
  userName,
  membership,
  children,
}: {
  role: "student" | "teacher";
  userName: string;
  membership?: PortalMembership;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const items = NAV[role];
  const roleLabel = role === "student" ? "Học viên" : "Giáo viên";
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    if (role !== "teacher") return;
    const sync = () => setUnread(getUnreadNotificationCount());
    sync();
    return subscribePortalStore(sync);
  }, [role]);

  function isActive(href: string) {
    if (href === "/student" || href === "/teacher") return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <div className="min-h-dvh bg-[var(--bg)]">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 md:px-8">
          <Link href={`/${role}`} className="flex items-center gap-3">
            <MaLogo size={34} />
            <div className="leading-tight">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold tracking-tight">MA Dance</span>
                <span className="hidden rounded-full border border-[var(--line)] bg-[var(--surface)] px-2 py-0.5 text-[10px] font-semibold text-[var(--muted)] sm:inline-block">
                  Dữ liệu demo
                </span>
              </div>
              <div className="text-xs text-[var(--muted)]">Cổng {roleLabel.toLowerCase()}</div>
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            {role === "teacher" && (
              <Link
                href="/teacher/notifications"
                aria-label="Thông báo"
                className="btn-icon relative"
              >
                <Bell size={17} />
                {unread > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#dc2626] px-1 text-[10px] font-bold text-white">
                    {unread}
                  </span>
                )}
              </Link>
            )}
            {role === "student" && membership ? (
              <div className="sm:hidden">
                <MembershipPills membership={membership} />
              </div>
            ) : null}
            <div className="hidden text-right leading-tight sm:block">
              <div className="text-sm font-semibold">{userName}</div>
              {role === "student" && membership ? (
                <div className="mt-1 flex justify-end">
                  <MembershipPills membership={membership} />
                </div>
              ) : (
                <div className="text-xs text-[var(--muted)]">{roleLabel}</div>
              )}
            </div>
            <Link href="/login" className="btn-outline px-3 py-2 text-xs">
              Đăng xuất
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-6xl gap-8 px-4 pb-28 pt-6 md:px-8 md:pb-12">
        {/* Desktop sidebar */}
        <aside className="hidden w-52 shrink-0 md:block">
          <nav className="sticky top-24 space-y-1">
            {items.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative block rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                    active
                      ? "bg-[var(--ink)] text-white"
                      : "text-[var(--ink-soft)] hover:bg-[var(--surface)]"
                  }`}
                >
                  {item.label}
                  {item.giftBadge ? (
                    <span
                      className={`absolute -right-0.5 -top-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full shadow-sm ${
                        active ? "bg-[#38bdf8] text-white" : "bg-[#e0f2fe] text-[#0284c7]"
                      }`}
                      aria-hidden
                    >
                      <Gift size={11} strokeWidth={2.4} />
                    </span>
                  ) : null}
                </Link>
              );
            })}
            {role === "teacher" && (
              <Link
                href="/teacher/notifications"
                className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                  isActive("/teacher/notifications")
                    ? "bg-[var(--ink)] text-white"
                    : "text-[var(--ink-soft)] hover:bg-[var(--surface)]"
                }`}
              >
                <span>Thông báo</span>
                {unread > 0 && (
                  <span className="rounded-full bg-[#dc2626] px-1.5 py-0.5 text-[11px] font-bold text-white">
                    {unread}
                  </span>
                )}
              </Link>
            )}
          </nav>
        </aside>

        {/* Main */}
        <main className="min-w-0 flex-1 space-y-8">{children}</main>
      </div>

      {/* Mobile bottom tabs */}
      <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur md:hidden">
        <div
          className={`grid gap-1 px-2 py-2 ${
            items.length >= 6 ? "grid-cols-3" : items.length === 5 ? "grid-cols-5" : "grid-cols-4"
          }`}
        >
          {items.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-xl py-2 text-center text-[11px] font-semibold transition ${
                  active ? "bg-[var(--ink)] text-white" : "text-[var(--muted)]"
                }`}
              >
                {item.label}
                {item.giftBadge ? (
                  <span
                    className={`absolute right-1 top-0.5 inline-flex h-3.5 w-3.5 items-center justify-center rounded-full ${
                      active ? "bg-[#38bdf8] text-white" : "bg-[#e0f2fe] text-[#0284c7]"
                    }`}
                    aria-hidden
                  >
                    <Gift size={9} strokeWidth={2.6} />
                  </span>
                ) : null}
              </Link>
            );
          })}

        </div>
      </nav>

      <PromotionWelcomePopup role={role} />
    </div>
  );
}

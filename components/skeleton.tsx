// Skeleton screen: hiển thị khi route đang tải (loading.tsx). Màu xám trung tính, không dùng màu chrome.
import type { ReactNode } from "react";

function Bar({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`animate-pulse rounded-lg bg-[var(--line)] ${className}`} />;
}

export function SkeletonPageHeader() {
  return (
    <div className="space-y-2">
      <Bar className="h-8 w-56" />
      <Bar className="h-4 w-80 max-w-full" />
    </div>
  );
}

export function SkeletonStats({ count = 3 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card space-y-3 p-5">
          <Bar className="h-3 w-24" />
          <Bar className="h-8 w-16" />
          <Bar className="h-3 w-32" />
        </div>
      ))}
    </div>
  );
}

export function SkeletonCards({ count = 4 }: { count?: number }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card flex items-center gap-4 p-4">
          <Bar className="h-14 w-14 shrink-0 rounded-2xl" />
          <div className="flex-1 space-y-2">
            <Bar className="h-4 w-3/4" />
            <Bar className="h-3 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function SkeletonList({ rows = 4 }: { rows?: number }) {
  return (
    <div className="card divide-y divide-[var(--line)]">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center justify-between gap-4 p-4">
          <div className="flex-1 space-y-2">
            <Bar className="h-4 w-56 max-w-full" />
            <Bar className="h-3 w-36" />
          </div>
          <Bar className="h-6 w-20 rounded-full" />
        </div>
      ))}
    </div>
  );
}

export function SkeletonCalendar() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Bar className="h-9 w-9" />
          <Bar className="h-9 w-20" />
          <Bar className="h-9 w-9" />
          <Bar className="ml-2 h-6 w-40" />
        </div>
        <Bar className="h-9 w-48" />
      </div>
      <div className="flex flex-wrap gap-2">
        <Bar className="h-10 w-56" />
        <Bar className="h-10 w-40" />
        <Bar className="h-10 w-40" />
        <Bar className="h-10 w-40" />
      </div>
      <div className="grid grid-cols-7 gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)]">
        {Array.from({ length: 35 }).map((_, i) => (
          <div key={i} className="min-h-[96px] bg-white p-2">
            <Bar className="ml-auto h-6 w-6 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Khớp `MembershipCard`: tiêu đề + pill, 2 ô point / hạng kế, thanh tiến độ. */
export function SkeletonMembership() {
  return (
    <div className="card space-y-4 p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-2">
          <Bar className="h-3 w-20" />
          <Bar className="h-6 w-32" />
          <Bar className="h-3 w-44" />
        </div>
        <div className="flex gap-1.5">
          <Bar className="h-6 w-20 rounded-full" />
          <Bar className="h-6 w-20 rounded-full" />
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="card-muted space-y-3 p-4">
          <Bar className="h-3 w-24" />
          <Bar className="h-8 w-16" />
        </div>
        <div className="card-muted space-y-3 p-4">
          <Bar className="h-3 w-24" />
          <Bar className="h-4 w-44 max-w-full" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="flex justify-between">
          <Bar className="h-3 w-24" />
          <Bar className="h-3 w-8" />
        </div>
        <Bar className="h-2 w-full" />
      </div>
    </div>
  );
}

/** Card lưới nhãn + giá trị (trang Hồ sơ). */
export function SkeletonFields({ count = 6 }: { count?: number }) {
  return (
    <div className="card grid gap-4 p-5 sm:grid-cols-2">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="space-y-2">
          <Bar className="h-3 w-20" />
          <Bar className="h-4 w-40 max-w-full" />
        </div>
      ))}
    </div>
  );
}

export function SkeletonSection({ children }: { children: ReactNode }) {
  return (
    <div className="space-y-3">
      <Bar className="h-5 w-40" />
      {children}
    </div>
  );
}

/** Khớp `DealCard`: banner, tiêu đề, 2 ô giá, ô quà. */
export function SkeletonDeal() {
  return (
    <div className="card overflow-hidden">
      <div
        aria-hidden="true"
        className="aspect-[16/9] w-full animate-pulse bg-[var(--line)] sm:aspect-[2.2/1]"
      />
      <div className="space-y-5 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1 space-y-2">
            <Bar className="h-3 w-28" />
            <Bar className="h-7 w-48 max-w-full" />
            <Bar className="h-4 w-80 max-w-full" />
          </div>
          <Bar className="h-6 w-20 shrink-0 rounded-full" />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Bar className="h-32 w-full rounded-2xl" />
          <Bar className="h-32 w-full rounded-2xl" />
        </div>
        <Bar className="h-20 w-full rounded-2xl" />
      </div>
    </div>
  );
}

/** Tổng quan học viên — đúng thứ tự `/student`: thành viên, gói học, 2 ô số, buổi sắp tới. */
export function SkeletonStudentOverview() {
  return (
    <div role="status" aria-label="Đang tải tổng quan" className="space-y-8">
      <SkeletonPageHeader />
      <SkeletonMembership />
      <div className="card space-y-4 p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-2">
            <Bar className="h-3 w-28" />
            <Bar className="h-6 w-56 max-w-full" />
            <Bar className="h-3 w-48 max-w-full" />
          </div>
          <Bar className="h-6 w-24 rounded-full" />
        </div>
        <Bar className="h-2 w-full" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="card space-y-3 p-5">
            <Bar className="h-3 w-28" />
            <Bar className="h-8 w-12" />
            <Bar className="h-3 w-40 max-w-full" />
          </div>
        ))}
      </div>
      <SkeletonSection>
        <div className="grid gap-3 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="card space-y-3 p-4">
              <div className="flex items-start justify-between gap-2">
                <Bar className="h-4 w-40 max-w-full" />
                <Bar className="h-6 w-16 rounded-full" />
              </div>
              <Bar className="h-3 w-44 max-w-full" />
              <Bar className="h-3 w-32" />
            </div>
          ))}
        </div>
      </SkeletonSection>
    </div>
  );
}

export function SkeletonOverview() {
  return (
    <div role="status" aria-label="Đang tải" className="space-y-8">
      <SkeletonPageHeader />
      <div className="card-muted space-y-4 p-6">
        <Bar className="h-3 w-40" />
        <Bar className="h-6 w-72 max-w-full" />
        <Bar className="h-2 w-full" />
      </div>
      <SkeletonStats />
      <div className="space-y-3">
        <Bar className="h-5 w-40" />
        <SkeletonCards />
      </div>
    </div>
  );
}

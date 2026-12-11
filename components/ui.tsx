import type { ReactNode } from "react";
import type { Tone } from "@/lib/status";

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">{title}</h1>
        {subtitle ? <p className="mt-1 text-sm text-[var(--muted)]">{subtitle}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function Section({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function StatCard({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="card p-5">
      <p className="label-muted">{label}</p>
      <p className="mt-2 text-3xl font-bold tracking-tight">{value}</p>
      {hint ? <p className="mt-1 text-xs text-[var(--muted)]">{hint}</p> : null}
    </div>
  );
}

export function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <p className="label-muted">{label}</p>
      <p className="text-sm font-medium">{value}</p>
    </div>
  );
}

export function TonePill({ tone, children, className = "" }: { tone: Tone; children: ReactNode; className?: string }) {
  return <span className={`tone-pill tone-${tone} ${className}`}>{children}</span>;
}

export function EmptyState({ text }: { text: string }) {
  return <div className="card-muted p-6 text-center text-sm text-[var(--muted)]">{text}</div>;
}

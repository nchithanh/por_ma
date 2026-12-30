import { TonePill } from "@/components/ui";
import { formatPoints, MEMBERSHIP_TIER } from "@/lib/status";
import type { PortalMembership } from "@/types/crm";

export function MembershipPills({ membership }: { membership: PortalMembership }) {
  const tier = MEMBERSHIP_TIER[membership.tier];
  return (
    <span className="inline-flex items-center gap-1.5">
      <TonePill tone={tier.tone}>{tier.label}</TonePill>
      <span className="pill-solid">{formatPoints(membership.points)}</span>
    </span>
  );
}

export function MembershipCard({ membership }: { membership: PortalMembership }) {
  const tier = MEMBERSHIP_TIER[membership.tier];
  const next = tier.next ? MEMBERSHIP_TIER[tier.next] : null;
  const target = membership.nextTierAt;
  const pct =
    next && target > 0 ? Math.min(100, Math.round((membership.points / target) * 100)) : 100;
  const remain = next && target > 0 ? Math.max(0, target - membership.points) : 0;

  return (
    <div className="card space-y-4 p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="label-muted">Thành viên</div>
          <div className="text-lg font-bold tracking-tight">{tier.label}</div>
          <div className="text-xs text-[var(--muted)]">Hạng tính theo point · số demo</div>
        </div>
        <MembershipPills membership={membership} />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="card-muted p-4">
          <p className="label-muted">Point hiện có</p>
          <p className="mt-2 text-3xl font-bold tracking-tight">{membership.points}</p>
        </div>
        <div className="card-muted p-4">
          <p className="label-muted">{next ? `Hạng kế · ${next.label}` : "Hạng hiện tại"}</p>
          <p className="mt-2 text-sm font-medium">
            {next
              ? `Còn ${remain} point để lên ${next.label}`
              : "Bạn đang ở hạng cao nhất"}
          </p>
        </div>
      </div>

      {next ? (
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-[var(--muted)]">
            <span>
              {membership.points} / {target} point
            </span>
            <span>{pct}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-[var(--surface)]">
            <div className="h-full rounded-full bg-[var(--ink)]" style={{ width: `${pct}%` }} />
          </div>
        </div>
      ) : null}
    </div>
  );
}

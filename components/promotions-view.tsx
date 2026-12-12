/* eslint-disable @next/next/no-img-element */
import { Gift, Snowflake, Sparkles } from "lucide-react";
import { PageHeader, Section, TonePill } from "@/components/ui";
import { PORTAL_PROMOTIONS, type PortalPromotion } from "@/mocks/promotions";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function statusTone(status: string): "success" | "info" | "neutral" {
  if (status.includes("mở") || status.includes("Đang")) return "success";
  if (status.includes("Sắp")) return "info";
  return "neutral";
}

function DealCard({ promo }: { promo: PortalPromotion }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-[0_8px_30px_rgba(15,60,120,0.06)]">
      {promo.bannerSrc ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#d7ebf8] sm:aspect-[2.2/1]">
          <img
            src={`${BASE_PATH}${promo.bannerSrc}`}
            alt={promo.title}
            className="h-full w-full object-cover object-center"
          />
        </div>
      ) : (
        <div className="flex h-36 items-center justify-center bg-gradient-to-br from-[#e8f4fc] via-[#f5fbff] to-[#d9ecf8]">
          <Snowflake className="text-[#5b9fd4]" size={36} strokeWidth={1.5} />
        </div>
      )}

      <div className="space-y-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5b9fd4]">
              {promo.eyebrow}
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-[#1a4f7a] sm:text-[1.75rem]">
              {promo.title}
            </h2>
            <p className="text-sm text-[var(--muted)]">{promo.summary}</p>
            <p className="text-xs text-[var(--muted)]">{promo.periodLabel}</p>
          </div>
          <TonePill tone={statusTone(promo.statusLabel)}>{promo.statusLabel}</TonePill>
        </div>

        {promo.offers && promo.offers.length > 0 ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {promo.offers.map((offer) => (
              <div
                key={offer.level}
                className="rounded-2xl border border-[#cfe6f5] bg-gradient-to-b from-[#f7fbfe] to-white px-4 py-4"
              >
                <p className="text-[11px] font-bold uppercase tracking-wide text-[#3d7eb0]">
                  {offer.level}
                </p>
                <p className="mt-2 text-xs text-[var(--muted)]">
                  Chỉ từ{" "}
                  <span className="line-through decoration-[#94a3b8]">{offer.listPriceLabel}</span>
                </p>
                <p className="mt-1 flex flex-wrap items-baseline gap-1">
                  <span className="text-2xl font-extrabold tracking-tight text-[#1a4f7a]">
                    {offer.salePriceLabel}
                  </span>
                  <span className="text-xs font-semibold text-[#5b9fd4]">{offer.unitLabel}</span>
                </p>
                <p className="mt-2 text-[11px] leading-snug text-[var(--muted)]">{offer.note}</p>
              </div>
            ))}
          </div>
        ) : null}

        {promo.giftLabel && promo.giftValueLabel ? (
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-dashed border-[#b7d7ec] bg-[#f3f9fd] px-4 py-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#3d7eb0] shadow-sm">
              <Gift size={20} />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#5b9fd4]">
                {promo.giftLabel}
              </p>
              <p className="text-xl font-extrabold tracking-tight text-[#1a4f7a]">
                {promo.giftValueLabel}
              </p>
            </div>
          </div>
        ) : null}

        <p className="flex items-start gap-2 text-xs text-[var(--muted)]">
          <Sparkles size={14} className="mt-0.5 shrink-0 text-[#5b9fd4]" />
          <span>{promo.ctaHint}</span>
        </p>
      </div>
    </article>
  );
}

function EventCard({ promo }: { promo: PortalPromotion }) {
  return (
    <article className="card space-y-3 p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
            {promo.eyebrow}
          </p>
          <h2 className="text-lg font-bold tracking-tight">{promo.title}</h2>
          <p className="text-sm text-[var(--muted)]">{promo.summary}</p>
          <p className="text-xs text-[var(--muted)]">{promo.periodLabel}</p>
        </div>
        <TonePill tone={statusTone(promo.statusLabel)}>{promo.statusLabel}</TonePill>
      </div>
      <p className="text-xs text-[var(--muted)]">{promo.ctaHint}</p>
    </article>
  );
}

export function PromotionsView({ roleLabel }: { roleLabel: string }) {
  const deals = PORTAL_PROMOTIONS.filter((p) => p.kind === "deal");
  const events = PORTAL_PROMOTIONS.filter((p) => p.kind === "event");

  return (
    <>
      <PageHeader
        title="Ưu đãi & Sự kiện"
        subtitle={`Dành cho ${roleLabel} · dữ liệu demo hardcode (chưa nối CRM)`}
      />

      <Section title="Ưu đãi đang mở">
        <div className="space-y-5">
          {deals.map((promo) => (
            <DealCard key={promo.id} promo={promo} />
          ))}
        </div>
      </Section>

      <Section title="Sự kiện">
        <div className="space-y-3">
          {events.map((promo) => (
            <EventCard key={promo.id} promo={promo} />
          ))}
        </div>
      </Section>
    </>
  );
}

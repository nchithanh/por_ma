"use client";

/* eslint-disable @next/next/no-img-element */
import { Gift, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getFeaturedPromotion } from "@/mocks/promotions";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function PromotionWelcomePopup({ role }: { role: "student" | "teacher" }) {
  const router = useRouter();
  const promo = getFeaturedPromotion();
  const [open, setOpen] = useState(false);

  // Mỗi lần vào cổng (sau login / refresh shell) đều hiện popup.
  useEffect(() => {
    if (!promo) return;
    const t = window.setTimeout(() => setOpen(true), 280);
    return () => window.clearTimeout(t);
  }, [promo]);

  function dismiss() {
    setOpen(false);
  }

  function viewPromo() {
    dismiss();
    router.push(`/${role}/promotions`);
  }

  if (!open || !promo) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/45 p-3 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={promo.title}
      onClick={dismiss}
    >
      <div
        className="max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#cfe6f5] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {promo.bannerSrc ? (
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#d7ebf8]">
            <img
              src={`${BASE_PATH}${promo.bannerSrc}`}
              alt={promo.title}
              className="h-full w-full object-cover object-center"
            />
            <button
              type="button"
              onClick={dismiss}
              aria-label="Đóng"
              className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur hover:bg-black/60"
            >
              <X size={16} />
            </button>
          </div>
        ) : null}

        <div className="space-y-4 p-5">
          <div className="space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5b9fd4]">
              {promo.eyebrow}
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-[#1a4f7a]">{promo.title}</h2>
            <p className="text-sm text-[var(--muted)]">{promo.summary}</p>
          </div>

          {promo.offers && promo.offers.length > 0 ? (
            <div className="grid gap-2 sm:grid-cols-2">
              {promo.offers.map((offer) => (
                <div
                  key={offer.level}
                  className="rounded-xl border border-[#cfe6f5] bg-[#f7fbfe] px-3 py-3"
                >
                  <p className="text-[10px] font-bold uppercase tracking-wide text-[#3d7eb0]">
                    {offer.level}
                  </p>
                  <p className="mt-1 text-[11px] text-[var(--muted)]">
                    <span className="line-through">{offer.listPriceLabel}</span>
                  </p>
                  <p className="mt-0.5 flex items-baseline gap-1">
                    <span className="text-xl font-extrabold text-[#1a4f7a]">
                      {offer.salePriceLabel}
                    </span>
                    <span className="text-[10px] font-semibold text-[#5b9fd4]">{offer.unitLabel}</span>
                  </p>
                </div>
              ))}
            </div>
          ) : null}

          {promo.giftLabel && promo.giftValueLabel ? (
            <div className="flex items-center gap-3 rounded-xl border border-dashed border-[#b7d7ec] bg-[#f3f9fd] px-3 py-3">
              <Gift size={18} className="shrink-0 text-[#3d7eb0]" />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wide text-[#5b9fd4]">
                  {promo.giftLabel}
                </p>
                <p className="text-lg font-extrabold text-[#1a4f7a]">{promo.giftValueLabel}</p>
              </div>
            </div>
          ) : null}

          <div className="flex flex-col-reverse gap-2 border-t border-[var(--line)] pt-4 sm:flex-row sm:justify-end">
            <button type="button" className="btn-cancel" onClick={dismiss}>
              Để sau
            </button>
            <button type="button" className="btn-primary" onClick={viewPromo}>
              Xem ưu đãi
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

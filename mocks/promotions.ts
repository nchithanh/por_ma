/** Hardcode ưu đãi / sự kiện — giai bằng API CRM khi nối. */

export type PortalPromoOffer = {
  level: string;
  listPriceLabel: string;
  salePriceLabel: string;
  unitLabel: string;
  note: string;
};

export type PortalPromotion = {
  id: string;
  kind: "deal" | "event";
  title: string;
  eyebrow: string;
  summary: string;
  periodLabel: string;
  statusLabel: string;
  /** Ảnh banner khách gửi (optional). */
  bannerSrc?: string;
  offers?: PortalPromoOffer[];
  giftLabel?: string;
  giftValueLabel?: string;
  ctaHint: string;
};

/** Deal nổi bật — dùng popup chào sau login. */
export function getFeaturedPromotion(): PortalPromotion | null {
  return PORTAL_PROMOTIONS.find((p) => p.id === "winter-deal-2026") ?? PORTAL_PROMOTIONS[0] ?? null;
}

export const PORTAL_PROMOTIONS: PortalPromotion[] = [
  {
    id: "winter-deal-2026",
    kind: "deal",
    title: "Winter Deal",
    eyebrow: "Ưu đãi mùa đông",
    summary: "Giảm học phí Begin & Advance, kèm gói quà tặng trị giá lên đến 2.000.000đ.",
    periodLabel: "Đang diễn ra · mùa đông 2026",
    statusLabel: "Đang mở",
    bannerSrc: "/promotions/winter-deal.jpg",
    offers: [
      {
        level: "Lớp Begin",
        listPriceLabel: "1.000.000đ",
        salePriceLabel: "600.000đ",
        unitLabel: "/tháng",
        note: "*Áp dụng cho gói từ 3 tháng",
      },
      {
        level: "Lớp Advance",
        listPriceLabel: "1.000.000đ",
        salePriceLabel: "720.000đ",
        unitLabel: "/tháng",
        note: "*Áp dụng cho gói từ 3 tháng",
      },
    ],
    giftLabel: "Kèm gói quà tặng trị giá lên đến",
    giftValueLabel: "2.000.000đ",
    ctaHint: "Liên hệ lễ tân / tư vấn viên để đăng ký gói.",
  },
  {
    id: "open-day-jan-2027",
    kind: "event",
    title: "Open Day · trải nghiệm lớp mẫu",
    eyebrow: "Sự kiện sắp tới",
    summary: "Buổi trải nghiệm Hip-hop Begin miễn phí cho học viên mới và phụ huynh.",
    periodLabel: "Dự kiến · 10/01/2027 · 10:00 – 12:00",
    statusLabel: "Sắp diễn ra",
    ctaHint: "Đăng ký chỗ qua lễ tân (hardcode — chưa nối form).",
  },
];

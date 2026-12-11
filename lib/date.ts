// Helper ngày thuần (UTC, không phụ thuộc múi giờ máy). Tuần bắt đầu từ Thứ Hai.

export const DAY_MS = 86_400_000;
export const WEEKDAY_SHORT = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"] as const;

export function toUtc(iso: string): number {
  const [y, m, d] = iso.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

export function fromUtc(t: number): string {
  return new Date(t).toISOString().slice(0, 10);
}

export function addDays(iso: string, n: number): string {
  return fromUtc(toUtc(iso) + n * DAY_MS);
}

/** 0 = Chủ nhật … 6 = Thứ Bảy */
export function weekdayIndex(iso: string): number {
  return new Date(toUtc(iso)).getUTCDay();
}

export function weekdayShort(iso: string): string {
  return WEEKDAY_SHORT[weekdayIndex(iso)];
}

export function formatDateVi(iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

/** 42 ô (6 tuần × 7 ngày) của lưới tháng, bắt đầu từ Thứ Hai. */
export function monthGrid(year: number, monthIndex: number): string[] {
  const first = Date.UTC(year, monthIndex, 1);
  const offset = (new Date(first).getUTCDay() + 6) % 7;
  const start = first - offset * DAY_MS;
  return Array.from({ length: 42 }, (_, i) => fromUtc(start + i * DAY_MS));
}

export function weekRange(iso: string): { start: string; end: string } {
  const offset = (weekdayIndex(iso) + 6) % 7;
  const start = addDays(iso, -offset);
  return { start, end: addDays(start, 6) };
}

export function isInWeek(iso: string, anchor: string): boolean {
  const { start, end } = weekRange(anchor);
  return iso >= start && iso <= end;
}

export function monthLabel(year: number, monthIndex: number): string {
  return `Tháng ${monthIndex + 1} · ${year}`;
}

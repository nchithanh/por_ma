"use client";

import {
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  List,
  PanelLeft,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { EmptyState, TonePill } from "./ui";
import { TODAY } from "@/mocks/portal-data";
import { CLASS_STATUS } from "@/lib/status";
import { formatDateVi, monthGrid, monthLabel, weekdayShort } from "@/lib/date";
import type { CrmClassStatus, EventTone, PortalClassSession } from "@/types/crm";

type Props = {
  sessions: PortalClassSession[];
  role: "student" | "teacher";
};

type View = "month" | "list";

const WEEK_HEAD = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
const ALL_STATUSES: CrmClassStatus[] = ["upcoming", "ongoing", "completed", "cancelled"];

const STATUS_DOT: Record<CrmClassStatus, string> = {
  upcoming: "bg-[#2563eb]",
  ongoing: "bg-[#7c3aed]",
  completed: "bg-[#059669]",
  cancelled: "bg-[#737373]",
};

function uniq(values: string[]): string[] {
  return [...new Set(values)].sort();
}

function toggleSet<T>(set: Set<T>, item: T): Set<T> {
  const next = new Set(set);
  if (next.has(item)) next.delete(item);
  else next.add(item);
  return next;
}

export function MonthCalendar({ sessions, role }: Props) {
  const [cursor, setCursor] = useState(() => {
    const [y, m] = TODAY.split("-").map(Number);
    return { y, m: m - 1 };
  });
  const [miniCursor, setMiniCursor] = useState(() => {
    const [y, m] = TODAY.split("-").map(Number);
    return { y, m: m - 1 };
  });
  const [focusDate, setFocusDate] = useState<string>(TODAY);
  const [view, setView] = useState<View>("month");
  const [query, setQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [openClasses, setOpenClasses] = useState(true);
  const [openRooms, setOpenRooms] = useState(true);
  const [openStatuses, setOpenStatuses] = useState(true);

  const classOptions = useMemo(() => {
    const map = new Map<string, EventTone>();
    for (const s of sessions) {
      if (!map.has(s.className)) map.set(s.className, s.eventTone);
    }
    return [...map.entries()]
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([name, tone]) => ({ name, tone }));
  }, [sessions]);

  const roomOptions = useMemo(() => uniq(sessions.map((s) => s.room)), [sessions]);

  const [selectedClasses, setSelectedClasses] = useState<Set<string>>(
    () => new Set(sessions.map((s) => s.className)),
  );
  const [selectedRooms, setSelectedRooms] = useState<Set<string>>(
    () => new Set(sessions.map((s) => s.room)),
  );
  const [selectedStatuses, setSelectedStatuses] = useState<Set<CrmClassStatus>>(
    () => new Set(ALL_STATUSES),
  );

  const sessionDates = useMemo(() => new Set(sessions.map((s) => s.date)), [sessions]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sessions.filter(
      (s) =>
        selectedClasses.has(s.className) &&
        selectedRooms.has(s.room) &&
        selectedStatuses.has(s.status) &&
        (!q || `${s.className} ${s.teacher} ${s.room}`.toLowerCase().includes(q)),
    );
  }, [sessions, query, selectedClasses, selectedRooms, selectedStatuses]);

  const byDate = useMemo(() => {
    const map = new Map<string, PortalClassSession[]>();
    for (const s of filtered) {
      const list = map.get(s.date) ?? [];
      list.push(s);
      map.set(s.date, list);
    }
    return map;
  }, [filtered]);

  const monthPrefix = `${cursor.y}-${String(cursor.m + 1).padStart(2, "0")}`;
  const grid = monthGrid(cursor.y, cursor.m);
  const miniGrid = monthGrid(miniCursor.y, miniCursor.m);
  const selected = sessions.find((s) => s.id === selectedId) ?? null;

  const activeFilterCount =
    (query.trim() ? 1 : 0) +
    (selectedClasses.size < classOptions.length ? 1 : 0) +
    (selectedRooms.size < roomOptions.length ? 1 : 0) +
    (selectedStatuses.size < ALL_STATUSES.length ? 1 : 0);

  function shift(delta: number) {
    const t = new Date(Date.UTC(cursor.y, cursor.m + delta, 1));
    const next = { y: t.getUTCFullYear(), m: t.getUTCMonth() };
    setCursor(next);
    setMiniCursor(next);
  }

  function shiftMini(delta: number) {
    const t = new Date(Date.UTC(miniCursor.y, miniCursor.m + delta, 1));
    setMiniCursor({ y: t.getUTCFullYear(), m: t.getUTCMonth() });
  }

  function goToday() {
    const [y, m] = TODAY.split("-").map(Number);
    setCursor({ y, m: m - 1 });
    setMiniCursor({ y, m: m - 1 });
    setFocusDate(TODAY);
  }

  function pickMiniDate(iso: string) {
    const [y, m] = iso.split("-").map(Number);
    setCursor({ y, m: m - 1 });
    setMiniCursor({ y, m: m - 1 });
    setFocusDate(iso);
    setMobileDrawerOpen(false);
  }

  function clearFilters() {
    setQuery("");
    setSelectedClasses(new Set(classOptions.map((c) => c.name)));
    setSelectedRooms(new Set(roomOptions));
    setSelectedStatuses(new Set(ALL_STATUSES));
  }

  const listDates = [...byDate.keys()].filter((d) => d.startsWith(monthPrefix)).sort();

  const filterSidebarContent = (
    <div className="space-y-5">
      {/* Mini Calendar */}
      <div className="card p-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-bold tracking-tight">
            {monthLabel(miniCursor.y, miniCursor.m)}
          </span>
          <div className="flex items-center gap-0.5">
            <button
              type="button"
              onClick={() => shiftMini(-1)}
              aria-label="Tháng trước (lịch nhỏ)"
              className="flex h-6 w-6 items-center justify-center rounded-md text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              type="button"
              onClick={() => shiftMini(1)}
              aria-label="Tháng sau (lịch nhỏ)"
              className="flex h-6 w-6 items-center justify-center rounded-md text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 text-center text-[10px] font-semibold text-[var(--muted)]">
          {WEEK_HEAD.map((d) => (
            <div key={d} className="py-1">
              {d}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-y-0.5 text-center">
          {miniGrid.map((iso) => {
            const inMonth = iso.startsWith(
              `${miniCursor.y}-${String(miniCursor.m + 1).padStart(2, "0")}`,
            );
            const day = Number(iso.slice(8, 10));
            const isToday = iso === TODAY;
            const isFocus = iso === focusDate;
            const hasEv = sessionDates.has(iso);
            return (
              <button
                key={iso}
                type="button"
                onClick={() => pickMiniDate(iso)}
                className={`relative mx-auto flex h-7 w-7 flex-col items-center justify-center rounded-full text-[11px] font-medium transition ${
                  isToday
                    ? "bg-[var(--ink)] font-bold text-white"
                    : isFocus
                      ? "bg-[#e5e5e5] font-bold text-[var(--ink)]"
                      : inMonth
                        ? "text-[var(--ink)] hover:bg-[var(--surface)]"
                        : "text-[#b3b3b3] hover:bg-[var(--surface)]"
                }`}
              >
                <span>{day}</span>
                {hasEv && !isToday && (
                  <span className="absolute bottom-0.5 h-1 w-1 rounded-full bg-[var(--ink)] opacity-60" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Nhóm 1: Lớp học / Lớp dạy */}
      <div>
        <button
          type="button"
          onClick={() => setOpenClasses((v) => !v)}
          className="flex w-full items-center justify-between py-1.5 text-xs font-bold uppercase tracking-wide text-[var(--ink-soft)]"
        >
          <span>{role === "student" ? "Lớp học của tôi" : "Lớp dạy của tôi"}</span>
          <ChevronDown
            size={15}
            className={`text-[var(--muted)] transition-transform ${openClasses ? "" : "-rotate-90"}`}
          />
        </button>
        {openClasses && (
          <div className="mt-1 space-y-1">
            {classOptions.map((c) => {
              const checked = selectedClasses.has(c.name);
              return (
                <label
                  key={c.name}
                  className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm transition hover:bg-[var(--surface)]"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => setSelectedClasses((prev) => toggleSet(prev, c.name))}
                    className="sr-only"
                  />
                  <span className={`cal-check cal-check-${c.tone}`} data-checked={checked}>
                    {checked && <Check size={11} strokeWidth={3} />}
                  </span>
                  <span className="truncate text-[13px] font-medium text-[var(--ink)]">{c.name}</span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* Nhóm 2: Phòng học */}
      <div className="border-t border-[var(--line)] pt-3">
        <button
          type="button"
          onClick={() => setOpenRooms((v) => !v)}
          className="flex w-full items-center justify-between py-1.5 text-xs font-bold uppercase tracking-wide text-[var(--ink-soft)]"
        >
          <span>Phòng học</span>
          <ChevronDown
            size={15}
            className={`text-[var(--muted)] transition-transform ${openRooms ? "" : "-rotate-90"}`}
          />
        </button>
        {openRooms && (
          <div className="mt-1 space-y-1">
            {roomOptions.map((room) => {
              const checked = selectedRooms.has(room);
              return (
                <label
                  key={room}
                  className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm transition hover:bg-[var(--surface)]"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => setSelectedRooms((prev) => toggleSet(prev, room))}
                    className="sr-only"
                  />
                  <span className="cal-check cal-check-ink" data-checked={checked}>
                    {checked && <Check size={11} strokeWidth={3} />}
                  </span>
                  <span className="truncate text-[13px] font-medium text-[var(--ink)]">{room}</span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* Nhóm 3: Trạng thái (4 trạng thái CRM) */}
      <div className="border-t border-[var(--line)] pt-3">
        <button
          type="button"
          onClick={() => setOpenStatuses((v) => !v)}
          className="flex w-full items-center justify-between py-1.5 text-xs font-bold uppercase tracking-wide text-[var(--ink-soft)]"
        >
          <span>Trạng thái</span>
          <ChevronDown
            size={15}
            className={`text-[var(--muted)] transition-transform ${openStatuses ? "" : "-rotate-90"}`}
          />
        </button>
        {openStatuses && (
          <div className="mt-1 space-y-1">
            {ALL_STATUSES.map((st) => {
              const checked = selectedStatuses.has(st);
              return (
                <label
                  key={st}
                  className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm transition hover:bg-[var(--surface)]"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => setSelectedStatuses((prev) => toggleSet(prev, st))}
                    className="sr-only"
                  />
                  <span className="cal-check cal-check-ink" data-checked={checked}>
                    {checked && <Check size={11} strokeWidth={3} />}
                  </span>
                  <span className={`h-2 w-2 rounded-full ${STATUS_DOT[st]}`} />
                  <span className="truncate text-[13px] font-medium text-[var(--ink)]">
                    {CLASS_STATUS[st].label}
                  </span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {activeFilterCount > 0 && (
        <button type="button" onClick={clearFilters} className="btn-cancel btn-sm w-full">
          <RotateCcw size={14} />
          Đặt lại bộ lọc
        </button>
      )}
    </div>
  );

  return (
    <div className="space-y-4">
      {/* Thanh trên kiểu Google Calendar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="hidden lg:inline-flex">
            <button
              type="button"
              onClick={() => setSidebarOpen((v) => !v)}
              aria-label={sidebarOpen ? "Ẩn bộ lọc" : "Hiện bộ lọc"}
              title={sidebarOpen ? "Ẩn bộ lọc" : "Hiện bộ lọc"}
              className="btn-icon shrink-0"
            >
              <PanelLeft size={17} />
            </button>
          </span>

          <span className="inline-flex lg:hidden">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              className="btn-cancel btn-sm h-9 shrink-0 whitespace-nowrap"
            >
              <SlidersHorizontal size={15} />
              Bộ lọc
              {activeFilterCount > 0 && (
                <span className="ml-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--ink)] px-1.5 text-[11px] font-bold text-white">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </span>

          <button type="button" className="btn-cancel btn-sm h-9 shrink-0 whitespace-nowrap" onClick={goToday}>
            Hôm nay
          </button>
          <div className="flex shrink-0 items-center gap-1">
            <button type="button" className="btn-icon shrink-0" onClick={() => shift(-1)} aria-label="Tháng trước">
              <ChevronLeft size={18} />
            </button>
            <button type="button" className="btn-icon shrink-0" onClick={() => shift(1)} aria-label="Tháng sau">
              <ChevronRight size={18} />
            </button>
          </div>
          <h2 className="ml-1 whitespace-nowrap text-lg font-bold tracking-tight">
            {monthLabel(cursor.y, cursor.m)}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm lớp, giáo viên, phòng..."
              className="w-52 rounded-xl border border-[var(--line)] bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-[var(--ink)] sm:w-60"
            />
          </div>

          <div
            role="tablist"
            aria-label="Chế độ xem"
            className="inline-flex rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1"
          >
            {(
              [
                { id: "month", label: "Tháng", icon: CalendarDays },
                { id: "list", label: "Danh sách", icon: List },
              ] as const
            ).map((v) => {
              const Icon = v.icon;
              const active = view === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setView(v.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                    active ? "bg-[var(--ink)] text-white" : "text-[var(--ink-soft)] hover:bg-white"
                  }`}
                >
                  <Icon size={15} />
                  {v.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Drawer cho bộ lọc */}
      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Bộ lọc lịch"
        >
          <div className="fixed inset-0 bg-black/30" onClick={() => setMobileDrawerOpen(false)} />
          <div className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col bg-white p-4 shadow-xl">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-bold">Bộ lọc lịch</span>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Đóng bộ lọc"
                className="btn-icon h-8 w-8"
              >
                <X size={16} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto pr-1">{filterSidebarContent}</div>
          </div>
        </div>
      )}

      {/* Bố cục chính */}
      <div className="flex items-start gap-5">
        {sidebarOpen && (
          <aside className="hidden w-60 shrink-0 lg:block">{filterSidebarContent}</aside>
        )}

        <div className="min-w-0 flex-1">
          {view === "month" ? (
            <div className="card overflow-hidden">
              <div className="grid grid-cols-7 border-b border-[var(--line)] bg-[var(--surface)]">
                {WEEK_HEAD.map((d) => (
                  <div key={d} className="py-2 text-center text-xs font-semibold text-[var(--muted)]">
                    {d}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7">
                {grid.map((iso) => {
                  const inMonth = iso.startsWith(monthPrefix);
                  const day = Number(iso.slice(8, 10));
                  const items = byDate.get(iso) ?? [];
                  const isToday = iso === TODAY;
                  const isFocus = iso === focusDate && !isToday;
                  return (
                    <div
                      key={iso}
                      onClick={() => setFocusDate(iso)}
                      className={`min-h-[84px] border-b border-r border-[var(--line)] p-1.5 sm:min-h-[108px] sm:p-2 ${
                        inMonth ? "bg-white" : "bg-[#fafafa] text-[#a3a3a3]"
                      } ${isFocus ? "ring-1 ring-inset ring-[var(--ink)]/30" : ""}`}
                    >
                      <div className="mb-1 flex items-center justify-end">
                        <span
                          className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold ${
                            isToday ? "bg-[var(--ink)] text-white" : ""
                          }`}
                        >
                          {day}
                        </span>
                      </div>

                      <div className="space-y-1">
                        {items.map((s) => {
                          const isSelected = s.id === selectedId;
                          return (
                            <button
                              key={s.id}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedId(s.id);
                              }}
                              className={`ev ev-${s.eventTone} ${
                                s.status === "cancelled" ? "line-through opacity-65" : ""
                              } ${isSelected ? "ring-2 ring-[var(--ink)]" : ""}`}
                              title={`${s.time} · ${s.className} (${s.room})`}
                            >
                              <span className="hidden sm:block font-bold">
                                {s.status === "completed" ? "✓ " : ""}
                                {s.time.slice(0, 5)}
                              </span>
                              <span className="hidden sm:block truncate font-medium">
                                {s.className}
                              </span>
                              <span className="sm:hidden">
                                {s.status === "completed" ? "✓" : "•"}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : listDates.length === 0 ? (
            <EmptyState text="Không có buổi học nào khớp bộ lọc. Thử bật lại lớp, phòng, trạng thái hoặc đổi sang tháng khác." />
          ) : (
            <div className="space-y-3">
              {listDates.map((iso) => {
                const items = byDate.get(iso) ?? [];
                return (
                  <div key={iso} className="card p-4">
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[var(--muted)]">
                      <span>{weekdayShort(iso)}</span>
                      <span>·</span>
                      <span>{formatDateVi(iso)}</span>
                      {iso === TODAY && <span className="pill-solid">Hôm nay</span>}
                    </div>
                    <div className="divide-y divide-[var(--line)]">
                      {items.map((s) => {
                        const st = CLASS_STATUS[s.status];
                        return (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => setSelectedId(s.id)}
                            className="flex w-full items-center justify-between gap-3 py-2.5 text-left transition hover:bg-[var(--surface)]"
                          >
                            <div className="min-w-0">
                              <div className="truncate font-semibold">{s.className}</div>
                              <div className="text-xs text-[var(--muted)]">
                                {s.time} · {s.room} ·{" "}
                                {role === "student" ? s.teacher : `${s.studentsCount} học viên`}
                              </div>
                            </div>
                            <TonePill tone={st.tone}>{st.label}</TonePill>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Modal chi tiết buổi học */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Chi tiết buổi học"
          onClick={() => setSelectedId(null)}
        >
          <div
            className="card w-full max-w-md space-y-4 p-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-1">
                <div className="label-muted">Chi tiết buổi học</div>
                <h3 className="text-lg font-bold tracking-tight">{selected.className}</h3>
                <TonePill tone={CLASS_STATUS[selected.status].tone}>
                  {CLASS_STATUS[selected.status].label}
                </TonePill>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Đóng chi tiết"
                className="btn-icon h-8 w-8"
              >
                <X size={16} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <div className="label-muted">Ngày</div>
                <div className="mt-0.5 font-semibold">
                  {weekdayShort(selected.date)} · {formatDateVi(selected.date)}
                </div>
              </div>
              <div>
                <div className="label-muted">Giờ</div>
                <div className="mt-0.5 font-semibold">{selected.time}</div>
              </div>
              <div>
                <div className="label-muted">Phòng</div>
                <div className="mt-0.5 font-semibold">{selected.room}</div>
              </div>
              <div>
                <div className="label-muted">{role === "student" ? "Giáo viên" : "Sĩ số"}</div>
                <div className="mt-0.5 font-semibold">
                  {role === "student"
                    ? selected.teacher
                    : `${selected.studentsCount}/${selected.capacity} học viên`}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[var(--line)] pt-3">
              {role === "teacher" && (
                <>
                  <Link
                    href={`/teacher/classes/${selected.courseId}`}
                    className="btn-outline btn-sm"
                    onClick={() => setSelectedId(null)}
                  >
                    Chi tiết lớp
                  </Link>
                  <Link
                    href={`/teacher/attendance/${selected.id}`}
                    className="btn-save btn-sm"
                    onClick={() => setSelectedId(null)}
                  >
                    Điểm danh
                  </Link>
                </>
              )}
              <button
                type="button"
                className="btn-cancel btn-sm"
                onClick={() => setSelectedId(null)}
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

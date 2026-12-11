"use client";

import { CheckCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { EmptyState, PageHeader, TonePill } from "@/components/ui";
import { NOTIFICATION_KIND } from "@/lib/status";
import {
  getTeacherNotifications,
  markAllNotificationsRead,
  markNotificationRead,
  subscribePortalStore,
} from "@/services/portal-repository";
import type { PortalNotification } from "@/types/crm";

export default function TeacherNotificationsPage() {
  const [items, setItems] = useState<PortalNotification[]>(() => getTeacherNotifications());
  const [onlyUnread, setOnlyUnread] = useState(false);

  useEffect(() => {
    return subscribePortalStore(() => {
      setItems([...getTeacherNotifications()]);
    });
  }, []);

  const unreadCount = items.filter((n) => !n.read).length;
  const visible = onlyUnread ? items.filter((n) => !n.read) : items;

  return (
    <>
      <PageHeader
        title="Thông báo"
        subtitle="Thông báo trong hệ thống (khớp API /notifications của CRM)"
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1">
          <button
            type="button"
            onClick={() => setOnlyUnread(false)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              !onlyUnread ? "bg-[var(--ink)] text-white" : "text-[var(--ink-soft)]"
            }`}
          >
            Tất cả ({items.length})
          </button>
          <button
            type="button"
            onClick={() => setOnlyUnread(true)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              onlyUnread ? "bg-[var(--ink)] text-white" : "text-[var(--ink-soft)]"
            }`}
          >
            Chưa đọc ({unreadCount})
          </button>
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="btn-outline btn-sm"
          >
            <CheckCheck size={15} />
            Đánh dấu tất cả đã đọc
          </button>
        )}
      </div>

      {visible.length === 0 ? (
        <EmptyState
          text={onlyUnread ? "Bạn không còn thông báo chưa đọc nào." : "Chưa có thông báo nào."}
        />
      ) : (
        <div className="card divide-y divide-[var(--line)]">
          {visible.map((n) => {
            const meta = NOTIFICATION_KIND[n.kind];
            return (
              <div
                key={n.id}
                className={`flex flex-wrap items-start justify-between gap-3 p-4 transition ${
                  n.read ? "bg-white" : "bg-[#fafafa]"
                }`}
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {!n.read && <span className="h-2 w-2 rounded-full bg-[#2563eb]" />}
                    <span className="font-semibold">{n.title}</span>
                    <TonePill tone={meta.tone}>{meta.label}</TonePill>
                  </div>
                  <p className="text-sm text-[var(--muted)]">{n.body}</p>
                  <div className="text-xs text-[var(--muted)]">{n.createdAt}</div>
                </div>

                <div className="flex items-center gap-2">
                  {n.link && (
                    <Link
                      href={n.link}
                      onClick={() => markNotificationRead(n.id)}
                      className="btn-outline btn-sm"
                    >
                      Mở
                    </Link>
                  )}
                  {!n.read && (
                    <button
                      type="button"
                      onClick={() => markNotificationRead(n.id)}
                      className="btn-cancel btn-sm"
                    >
                      Đã đọc
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}

import { useNavigate } from "@tanstack/react-router";
import { Bell, BellOff, CalendarCheck, ClipboardCheck, FileCheck2, Sparkles, X } from "lucide-react";

import { TimeAgo } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useStore } from "@/lib/store";
import type { NotificationKind } from "@/lib/types";
import { cn } from "@/lib/utils";

const icons: Record<NotificationKind, typeof Bell> = {
  agent: Sparkles,
  assessment: ClipboardCheck,
  plan: CalendarCheck,
  material: FileCheck2,
  reminder: Bell,
};

export function NotificationsPanel() {
  const { notifications, markNotificationRead, markAllNotificationsRead, dismissNotification } = useStore();
  const navigate = useNavigate();
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`}>
          <Bell className="size-[18px]" />
          {unread > 0 && (
            <span className="absolute right-1.5 top-1.5 grid min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] font-bold leading-4 text-primary-foreground">
              {unread}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[min(24rem,calc(100vw-1.5rem))] p-0">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <div className="text-sm font-semibold">Notifications</div>
          <Button variant="link" size="sm" className="h-auto px-0 text-xs" disabled={!unread} onClick={markAllNotificationsRead}>
            Mark all as read
          </Button>
        </div>
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center gap-2 px-6 py-10 text-center text-sm text-muted-foreground">
            <BellOff className="size-5" aria-hidden />
            You’re all caught up.
          </div>
        ) : (
          <ul className="max-h-96 divide-y overflow-y-auto">
            {notifications.map((n) => {
              const Icon = icons[n.kind];
              return (
                <li key={n.id} className={cn("group relative flex gap-3 px-4 py-3 transition-colors hover:bg-muted/60", !n.read && "bg-primary-soft/60")}>
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-secondary text-secondary-foreground">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <button
                    type="button"
                    className="min-w-0 flex-1 text-left"
                    onClick={() => {
                      markNotificationRead(n.id);
                      if (n.link) void navigate({ to: n.link });
                    }}
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      {n.title}
                      {!n.read && <span className="size-1.5 rounded-full bg-primary" aria-label="Unread" />}
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">{n.body}</p>
                    <TimeAgo iso={n.createdAt} className="mt-1 block text-[11px] text-muted-foreground" />
                  </button>
                  <button
                    type="button"
                    onClick={() => dismissNotification(n.id)}
                    className="self-start rounded p-1 text-muted-foreground opacity-60 transition hover:bg-muted hover:opacity-100"
                    aria-label={`Dismiss ${n.title}`}
                  >
                    <X className="size-3.5" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </PopoverContent>
    </Popover>
  );
}

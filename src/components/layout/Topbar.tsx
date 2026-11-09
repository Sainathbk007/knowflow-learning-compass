import { useMemo, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { FileText, LogOut, Search, Settings, Sparkles, Hash, LayoutGrid } from "lucide-react";

import { AgentStatusChip } from "@/components/agent/Agent";
import { NAV_ITEMS } from "@/components/layout/AppSidebar";
import { NotificationsPanel } from "@/components/layout/NotificationsPanel";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { topicMastery } from "@/data/mock";
import { initials } from "@/lib/format";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

type Result =
  | { kind: "page"; label: string; to: (typeof NAV_ITEMS)[number]["url"] }
  | { kind: "material"; label: string; id: string }
  | { kind: "topic"; label: string };

function GlobalSearch() {
  const { materials } = useStore();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo<Result[]>(() => {
    const s = q.trim().toLowerCase();
    if (!s) return [];
    const pages: Result[] = NAV_ITEMS.filter((n) => n.title.toLowerCase().includes(s)).map((n) => ({ kind: "page", label: n.title, to: n.url }));
    const mats: Result[] = materials
      .filter((m) => m.name.toLowerCase().includes(s) || m.topics.some((t) => t.toLowerCase().includes(s)))
      .map((m) => ({ kind: "material", label: m.name, id: m.id }));
    const topics: Result[] = topicMastery.filter((t) => t.topic.toLowerCase().includes(s)).map((t) => ({ kind: "topic", label: t.topic }));
    return [...pages, ...mats, ...topics].slice(0, 8);
  }, [q, materials]);

  const go = (r: Result) => {
    setOpen(false);
    setQ("");
    inputRef.current?.blur();
    if (r.kind === "page") void navigate({ to: r.to });
    else if (r.kind === "material") void navigate({ to: "/materials/$docId", params: { docId: r.id } });
    else void navigate({ to: "/tutor", search: { topic: r.label } });
  };

  const icon = (k: Result["kind"]) => (k === "page" ? LayoutGrid : k === "material" ? FileText : Hash);

  return (
    <div className="relative w-full max-w-md">
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
      <input
        ref={inputRef}
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
          setOpen(true);
          setActive(0);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setActive((a) => Math.min(a + 1, results.length - 1));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive((a) => Math.max(a - 1, 0));
          } else if (e.key === "Enter" && results[active]) {
            go(results[active]);
          } else if (e.key === "Escape") {
            setOpen(false);
          }
        }}
        placeholder="Search materials, topics, pages…"
        aria-label="Search"
        role="combobox"
        aria-expanded={open && results.length > 0}
        aria-controls="global-search-results"
        className="h-9 w-full rounded-lg border bg-muted/60 pl-9 pr-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:bg-card focus:ring-2 focus:ring-ring/20"
      />
      {open && q.trim() && (
        <div id="global-search-results" role="listbox" className="card-surface absolute left-0 right-0 top-11 z-50 overflow-hidden p-1 shadow-lift">
          {results.length === 0 ? (
            <div className="px-3 py-4 text-center text-sm text-muted-foreground">No results for “{q}”</div>
          ) : (
            results.map((r, i) => {
              const Icon = icon(r.kind);
              return (
                <button
                  key={`${r.kind}-${r.label}`}
                  type="button"
                  role="option"
                  aria-selected={i === active}
                  onMouseDown={(e) => e.preventDefault()}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(r)}
                  className={cn("flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-sm", i === active && "bg-accent")}
                >
                  <Icon className="size-4 text-muted-foreground" aria-hidden />
                  <span className="flex-1 truncate text-foreground">{r.label}</span>
                  <span className="text-[11px] capitalize text-muted-foreground">{r.kind === "topic" ? "Ask tutor" : r.kind}</span>
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}

export function Topbar() {
  const { profile, setAskOpen } = useStore();
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-background/85 px-3 backdrop-blur sm:px-6">
      <SidebarTrigger className="shrink-0" aria-label="Toggle sidebar" />
      <GlobalSearch />
      <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
        <AgentStatusChip />
        <Button onClick={() => setAskOpen(true)} size="sm" className="gap-1.5">
          <Sparkles className="size-4" />
          <span className="hidden sm:inline">Ask Know Flow</span>
          <span className="sr-only sm:hidden">Ask Know Flow</span>
        </Button>
        <NotificationsPanel />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="grid size-9 place-items-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground ring-offset-2 transition hover:ring-2 hover:ring-ring/30"
              aria-label="Account menu"
            >
              {initials(profile.name)}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="text-sm font-semibold">{profile.name}</div>
              <div className="text-xs font-normal text-muted-foreground">{profile.email}</div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => void navigate({ to: "/settings" })}>
              <Settings className="size-4" /> Profile & Settings
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => void navigate({ to: "/login" })}>
              <LogOut className="size-4" /> Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

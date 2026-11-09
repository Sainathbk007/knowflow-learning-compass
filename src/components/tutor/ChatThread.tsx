import { useEffect, useRef } from "react";
import { FileText } from "lucide-react";

import { AgentAvatar } from "@/components/agent/Agent";
import { RichText } from "@/components/common/RichText";
import { initials } from "@/lib/format";
import { useStore } from "@/lib/store";
import type { ChatMessage } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ChatThread({
  messages,
  pending,
  onFollowUp,
  dense,
}: {
  messages: ChatMessage[];
  pending: boolean;
  onFollowUp: (q: string) => void;
  dense?: boolean;
}) {
  const { profile } = useStore();
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, pending]);

  return (
    <div className={cn("space-y-5", dense && "space-y-4")} aria-live="polite">
      {messages.map((m, idx) => {
        const isLast = idx === messages.length - 1;
        if (m.role === "user")
          return (
            <div key={m.id} className="flex justify-end gap-2.5">
              <div className="max-w-[85%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-sm text-primary-foreground">
                {m.content}
              </div>
              {!dense && (
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground">
                  {initials(profile.name)}
                </span>
              )}
            </div>
          );
        return (
          <div key={m.id} className="flex gap-2.5">
            <AgentAvatar />
            <div className="min-w-0 max-w-[90%] space-y-2">
              <div className="rounded-2xl rounded-tl-md border bg-card px-4 py-3 text-foreground">
                <RichText text={m.content} />
                {m.citations && m.citations.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5 border-t pt-3">
                    {m.citations.map((c, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-1 text-[11px] font-medium text-secondary-foreground"
                        title={c.snippet}
                      >
                        <FileText className="size-3" aria-hidden />
                        {c.document} · p.{c.page}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              {isLast && m.followUps && m.followUps.length > 0 && !pending && (
                <div className="flex flex-wrap gap-1.5">
                  {m.followUps.map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => onFollowUp(f)}
                      className="rounded-full border bg-card px-3 py-1 text-xs text-foreground transition-colors hover:border-primary/40 hover:bg-accent"
                    >
                      {f}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}
      {pending && (
        <div className="flex gap-2.5">
          <AgentAvatar working />
          <div className="flex items-center gap-1 rounded-2xl rounded-tl-md border bg-card px-4 py-3" aria-label="Agent is typing">
            {[0, 1, 2].map((i) => (
              <span key={i} className="typing-dot size-1.5 rounded-full bg-primary" style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </div>
        </div>
      )}
      <div ref={endRef} />
    </div>
  );
}

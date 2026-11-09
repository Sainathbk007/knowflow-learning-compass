import { useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, FileText, Lightbulb, ListChecks, MessageSquarePlus, Send, Sparkles } from "lucide-react";

import { AgentAvatar } from "@/components/agent/Agent";
import { DemoNotice, PageHeader, TimeAgo } from "@/components/common";
import { ChatThread } from "@/components/tutor/ChatThread";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { initialConversations } from "@/data/mock";
import { useTutorChat } from "@/hooks/use-tutor-chat";
import { useStore, uid } from "@/lib/store";
import { pageHead } from "@/lib/seo";
import type { Citation, Conversation } from "@/lib/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_learner/tutor")({
  validateSearch: (s: Record<string, unknown>): { doc?: string | undefined; topic?: string | undefined } => ({
    doc: typeof s["doc"] === "string" ? s["doc"] : undefined,
    topic: typeof s["topic"] === "string" ? s["topic"] : undefined,
  }),
  head: () => pageHead("AI Tutor", "Ask questions about your study materials and get explanations cited to the exact page."),
  component: TutorPage,
});

const SUGGESTED = [
  "Explain recursion with a simple example",
  "What is the difference between 2NF and 3NF?",
  "How does in-order traversal work?",
  "Compare TCP and UDP",
];

function TutorPage() {
  const search = Route.useSearch();
  const { materials } = useStore();
  const ready = materials.filter((m) => m.status === "Ready");
  const [docId, setDocId] = useState<string>(search.doc && ready.some((m) => m.id === search.doc) ? search.doc : "all");
  const scope = ready.find((m) => m.id === docId) ?? null;

  const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
  const [activeId, setActiveId] = useState((initialConversations[0] as Conversation).id);
  const { messages, setMessages, send, pending } = useTutorChat((initialConversations[0] as Conversation).messages, scope);
  const [text, setText] = useState("");

  // Keep the conversation list in sync with the active thread.
  useEffect(() => {
    setConversations((cs) =>
      cs.map((c) =>
        c.id === activeId
          ? {
              ...c,
              messages,
              title: c.title === "New conversation" && messages[0] ? messages[0].content.slice(0, 40) : c.title,
              updatedAt: messages.length !== c.messages.length ? new Date().toISOString() : c.updatedAt,
            }
          : c,
      ),
    );
  }, [messages, activeId]);

  const newChat = () => {
    const c: Conversation = { id: uid(), title: "New conversation", updatedAt: new Date().toISOString(), messages: [] };
    setConversations((cs) => [c, ...cs]);
    setActiveId(c.id);
    setMessages([]);
  };
  const openChat = (c: Conversation) => {
    setActiveId(c.id);
    setMessages(c.messages);
  };

  // Deep link from a topic: open a fresh thread and ask about it once.
  const asked = useRef(false);
  useEffect(() => {
    if (search.topic && !asked.current) {
      asked.current = true;
      const c: Conversation = { id: uid(), title: search.topic, updatedAt: new Date().toISOString(), messages: [] };
      setConversations((cs) => [c, ...cs]);
      setActiveId(c.id);
      setMessages([]);
      setTimeout(() => void send(`Explain ${search.topic}`), 0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search.topic]);

  const citations = useMemo(() => {
    const seen = new Set<string>();
    const out: Citation[] = [];
    for (const m of [...messages].reverse()) {
      for (const c of m.citations ?? []) {
        const key = `${c.materialId}-${c.page}`;
        if (!seen.has(key)) {
          seen.add(key);
          out.push(c);
        }
      }
    }
    return out;
  }, [messages]);

  const submit = () => {
    if (!text.trim()) return;
    void send(text.trim());
    setText("");
  };
  const hasAgentReply = messages.some((m) => m.role === "agent");

  return (
    <>
      <PageHeader title="AI Tutor" description="Ask anything about your materials. Answers are grounded in your documents and cite the page they came from." />
      <div className="grid gap-4 xl:h-[calc(100vh-13rem)] xl:min-h-[560px] lg:grid-cols-[240px_1fr] xl:grid-cols-[240px_1fr_280px]">
        {/* History */}
        <aside className="card-surface hidden flex-col overflow-hidden lg:flex lg:h-[70vh] xl:h-auto" aria-label="Conversation history">
          <div className="border-b p-3">
            <Button onClick={newChat} variant="outline" className="w-full justify-start">
              <MessageSquarePlus className="size-4" /> New conversation
            </Button>
          </div>
          <ul className="flex-1 space-y-0.5 overflow-y-auto p-2">
            {conversations.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => openChat(c)}
                  className={cn("w-full rounded-lg px-3 py-2 text-left transition-colors", c.id === activeId ? "bg-accent" : "hover:bg-muted")}
                  aria-current={c.id === activeId}
                >
                  <div className="truncate text-sm font-medium text-foreground">{c.title}</div>
                  <TimeAgo iso={c.updatedAt} className="text-[11px] text-muted-foreground" />
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* Chat */}
        <section className="card-surface flex h-[70vh] min-h-[520px] flex-col overflow-hidden xl:h-auto xl:min-h-0" aria-label="Chat">
          <div className="flex flex-wrap items-center gap-3 border-b px-4 py-3">
            <AgentAvatar working={pending} />
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold text-foreground">Know Flow Tutor</div>
              <div className="text-xs text-muted-foreground">{pending ? "Retrieving relevant knowledge…" : "Ready · grounded in your materials"}</div>
            </div>
            <Select value={docId} onValueChange={setDocId}>
              <SelectTrigger className="h-8 w-full text-xs sm:w-60" aria-label="Limit answers to a document">
                <BookOpen className="size-3.5 text-muted-foreground" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All ready materials</SelectItem>
                {ready.map((m) => <SelectItem key={m.id} value={m.id}>{m.name}</SelectItem>)}
              </SelectContent>
            </Select>
            <Button onClick={newChat} variant="outline" size="sm" className="lg:hidden">
              <MessageSquarePlus className="size-4" /> New
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6">
            {messages.length === 0 ? (
              <div className="mx-auto flex max-w-lg flex-col items-center py-8 text-center">
                <span className="grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary">
                  <Sparkles className="size-5" aria-hidden />
                </span>
                <h2 className="mt-4 text-base font-semibold text-foreground">What would you like to understand?</h2>
                <p className="mt-1 text-sm text-muted-foreground">{scope ? `Answers will come from “${scope.name}”.` : "I’ll search across all your ready materials."}</p>
                <div className="mt-6 grid w-full gap-2 sm:grid-cols-2">
                  {SUGGESTED.map((s) => (
                    <button key={s} type="button" onClick={() => void send(s)} className="rounded-lg border bg-card px-3 py-2.5 text-left text-sm text-foreground transition-colors hover:border-primary/40 hover:bg-accent">
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <ChatThread messages={messages} pending={pending} onFollowUp={(q) => void send(q)} />
            )}
          </div>

          <div className="space-y-2.5 border-t p-3 sm:p-4">
            {hasAgentReply && (
              <div className="flex flex-wrap gap-1.5">
                <Button variant="outline" size="sm" className="h-7 text-xs" disabled={pending} onClick={() => void send("simplify", "simple")}>
                  <Lightbulb className="size-3.5" /> Explain simply
                </Button>
                <Button variant="outline" size="sm" className="h-7 text-xs" disabled={pending} onClick={() => void send("examples", "examples")}>
                  <BookOpen className="size-3.5" /> Give examples
                </Button>
                <Button variant="outline" size="sm" className="h-7 text-xs" disabled={pending} onClick={() => void send("practice", "practice")}>
                  <ListChecks className="size-3.5" /> Practice questions
                </Button>
              </div>
            )}
            <form
              className="flex items-end gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                submit();
              }}
            >
              <Textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    submit();
                  }
                }}
                rows={1}
                placeholder="Ask a question… (Enter to send, Shift+Enter for a new line)"
                className="max-h-32 min-h-10 resize-none"
                aria-label="Message the tutor"
              />
              <Button type="submit" size="icon" className="size-10 shrink-0" disabled={!text.trim() || pending} aria-label="Send message">
                <Send className="size-4" />
              </Button>
            </form>
            <DemoNotice>Demo mode: replies come from a built-in sample knowledge base, not a live AI model.</DemoNotice>
          </div>
        </section>

        {/* Sources */}
        <aside className="card-surface flex flex-col overflow-hidden lg:col-span-2 xl:col-span-1" aria-label="Source references">
          <div className="border-b px-4 py-3">
            <div className="text-sm font-semibold text-foreground">Sources</div>
            <div className="text-xs text-muted-foreground">Passages used in this conversation</div>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {citations.length === 0 ? (
              <p className="text-sm text-muted-foreground">Citations will appear here once the tutor answers from your materials.</p>
            ) : (
              citations.map((c) => (
                <div key={`${c.materialId}-${c.page}`} className="rounded-lg border p-3">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                    <FileText className="size-3.5 text-primary" aria-hidden />
                    <span className="truncate">{c.document}</span>
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-muted-foreground">Page {c.page}</div>
                  <p className="mt-2 border-l-2 border-primary/30 pl-2 text-xs italic leading-relaxed text-muted-foreground">“{c.snippet}”</p>
                </div>
              ))
            )}
          </div>
        </aside>
      </div>
    </>
  );
}

import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Send } from "lucide-react";

import { AgentAvatar } from "@/components/agent/Agent";
import { DemoNotice } from "@/components/common";
import { ChatThread } from "@/components/tutor/ChatThread";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useTutorChat } from "@/hooks/use-tutor-chat";
import { useStore } from "@/lib/store";

const QUICK = ["Explain recursion", "What is BCNF?", "Compare TCP and UDP", "How does in-order traversal work?"];

export function AskKnowFlowSheet() {
  const { askOpen, setAskOpen } = useStore();
  const { messages, send, pending } = useTutorChat();
  const [text, setText] = useState("");

  const submit = () => {
    if (!text.trim()) return;
    void send(text.trim());
    setText("");
  };

  return (
    <Sheet open={askOpen} onOpenChange={setAskOpen}>
      <SheetContent className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b p-4 text-left">
          <div className="flex items-center gap-3">
            <AgentAvatar working={pending} />
            <div>
              <SheetTitle>Ask Know Flow</SheetTitle>
              <SheetDescription className="text-xs">Quick questions, answered from your materials.</SheetDescription>
            </div>
          </div>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto p-4">
          {messages.length === 0 ? (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">Ask anything about your study materials. Try one of these:</p>
              <div className="flex flex-col gap-2">
                {QUICK.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void send(q)}
                    className="rounded-lg border bg-card px-3 py-2 text-left text-sm text-foreground transition-colors hover:border-primary/40 hover:bg-accent"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <ChatThread messages={messages} pending={pending} onFollowUp={(q) => void send(q)} dense />
          )}
        </div>
        <div className="space-y-2 border-t p-4">
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask a question…" aria-label="Ask Know Flow a question" />
            <Button type="submit" size="icon" disabled={!text.trim() || pending} aria-label="Send">
              <Send className="size-4" />
            </Button>
          </form>
          <div className="flex items-center justify-between gap-2">
            <DemoNotice>Demo mode: answers come from a built-in sample knowledge base.</DemoNotice>
            <Button asChild variant="link" size="sm" className="shrink-0 px-0" onClick={() => setAskOpen(false)}>
              <Link to="/tutor" search={{}}>
                Full tutor <ArrowUpRight className="size-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

import { useCallback, useState } from "react";

import { useStore, uid } from "@/lib/store";
import type { ChatMessage } from "@/lib/types";
import { askTutor, type TutorMode } from "@/services/agent";

const MODE_PROMPTS: Record<Exclude<TutorMode, "default">, string> = {
  simple: "Explain that more simply",
  examples: "Give me real-world examples",
  practice: "Generate practice questions on this",
};

/** Chat state for the AI tutor; routes every question through the agent service and activity panel. */
export function useTutorChat(initial: ChatMessage[] = [], scopeLabel?: string) {
  const { materials, runAgent } = useStore();
  const [messages, setMessages] = useState<ChatMessage[]>(initial);
  const [pending, setPending] = useState(false);

  const send = useCallback(
    async (text: string, mode: TutorMode = "default") => {
      const lastUserQ = [...messages].reverse().find((m) => m.role === "user")?.content ?? "";
      const display = mode === "default" ? text : MODE_PROMPTS[mode];
      const query = mode === "default" ? text : `${lastUserQ} ${text}`;
      if (!query.trim() || pending) return;
      setMessages((m) => [...m, { id: uid(), role: "user", content: display }]);
      setPending(true);
      const scoped = scopeLabel ? ` in ${scopeLabel}` : "";
      const agent = runAgent("Retrieving relevant knowledge", "Tutor answer", [
        `Searching your materials${scoped}`,
        "Ranking relevant passages",
        "Composing an explanation",
      ], 350);
      const reply = await askTutor(query, { mode, materials });
      await agent;
      setMessages((m) => [...m, { id: uid(), role: "agent", ...reply }]);
      setPending(false);
    },
    [messages, pending, materials, runAgent, scopeLabel],
  );

  return { messages, setMessages, send, pending };
}

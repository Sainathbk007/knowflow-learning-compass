import { useCallback, useState } from "react";

import { useStore, uid } from "@/lib/store";
import type { ChatMessage, Material } from "@/lib/types";
import { askTutor, type TutorMode } from "@/services/agent";

const MODE_PROMPTS: Record<Exclude<TutorMode, "default">, string> = {
  simple: "Explain that more simply",
  examples: "Give me real-world examples",
  practice: "Generate practice questions on this",
};

/**
 * Chat state for the AI tutor; routes every question through the agent service and activity panel.
 * Pass `scope` to restrict retrieval (and citations) to a single material.
 */
export function useTutorChat(initial: ChatMessage[] = [], scope?: Material | null) {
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
      const agent = runAgent(
        "Retrieving relevant knowledge",
        "Tutor answer",
        [scope ? `Searching “${scope.name}”` : "Searching your materials", "Ranking relevant passages", "Composing an explanation"],
        350,
      );
      const reply = await askTutor(query, { mode, materials: scope ? [scope] : materials });
      await agent;
      setMessages((m) => [...m, { id: uid(), role: "agent", ...reply }]);
      setPending(false);
    },
    [messages, pending, materials, runAgent, scope],
  );

  return { messages, setMessages, send, pending };
}

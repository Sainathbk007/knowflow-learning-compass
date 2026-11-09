import { Fragment, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Minimal formatter for agent responses: paragraphs, lists, **bold**, `code` and ``` blocks. */
function inline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**")) return <strong key={i} className="font-semibold">{p.slice(2, -2)}</strong>;
    if (p.startsWith("`") && p.endsWith("`"))
      return (
        <code key={i} className="rounded bg-muted px-1 py-0.5 font-mono text-[0.85em]">
          {p.slice(1, -1)}
        </code>
      );
    return <Fragment key={i}>{p}</Fragment>;
  });
}

export function RichText({ text, className }: { text: string; className?: string }) {
  const blocks = text.split(/```/);
  return (
    <div className={cn("space-y-2 text-sm leading-relaxed", className)}>
      {blocks.map((block, bi) => {
        if (bi % 2 === 1) {
          const code = block.replace(/^\w*\n/, "");
          return (
            <pre key={bi} className="overflow-x-auto rounded-lg bg-muted p-3 font-mono text-xs leading-relaxed">
              {code.trimEnd()}
            </pre>
          );
        }
        return block
          .split(/\n{2,}/)
          .filter((p) => p.trim())
          .map((para, pi) => {
            const lines = para.split("\n").filter(Boolean);
            const isOl = lines.every((l) => /^\d+\.\s/.test(l));
            const isUl = lines.every((l) => /^[-•]\s/.test(l));
            if (isOl)
              return (
                <ol key={`${bi}-${pi}`} className="list-decimal space-y-1 pl-5">
                  {lines.map((l, i) => <li key={i}>{inline(l.replace(/^\d+\.\s/, ""))}</li>)}
                </ol>
              );
            if (isUl)
              return (
                <ul key={`${bi}-${pi}`} className="list-disc space-y-1 pl-5">
                  {lines.map((l, i) => <li key={i}>{inline(l.replace(/^[-•]\s/, ""))}</li>)}
                </ul>
              );
            return (
              <p key={`${bi}-${pi}`}>
                {lines.map((l, i) => (
                  <Fragment key={i}>
                    {i > 0 && <br />}
                    {inline(l)}
                  </Fragment>
                ))}
              </p>
            );
          });
      })}
    </div>
  );
}

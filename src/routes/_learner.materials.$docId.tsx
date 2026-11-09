import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ChevronLeft, ChevronRight, ClipboardList, FileQuestion, Loader2, MessagesSquare, RotateCw, WandSparkles } from "lucide-react";

import { EmptyState, FileTypeIcon, PageHeader, SectionCard, StatusBadge } from "@/components/common";
import { Button } from "@/components/ui/button";
import { useMaterialUpload } from "@/hooks/use-material-upload";
import { fileSize, shortDate } from "@/lib/format";
import { useStore } from "@/lib/store";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_learner/materials/$docId")({
  head: () => pageHead("Material details", "Preview a study material, its extracted topics and summary, and send it to the tutor or studio."),
  component: MaterialDetailPage,
});

function MaterialDetailPage() {
  const { docId } = Route.useParams();
  const { materials } = useStore();
  const { retry } = useMaterialUpload();
  const m = materials.find((x) => x.id === docId);
  const [page, setPage] = useState(0);

  if (!m) {
    return (
      <EmptyState
        icon={FileQuestion}
        title="Material not found"
        description="It may have been deleted. Head back to your library to choose another one."
        action={<Button asChild><Link to="/materials">Back to My Materials</Link></Button>}
      />
    );
  }

  const pages = m.excerpts.length;

  return (
    <>
      <Link to="/materials" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> My Materials
      </Link>
      <PageHeader
        eyebrow={<StatusBadge status={m.status} />}
        title={m.name}
        description={`${m.subject} · ${m.type} · ${fileSize(m.sizeKb)} · uploaded ${shortDate(m.uploadedAt)}${m.pages ? ` · ${m.pages} pages` : ""}`}
        actions={
          m.status === "Ready" ? (
            <>
              <Button asChild variant="outline"><Link to="/studio" search={{ doc: m.id }}><WandSparkles className="size-4" /> Generate notes</Link></Button>
              <Button asChild variant="outline"><Link to="/practice" search={{ subject: m.subject }}><ClipboardList className="size-4" /> Create quiz</Link></Button>
              <Button asChild><Link to="/tutor" search={{ doc: m.id }}><MessagesSquare className="size-4" /> Ask the tutor</Link></Button>
            </>
          ) : m.status === "Failed" ? (
            <Button onClick={() => retry(m)}><RotateCw className="size-4" /> Retry processing</Button>
          ) : null
        }
      />

      {m.status !== "Ready" ? (
        m.status === "Failed" ? (
          <div className="rounded-xl bg-danger-soft p-6 text-sm text-destructive">Processing failed for this file. Retry, or upload a clearer copy.</div>
        ) : (
          <div className="card-surface flex items-center gap-3 p-6 text-sm text-muted-foreground">
            <Loader2 className="size-5 animate-spin text-primary" /> The agent is analyzing this file. Topics, summary and preview will appear here.
          </div>
        )
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <SectionCard title="Document preview" description="Sample excerpt view" bodyClassName="p-5 pt-4">
            <div className="flex aspect-[3/4] max-h-[560px] w-full flex-col rounded-lg border bg-muted/30 p-6 sm:p-10">
              <div className="mb-6 flex items-center gap-2">
                <FileTypeIcon type={m.type} className="size-8" />
                <span className="truncate text-xs font-medium text-muted-foreground">{m.name}</span>
              </div>
              <p className="text-sm leading-7 text-foreground">{m.excerpts[page]}</p>
              <div className="mt-6 space-y-2" aria-hidden>
                {[92, 86, 95, 70, 88, 60].map((w, i) => (
                  <div key={i} className="h-2 rounded bg-muted" style={{ width: `${w}%` }} />
                ))}
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <Button variant="outline" size="sm" disabled={page === 0} onClick={() => setPage((p) => p - 1)} aria-label="Previous excerpt">
                <ChevronLeft className="size-4" />
              </Button>
              <span className="text-xs text-muted-foreground">Excerpt {page + 1} of {pages}</span>
              <Button variant="outline" size="sm" disabled={page >= pages - 1} onClick={() => setPage((p) => p + 1)} aria-label="Next excerpt">
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </SectionCard>
          <div className="space-y-6">
            <SectionCard title="Summary" description="Prepared by the agent">
              <p className="text-sm leading-relaxed text-foreground">{m.summary}</p>
            </SectionCard>
            <SectionCard title="Extracted topics" description="Click a topic to ask the tutor about it">
              <div className="flex flex-wrap gap-2">
                {m.topics.map((t) => (
                  <Link key={t} to="/tutor" search={{ doc: m.id, topic: t }} className="rounded-lg border bg-card px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-accent">
                    {t}
                  </Link>
                ))}
              </div>
            </SectionCard>
          </div>
        </div>
      )}
    </>
  );
}

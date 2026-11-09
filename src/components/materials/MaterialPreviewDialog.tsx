import { Link } from "@tanstack/react-router";
import { ExternalLink, Loader2, MessagesSquare } from "lucide-react";

import { FileTypeIcon, StatusBadge } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { fileSize, shortDate } from "@/lib/format";
import type { Material } from "@/lib/types";

export function MaterialPreviewDialog({ material, onOpenChange }: { material: Material | null; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={!!material} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        {material && (
          <>
            <DialogHeader>
              <div className="flex items-start gap-3">
                <FileTypeIcon type={material.type} />
                <div className="min-w-0 text-left">
                  <DialogTitle className="leading-snug">{material.name}</DialogTitle>
                  <DialogDescription className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                    {material.subject} · {fileSize(material.sizeKb)} · Uploaded {shortDate(material.uploadedAt)} <StatusBadge status={material.status} />
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>
            {material.status === "Ready" ? (
              <div className="space-y-4">
                <div>
                  <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Summary</h3>
                  <p className="text-sm leading-relaxed text-foreground">{material.summary}</p>
                </div>
                <div>
                  <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Extracted topics</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {material.topics.map((t) => (
                      <span key={t} className="rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">{t}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Preview</h3>
                  <div className="max-h-48 space-y-2 overflow-y-auto rounded-lg border bg-muted/40 p-3">
                    {material.excerpts.map((e, i) => (
                      <p key={i} className="text-xs leading-relaxed text-muted-foreground">{e}</p>
                    ))}
                  </div>
                </div>
              </div>
            ) : material.status === "Failed" ? (
              <p className="rounded-lg bg-danger-soft p-4 text-sm text-destructive">Processing failed. The file may be blurry or password-protected. Retry from the material’s menu.</p>
            ) : (
              <div className="flex items-center gap-3 rounded-lg bg-muted/60 p-4 text-sm text-muted-foreground">
                <Loader2 className="size-4 animate-spin text-primary" /> The agent is still analyzing this file.
              </div>
            )}
            <DialogFooter className="gap-2 sm:gap-0">
              {material.status === "Ready" && (
                <Button asChild variant="outline" onClick={() => onOpenChange(false)}>
                  <Link to="/tutor" search={{ doc: material.id }}>
                    <MessagesSquare className="size-4" /> Ask the tutor
                  </Link>
                </Button>
              )}
              <Button asChild onClick={() => onOpenChange(false)}>
                <Link to="/materials/$docId" params={{ docId: material.id }}>
                  <ExternalLink className="size-4" /> Open details
                </Link>
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

import { useMemo, useRef, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ExternalLink, Eye, FolderOpen, LayoutGrid, List, MoreVertical, RotateCw, Search, Trash2, UploadCloud } from "lucide-react";
import { toast } from "sonner";

import { EmptyState, FileTypeIcon, PageHeader, StatusBadge, TimeAgo } from "@/components/common";
import { MaterialPreviewDialog } from "@/components/materials/MaterialPreviewDialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useMaterialUpload } from "@/hooks/use-material-upload";
import { fileSize } from "@/lib/format";
import { useStore } from "@/lib/store";
import { pageHead } from "@/lib/seo";
import type { FileKind, Material, MaterialStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_learner/materials/")({
  head: () => pageHead("My Materials", "Upload and organise PDFs, slides, notes and images. The agent extracts topics and summaries."),
  component: MaterialsPage,
});

const ACCEPT = ".pdf,.docx,.pptx,.txt,.png,.jpg,.jpeg,.webp";

function MaterialsPage() {
  const { materials, deleteMaterial } = useStore();
  const { upload, retry } = useMaterialUpload();
  const navigate = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [q, setQ] = useState("");
  const [type, setType] = useState<"all" | FileKind>("all");
  const [status, setStatus] = useState<"all" | MaterialStatus>("all");
  const [view, setView] = useState<"grid" | "table">("grid");
  const [preview, setPreview] = useState<Material | null>(null);
  const [toDelete, setToDelete] = useState<Material | null>(null);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return materials.filter(
      (m) =>
        (type === "all" || m.type === type) &&
        (status === "all" || m.status === status) &&
        (!s || m.name.toLowerCase().includes(s) || m.subject.toLowerCase().includes(s) || m.topics.some((t) => t.toLowerCase().includes(s))),
    );
  }, [materials, q, type, status]);

  const onFiles = (files: FileList | null) => {
    if (files?.length) upload(Array.from(files));
  };

  const actions = (m: Material) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="size-8" aria-label={`Actions for ${m.name}`}>
          <MoreVertical className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onSelect={() => setPreview(m)}>
          <Eye className="size-4" /> Preview
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => void navigate({ to: "/materials/$docId", params: { docId: m.id } })}>
          <ExternalLink className="size-4" /> Open
        </DropdownMenuItem>
        {m.status === "Failed" && (
          <DropdownMenuItem onSelect={() => retry(m)}>
            <RotateCw className="size-4" /> Retry processing
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={() => setToDelete(m)}>
          <Trash2 className="size-4" /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <>
      <PageHeader
        title="My Materials"
        description="Your study library. Every upload is analyzed by the agent so the tutor, studio and quizzes can use it."
        actions={
          <Button onClick={() => fileRef.current?.click()}>
            <UploadCloud className="size-4" /> Upload files
          </Button>
        }
      />
      <input ref={fileRef} type="file" multiple accept={ACCEPT} className="sr-only" aria-label="Choose files to upload" onChange={(e) => { onFiles(e.target.files); e.target.value = ""; }} />

      <div
        role="button"
        tabIndex={0}
        aria-label="Drop files here or press Enter to browse"
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && fileRef.current?.click()}
        onClick={() => fileRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); onFiles(e.dataTransfer.files); }}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed bg-card px-6 py-10 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          dragging ? "border-primary bg-primary-soft" : "hover:border-primary/40 hover:bg-muted/40",
        )}
      >
        <span className="grid size-12 place-items-center rounded-full bg-primary-soft text-primary">
          <UploadCloud className="size-5" aria-hidden />
        </span>
        <p className="mt-3 text-sm font-semibold text-foreground">{dragging ? "Drop to upload" : "Drag and drop files here, or click to browse"}</p>
        <p className="mt-1 text-xs text-muted-foreground">Up to 50 MB per file</p>
        <div className="mt-3 flex flex-wrap justify-center gap-1.5">
          {["PDF", "DOCX", "PPTX", "TXT", "Images"].map((t) => (
            <span key={t} className="rounded-md bg-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">{t}</span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, subject or topic" className="pl-9" aria-label="Search materials" />
        </div>
        <div className="flex gap-2">
          <Select value={type} onValueChange={(v) => setType(v as typeof type)}>
            <SelectTrigger className="w-32" aria-label="Filter by type"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All types</SelectItem>
              {(["PDF", "DOCX", "PPTX", "TXT", "Image"] as FileKind[]).map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={status} onValueChange={(v) => setStatus(v as typeof status)}>
            <SelectTrigger className="w-36" aria-label="Filter by status"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              {(["Uploaded", "Processing", "Ready", "Failed"] as MaterialStatus[]).map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
            </SelectContent>
          </Select>
          <div className="flex rounded-md border bg-card p-0.5" role="group" aria-label="View mode">
            <Button variant={view === "grid" ? "secondary" : "ghost"} size="icon" className="size-8" onClick={() => setView("grid")} aria-label="Grid view" aria-pressed={view === "grid"}>
              <LayoutGrid className="size-4" />
            </Button>
            <Button variant={view === "table" ? "secondary" : "ghost"} size="icon" className="size-8" onClick={() => setView("table")} aria-label="Table view" aria-pressed={view === "table"}>
              <List className="size-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-4">
        {materials.length === 0 ? (
          <EmptyState icon={FolderOpen} title="Your library is empty" description="Upload your first notes or slides and the agent will extract topics and a summary." action={<Button onClick={() => fileRef.current?.click()}>Upload files</Button>} />
        ) : filtered.length === 0 ? (
          <EmptyState icon={Search} title="No materials match" description="Try a different search term or clear the filters." action={<Button variant="outline" onClick={() => { setQ(""); setType("all"); setStatus("all"); }}>Clear filters</Button>} />
        ) : view === "grid" ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((m) => (
              <article key={m.id} className="card-surface interactive-lift flex flex-col p-4">
                <div className="flex items-start gap-3">
                  <FileTypeIcon type={m.type} />
                  <div className="min-w-0 flex-1">
                    <Link to="/materials/$docId" params={{ docId: m.id }} className="line-clamp-2 text-sm font-semibold text-foreground hover:text-primary">
                      {m.name}
                    </Link>
                    <div className="mt-0.5 text-xs text-muted-foreground">
                      {m.subject} · {fileSize(m.sizeKb)}
                    </div>
                  </div>
                  {actions(m)}
                </div>
                <div className="mt-3 min-h-10 flex-1">
                  {m.status === "Ready" ? (
                    <p className="line-clamp-2 text-xs text-muted-foreground">{m.summary}</p>
                  ) : m.status === "Failed" ? (
                    <p className="text-xs text-destructive">We couldn’t read this file. Try a clearer image or retry processing.</p>
                  ) : (
                    <p className="text-xs text-muted-foreground">The agent is analyzing this file — topics and summary will appear shortly.</p>
                  )}
                </div>
                {m.topics.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1">
                    {m.topics.slice(0, 3).map((t) => (
                      <span key={t} className="rounded-md bg-secondary px-1.5 py-0.5 text-[11px] font-medium text-secondary-foreground">{t}</span>
                    ))}
                    {m.topics.length > 3 && <span className="px-1 text-[11px] text-muted-foreground">+{m.topics.length - 3}</span>}
                  </div>
                )}
                <div className="mt-4 flex items-center justify-between border-t pt-3">
                  <StatusBadge status={m.status} />
                  <div className="flex items-center gap-1">
                    <TimeAgo iso={m.uploadedAt} className="mr-1 text-[11px] text-muted-foreground" />
                    {m.status === "Failed" ? (
                      <Button size="sm" variant="outline" className="h-7" onClick={() => retry(m)}>
                        <RotateCw className="size-3.5" /> Retry
                      </Button>
                    ) : (
                      <Button size="sm" variant="outline" className="h-7" onClick={() => setPreview(m)}>
                        <Eye className="size-3.5" /> Preview
                      </Button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="card-surface overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead className="hidden md:table-cell">Type</TableHead>
                  <TableHead className="hidden md:table-cell">Uploaded</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-12"><span className="sr-only">Actions</span></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((m) => (
                  <TableRow key={m.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <FileTypeIcon type={m.type} className="size-8" />
                        <div className="min-w-0">
                          <Link to="/materials/$docId" params={{ docId: m.id }} className="block truncate font-medium text-foreground hover:text-primary">{m.name}</Link>
                          <div className="text-xs text-muted-foreground">{m.subject}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden text-muted-foreground md:table-cell">{m.type}</TableCell>
                    <TableCell className="hidden md:table-cell"><TimeAgo iso={m.uploadedAt} className="text-muted-foreground" /></TableCell>
                    <TableCell><StatusBadge status={m.status} /></TableCell>
                    <TableCell>{actions(m)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>

      <MaterialPreviewDialog material={preview} onOpenChange={(o) => !o && setPreview(null)} />

      <AlertDialog open={!!toDelete} onOpenChange={(o) => !o && setToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this material?</AlertDialogTitle>
            <AlertDialogDescription>
              “{toDelete?.name}” will be removed from your library and the tutor will no longer cite it.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                if (toDelete) {
                  deleteMaterial(toDelete.id);
                  toast.success("Material deleted");
                }
                setToDelete(null);
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

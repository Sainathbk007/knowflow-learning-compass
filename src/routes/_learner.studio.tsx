import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  BookText,
  Check,
  ClipboardCopy,
  Download,
  FileBarChart,
  FileQuestion,
  GalleryVerticalEnd,
  Layers,
  Lightbulb,
  ListChecks,
  NotebookPen,
  Presentation,
  RefreshCw,
  ScrollText,
  WandSparkles,
} from "lucide-react";
import { toast } from "sonner";

import { AgentWorkingCard } from "@/components/agent/Agent";
import { DemoNotice, EmptyState, PageHeader, SectionCard } from "@/components/common";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { LANGUAGES } from "@/data/mock";
import { useStore } from "@/lib/store";
import { pageHead } from "@/lib/seo";
import type { Difficulty } from "@/lib/types";
import { cn } from "@/lib/utils";
import { CONTENT_FORMATS, generateContent, type ContentConfig, type ContentFormat } from "@/services/agent";

export const Route = createFileRoute("/_learner/studio")({
  validateSearch: (s: Record<string, unknown>): { doc?: string | undefined; topic?: string | undefined } => ({
    doc: typeof s["doc"] === "string" ? s["doc"] : undefined,
    topic: typeof s["topic"] === "string" ? s["topic"] : undefined,
  }),
  head: () => pageHead("Content Studio", "Turn your materials into summaries, notes, flashcards, FAQs, question banks and more."),
  component: StudioPage,
});

const FORMAT_ICONS: Record<ContentFormat, typeof BookText> = {
  Summary: ScrollText,
  "Detailed notes": NotebookPen,
  "Revision notes": BookText,
  Flashcards: GalleryVerticalEnd,
  FAQs: FileQuestion,
  "Concept explanations": Lightbulb,
  "Question bank": ListChecks,
  "Presentation outline": Presentation,
  Reports: FileBarChart,
};

function StudioPage() {
  const search = Route.useSearch();
  const { materials, runAgent } = useStore();
  const ready = materials.filter((m) => m.status === "Ready");
  const initialDoc = ready.find((m) => m.id === search.doc) ?? ready[0];

  const [format, setFormat] = useState<ContentFormat>("Summary");
  const [docId, setDocId] = useState(initialDoc?.id ?? "");
  const doc = ready.find((m) => m.id === docId);
  const [topic, setTopic] = useState(search.topic ?? initialDoc?.topics[0] ?? "");
  const [language, setLanguage] = useState("English");
  const [tone, setTone] = useState("Friendly");
  const [audience, setAudience] = useState("University students");
  const [length, setLength] = useState<ContentConfig["length"]>("Medium");
  const [difficulty, setDifficulty] = useState<Difficulty>("Intermediate");
  const [output, setOutput] = useState("");
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const generate = async () => {
    if (!doc) {
      toast.error("Choose a source document first.");
      return;
    }
    setGenerating(true);
    const agent = runAgent(`Generating learning content`, "Content generation", [
      `Retrieving passages on “${topic || doc.topics[0]}”`,
      `Drafting ${format.toLowerCase()}`,
      `Adapting tone and difficulty`,
      "Checking against the source",
    ], 450);
    const text = await generateContent({ format, sourceName: doc.name, topic, language, tone, audience, length, difficulty });
    await agent;
    setOutput(text);
    setGenerating(false);
    toast.success(`${format} generated`);
  };

  const exportAs = (ext: "md" | "txt") => {
    const blob = new Blob([output], { type: ext === "md" ? "text/markdown" : "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${format.toLowerCase().replace(/\s+/g, "-")}-${(topic || "notes").toLowerCase().replace(/\s+/g, "-")}.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Exported as .${ext}`);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error("Copy failed — select the text and copy manually.");
    }
  };

  const select = (label: string, value: string, onChange: (v: string) => void, options: readonly string[]) => (
    <div className="space-y-1.5">
      <Label className="text-xs">{label}</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger aria-label={label}><SelectValue /></SelectTrigger>
        <SelectContent>{options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
      </Select>
    </div>
  );

  return (
    <>
      <PageHeader title="Content Studio" description="Choose a format, tune the settings and let the agent turn your materials into study resources." />

      <SectionCard title="Output format">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-9">
          {CONTENT_FORMATS.map((f) => {
            const Icon = FORMAT_ICONS[f];
            const on = format === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={on}
                onClick={() => setFormat(f)}
                className={cn(
                  "flex flex-col items-start gap-2 rounded-lg border p-3 text-left text-xs font-semibold transition-colors",
                  on ? "border-primary bg-primary-soft text-foreground" : "bg-card text-foreground hover:bg-muted",
                )}
              >
                <Icon className={cn("size-4", on ? "text-primary" : "text-muted-foreground")} aria-hidden />
                {f}
              </button>
            );
          })}
        </div>
      </SectionCard>

      <div className="mt-6 grid gap-6 lg:grid-cols-[320px_1fr]">
        <SectionCard title="Settings" description="Applied to the next generation">
          {ready.length === 0 ? (
            <p className="text-sm text-muted-foreground">Upload a material and wait for it to be ready to use the studio.</p>
          ) : (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label className="text-xs">Source document</Label>
                <Select value={docId} onValueChange={(v) => { setDocId(v); setTopic(ready.find((m) => m.id === v)?.topics[0] ?? ""); }}>
                  <SelectTrigger aria-label="Source document"><SelectValue /></SelectTrigger>
                  <SelectContent>{ready.map((m) => <SelectItem key={m.id} value={m.id}>{m.name}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="topic" className="text-xs">Topic</Label>
                <Input id="topic" value={topic} onChange={(e) => setTopic(e.target.value)} list="topic-options" placeholder="e.g. Recursion" />
                <datalist id="topic-options">{doc?.topics.map((t) => <option key={t} value={t} />)}</datalist>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {select("Language", language, setLanguage, LANGUAGES)}
                {select("Tone", tone, setTone, ["Friendly", "Formal", "Concise", "Socratic"])}
              </div>
              {select("Target audience", audience, setAudience, ["School students", "University students", "Working professionals", "Interview prep"])}
              <div className="grid grid-cols-2 gap-3">
                {select("Length", length, (v) => setLength(v as ContentConfig["length"]), ["Short", "Medium", "Long"])}
                {select("Difficulty", difficulty, (v) => setDifficulty(v as Difficulty), ["Beginner", "Intermediate", "Advanced"])}
              </div>
              <Button className="w-full" onClick={generate} disabled={generating}>
                <WandSparkles className="size-4" /> {generating ? "Generating…" : "Generate content"}
              </Button>
            </div>
          )}
        </SectionCard>

        <div className="space-y-4">
          {generating ? (
            <AgentWorkingCard action="Content generation" title={`Creating ${format.toLowerCase()}`} />
          ) : output ? (
            <SectionCard
              title={`${format} — preview`}
              description="Edit freely before exporting"
              action={
                <div className="flex gap-1.5">
                  <Button variant="outline" size="sm" onClick={generate}>
                    <RefreshCw className="size-3.5" /> Regenerate
                  </Button>
                  <Button variant="outline" size="sm" onClick={copy} aria-label="Copy to clipboard">
                    {copied ? <Check className="size-3.5" /> : <ClipboardCopy className="size-3.5" />}
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button size="sm"><Download className="size-3.5" /> Export</Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onSelect={() => exportAs("md")}>Markdown (.md)</DropdownMenuItem>
                      <DropdownMenuItem onSelect={() => exportAs("txt")}>Plain text (.txt)</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              }
            >
              <Textarea value={output} onChange={(e) => setOutput(e.target.value)} className="min-h-[420px] font-mono text-[13px] leading-relaxed" aria-label="Generated content" />
              <div className="mt-3">
                <DemoNotice>Demo mode: this is template-based sample output, not text written by a live AI model.</DemoNotice>
              </div>
            </SectionCard>
          ) : (
            <div className="card-surface">
              <EmptyState icon={Layers} title="Nothing generated yet" description={`Pick your settings and press Generate to create ${format.toLowerCase()} from “${doc?.name ?? "your material"}”.`} />
            </div>
          )}
        </div>
      </div>
    </>
  );
}

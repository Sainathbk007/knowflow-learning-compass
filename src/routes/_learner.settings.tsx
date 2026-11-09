import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Save } from "lucide-react";
import { toast } from "sonner";

import { PageHeader, SectionCard } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { LANGUAGES } from "@/data/mock";
import { useStore } from "@/lib/store";
import { pageHead } from "@/lib/seo";
import type { Difficulty, Profile, ThemePref } from "@/lib/types";

export const Route = createFileRoute("/_learner/settings")({
  head: () => pageHead("Profile & Settings", "Manage your learner profile, goals, language, difficulty, notifications and theme."),
  component: SettingsPage,
});

function SettingsPage() {
  const { profile, updateProfile, resetDemo } = useStore();
  const [draft, setDraft] = useState<Profile>(profile);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => setDraft(profile), [profile]);
  const set = <K extends keyof Profile>(k: K, v: Profile[K]) => setDraft((d) => ({ ...d, [k]: v }));

  const save = () => {
    if (draft.name.trim().length < 2) return setError("Name must be at least 2 characters.");
    if (!/^\S+@\S+\.\S+$/.test(draft.email)) return setError("Enter a valid email address.");
    setError(null);
    updateProfile(draft);
    toast.success("Settings saved");
  };

  return (
    <>
      <PageHeader title="Profile & Settings" description="These preferences shape how the agent teaches and plans for you." actions={<Button onClick={save}><Save className="size-4" /> Save changes</Button>} />
      {error && <p role="alert" className="mb-4 rounded-md bg-danger-soft px-3 py-2 text-sm text-destructive">{error}</p>}
      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard title="Learner profile">
          <div className="space-y-4">
            <div className="space-y-1.5"><Label htmlFor="name">Name</Label><Input id="name" value={draft.name} onChange={(e) => set("name", e.target.value)} /></div>
            <div className="space-y-1.5"><Label htmlFor="email">Email</Label><Input id="email" type="email" value={draft.email} onChange={(e) => set("email", e.target.value)} /></div>
            <div className="space-y-1.5"><Label htmlFor="goals">Learning goals</Label><Textarea id="goals" rows={3} value={draft.goals} onChange={(e) => set("goals", e.target.value)} /></div>
          </div>
        </SectionCard>
        <SectionCard title="Learning preferences">
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label>Preferred language</Label>
              <Select value={draft.language} onValueChange={(v) => set("language", v)}>
                <SelectTrigger aria-label="Preferred language"><SelectValue /></SelectTrigger>
                <SelectContent>{LANGUAGES.map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Preferred difficulty</Label>
              <Select value={draft.difficulty} onValueChange={(v) => set("difficulty", v as Difficulty)}>
                <SelectTrigger aria-label="Preferred difficulty"><SelectValue /></SelectTrigger>
                <SelectContent>{["Beginner", "Intermediate", "Advanced"].map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="target">Daily study target (minutes)</Label>
              <Input id="target" type="number" min={15} max={300} step={15} value={draft.dailyTargetMin} onChange={(e) => set("dailyTargetMin", Number(e.target.value))} />
            </div>
            <div className="space-y-1.5">
              <Label>Theme</Label>
              <Select value={draft.theme} onValueChange={(v) => set("theme", v as ThemePref)}>
                <SelectTrigger aria-label="Theme"><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="light">Light</SelectItem><SelectItem value="dark">Dark</SelectItem><SelectItem value="system">System</SelectItem></SelectContent>
              </Select>
            </div>
          </div>
        </SectionCard>
        <SectionCard title="Notifications">
          <div className="space-y-4">
            {([
              ["email", "Email updates"],
              ["push", "In-app notifications"],
              ["weeklyReport", "Weekly progress report"],
              ["reminders", "Daily study reminders"],
            ] as const).map(([k, label]) => (
              <div key={k} className="flex items-center justify-between">
                <Label htmlFor={`n-${k}`}>{label}</Label>
                <Switch id={`n-${k}`} checked={draft.notifications[k]} onCheckedChange={(v) => set("notifications", { ...draft.notifications, [k]: v })} />
              </div>
            ))}
          </div>
        </SectionCard>
        <SectionCard title="Demo data">
          <p className="text-sm text-muted-foreground">Restore the original sample materials, tasks and notifications.</p>
          <Button variant="outline" className="mt-4" onClick={() => { resetDemo(); toast.success("Sample data restored"); }}>Reset sample data</Button>
        </SectionCard>
      </div>
    </>
  );
}

import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";

import { DemoNotice } from "@/components/common";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useStore } from "@/lib/store";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/register")({
  head: () => pageHead("Create account", "Create your Know Flow AI account and get a learning plan built around you."),
  component: RegisterPage,
});

function RegisterPage() {
  const navigate = useNavigate();
  const { updateProfile } = useStore();
  const [form, setForm] = useState({ name: "", email: "", password: "", agree: false });
  const [errors, setErrors] = useState<Partial<Record<"name" | "email" | "password" | "agree", string>>>({});
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Partial<Record<"name" | "email" | "password" | "agree", string>> = {};
    if (form.name.trim().length < 2) errs.name = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Enter a valid email address.";
    if (form.password.length < 8) errs.password = "Use at least 8 characters.";
    if (!form.agree) errs.agree = "Please accept the terms to continue.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    updateProfile({ name: form.name.trim(), email: form.email.trim(), onboarded: false });
    void navigate({ to: "/onboarding" });
  };

  const field = (id: "name" | "email" | "password", label: string, type = "text", auto?: string) => (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        autoComplete={auto}
        value={form[id]}
        aria-invalid={!!errors[id]}
        aria-describedby={errors[id] ? `${id}-err` : undefined}
        onChange={(e) => setForm({ ...form, [id]: e.target.value })}
      />
      {errors[id] && (
        <p id={`${id}-err`} className="text-xs font-medium text-destructive">
          {errors[id]}
        </p>
      )}
    </div>
  );

  return (
    <AuthLayout>
      <h1 className="text-2xl font-bold tracking-tight text-foreground">Create your account</h1>
      <p className="mt-1 text-sm text-muted-foreground">It takes a minute — the agent does the rest.</p>
      <form onSubmit={submit} className="mt-8 space-y-4" noValidate>
        {field("name", "Full name", "text", "name")}
        {field("email", "Email", "email", "email")}
        {field("password", "Password", "password", "new-password")}
        <div>
          <label className="flex items-start gap-2 text-sm text-muted-foreground">
            <Checkbox checked={form.agree} onCheckedChange={(v) => setForm({ ...form, agree: v === true })} className="mt-0.5" aria-label="Accept terms" />
            I agree to the terms of use and privacy policy.
          </label>
          {errors.agree && <p className="mt-1 text-xs font-medium text-destructive">{errors.agree}</p>}
        </div>
        <Button type="submit" className="w-full" disabled={loading}>
          {loading && <Loader2 className="size-4 animate-spin" />} Create account
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-primary hover:underline">
          Sign in
        </Link>
      </p>
      <div className="mt-6">
        <DemoNotice>Prototype: your details are kept in this browser only.</DemoNotice>
      </div>
    </AuthLayout>
  );
}

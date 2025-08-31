"use client";
import { FormEvent, useState } from "react";
import { Input } from "./ui/Input";
import { Textarea } from "./ui/Textarea";
import { Button } from "./ui/Button";
import { isEmail } from "@/lib/utils";
import { useToast } from "./Toaster";

export default function ContactForm() {
  const { notify } = useToast();
  const [pending, setPending] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const message = String(form.get("message") || "");

    const errs: typeof errors = {};
    if (!name) errs.name = "必須です";
    if (!email) errs.email = "必須です";
    else if (!isEmail(email)) errs.email = "メール形式が不正です";
    if (!message) errs.message = "必須です";

    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setPending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message })
      });
      if (!res.ok) throw new Error();
      notify("送信しました。24時間以内にご連絡します。");
      (e.target as HTMLFormElement).reset();
    } catch {
      notify("送信に失敗しました。時間をおいて再度お試しください。");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" aria-label="お問い合わせフォーム">
      <div>
        <label className="mb-1 block text-sm">お名前</label>
        <Input name="name" placeholder="山田 太郎" aria-invalid={!!errors.name} aria-describedby="err-name" />
        {errors.name && <p id="err-name" className="mt-1 text-xs text-red-400">{errors.name}</p>}
      </div>
      <div>
        <label className="mb-1 block text-sm">メール</label>
        <Input type="email" name="email" placeholder="you@example.com" aria-invalid={!!errors.email} aria-describedby="err-email" />
        {errors.email && <p id="err-email" className="mt-1 text-xs text-red-400">{errors.email}</p>}
      </div>
      <div>
        <label className="mb-1 block text-sm">ご相談内容</label>
        <Textarea name="message" rows={6} placeholder="目的/KPI/想定本数/希望納期など" aria-invalid={!!errors.message} aria-describedby="err-message" />
        {errors.message && <p id="err-message" className="mt-1 text-xs text-red-400">{errors.message}</p>}
      </div>
      <Button type="submit" disabled={pending} aria-busy={pending}>
        {pending ? "送信中..." : "送信する"}
      </Button>
    </form>
  

"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";

import type { Locale } from "@/i18n/config";
import { mailto } from "@/lib/company";
import { products } from "@/lib/products";

const copy = {
  pt: {
    type: "Tipo", types: ["Sugestão", "Problema / bug", "Elogio", "Outro"], product: "Sobre", general: "TheXCodes (geral)",
    name: "Seu nome (opcional)", message: "Mensagem", placeholder: "Conte o que você pensa…", submit: "Enviar feedback",
    note: "Ao enviar, seu aplicativo de e-mail será aberto com a mensagem pronta. Não armazenamos nada neste formulário.",
    sent: "Seu app de e-mail foi aberto. Obrigado pelo feedback!",
  },
  en: {
    type: "Type", types: ["Suggestion", "Problem / bug", "Praise", "Other"], product: "About", general: "TheXCodes (general)",
    name: "Your name (optional)", message: "Message", placeholder: "Tell us what you think…", submit: "Send feedback",
    note: "Submitting opens your email app with the message ready to send. Nothing is stored by this form.",
    sent: "Your email app has been opened. Thanks for your feedback!",
  },
};

const field = "mt-1.5 w-full rounded-xl border border-white/10 bg-ink-950 px-4 py-3 text-ink-50 placeholder:text-ink-500 focus:border-brand-400 focus:outline-none";

export default function FeedbackForm({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `[Feedback] ${data.get("product")} – ${data.get("type")}`;
    const name = String(data.get("name") || "").trim();
    const body = `${data.get("message")}${name ? `\n\n— ${name}` : ""}`;
    window.location.href = mailto(subject, body);
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-2xl border border-white/5 bg-ink-900 p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm text-ink-200">
          {t.type}
          <select name="type" className={field}>{t.types.map((x) => <option key={x}>{x}</option>)}</select>
        </label>
        <label className="block text-sm text-ink-200">
          {t.product}
          <select name="product" className={field}>
            <option>{t.general}</option>
            {products.map((p) => <option key={p.slug}>{p.name}</option>)}
          </select>
        </label>
      </div>
      <label className="block text-sm text-ink-200">
        {t.name}
        <input name="name" className={field} autoComplete="name" />
      </label>
      <label className="block text-sm text-ink-200">
        {t.message}
        <textarea name="message" required rows={6} placeholder={t.placeholder} className={field} />
      </label>
      <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-brand-400 px-6 py-3 text-sm font-semibold text-ink-950 hover:bg-brand-300">
        {t.submit} <Send size={16} />
      </button>
      <p className="text-xs text-ink-400" aria-live="polite">{sent ? t.sent : t.note}</p>
    </form>
  );
}

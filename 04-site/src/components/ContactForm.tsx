"use client";

import Link from "next/link";
import { validate, validLine } from "@/lib/contact";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { COMPANY, PRODUCT_LINES } from "@/data/site-data";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const pending = useRef(false);
  const attempt = useRef({body:"", id:""});
  const [linea, setLinea] = useState("");
  useEffect(() => {
    const read = () => {
      const slug = new URLSearchParams(location.search).get("linea") || "";
      setLinea(validLine(slug) ? slug : "");
    };
    read();
    window.addEventListener("popstate",read);
    return () => window.removeEventListener("popstate",read);
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const nome = String(data.get("nome") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const telefono = String(data.get("telefono") ?? "").trim();
    const comune = String(data.get("comune") ?? "").trim();
    const linea = String(data.get("linea") ?? "").trim();
    const messaggio = String(data.get("messaggio") ?? "").trim();
    const privacy = data.get("privacy") === "on";

    if (pending.current) return;
    const payload = {nome,email,telefono,comune,linea,messaggio,privacy};
    const nextErrors = validate(payload);

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setFeedback("Controlla i campi evidenziati prima di inviare la richiesta.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    pending.current = true;
    try {
      const body = JSON.stringify(payload);
      if (body !== attempt.current.body) attempt.current = {body, id:crypto.randomUUID()};
      const res = await fetch("/api/contatti", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": attempt.current.id },
        signal: AbortSignal.timeout(12000),
        body,
      });
      const json = await res.json();
      if (json.errors) setErrors(json.errors);
      if (!res.ok || !json.ok) {
        setStatus("error");
        setFeedback(
          json.message ??
            "Si è verificato un problema. Chiamaci allo 0422 870488."
        );
        return;
      }
      setStatus("success");
      setFeedback(
        json.message ??
          "Richiesta registrata. Ti ricontatteremo al più presto per concordare il sopralluogo."
      );
      form.reset();
      setLinea("");
      attempt.current = {body:"",id:""};
    } catch {
      setStatus("error");
      setFeedback(
        `Impossibile inviare il modulo in questo momento. Scrivici a ${COMPANY.email} o chiama lo 0422 870488.`
      );
    } finally {
      pending.current = false;
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-5">
        <p className="text-sm">Invio online temporaneamente indisponibile. Per il sopralluogo chiama <a href="tel:+390422870488">0422 870488</a>.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="form-field">
          <label htmlFor="nome">Nome e Cognome *</label>
          <input
            id="nome"
            name="nome"
            type="text"
            required
            autoComplete="name"
            className="form-input"
            aria-invalid={Boolean(errors.nome)}
          />
          {errors.nome && (
            <span className="text-xs text-[#B80018]" role="alert">
              {errors.nome}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="telefono">Telefono *</label>
          <input
            id="telefono"
            name="telefono"
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel"
            className="form-input"
            aria-invalid={Boolean(errors.telefono)}
          />
          {errors.telefono && (
            <span className="text-xs text-[#B80018]" role="alert">
              {errors.telefono}
            </span>
          )}
        </div>
      </div>

        <p className="text-sm">Invio online temporaneamente indisponibile. Per il sopralluogo chiama <a href="tel:+390422870488">0422 870488</a>.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="form-field">
          <label htmlFor="email">Email *</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            inputMode="email"
            autoComplete="email"
            className="form-input"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && (
            <span className="text-xs text-[#B80018]" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="comune">Comune dell’intervento *</label>
          <input
            id="comune"
            name="comune"
            type="text"
            required
            placeholder="Es. Treviso, Villorba, Montebelluna"
            className="form-input"
            aria-invalid={Boolean(errors.comune)}
          />
          {errors.comune && (
            <span className="text-xs text-[#B80018]" role="alert">
              {errors.comune}
            </span>
          )}
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="linea">Linea di interesse</label>
        <select id="linea" name="linea" className="form-input" value={linea} onChange={event => setLinea(event.target.value)}>
          <option value="">Seleziona una linea prodotto (opzionale)</option>
          {PRODUCT_LINES.map((l) => (
            <option key={l.slug} value={l.route.split("/").pop()}>
              {l.title} ({l.brand})
            </option>
          ))}
          <option value="b2b">
            Facciate continue / Progetto aziendale B2B
          </option>
        </select>
        {errors.linea && <span role="alert">{errors.linea}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="messaggio">Dettagli intervento (opzionale)</label>
        <textarea
          id="messaggio"
          name="messaggio"
          placeholder="Indica numero indicativo di finestre/porte, tipo di intervento (ristrutturazione o nuova costruzione) e fascia oraria preferita per essere ricontattato."
          className="form-input"
        />
      </div>

      <div className="grid gap-1">
        <label className="flex items-start gap-3 text-sm text-[#43494F] cursor-pointer">
          <input
            type="checkbox"
            name="privacy"
            className="mt-1 w-4 h-4 accent-[#161A1D]"
            aria-invalid={Boolean(errors.privacy)}
          />
          <span>
            Ho letto la{" "}
            <Link href="/privacy" className="underline text-[#161A1D]">
              Privacy Policy
            </Link>{" "}
            e autorizzo il trattamento dei dati esclusivamente per rispondere a
            questa richiesta di sopralluogo o preventivo. *
          </span>
        </label>
        {errors.privacy && (
          <span className="text-xs text-[#B80018]" role="alert">
            {errors.privacy}
          </span>
        )}
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="btn-sz"
          disabled={status === "submitting"}
        >
          <span>
            {status === "submitting"
              ? "Invio in corso..."
              : "Invia richiesta di sopralluogo"}
          </span>
        </button>
      </div>

      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className={`p-4 border text-sm ${
            status === "success"
              ? "bg-[#FFFFFF] border-[#161A1D] text-[#161A1D]"
              : "bg-[#FFFFFF] border-[#B80018] text-[#B80018]"
          }`}
        >
          {feedback}
        </div>
      )}
    </form>
  );
}

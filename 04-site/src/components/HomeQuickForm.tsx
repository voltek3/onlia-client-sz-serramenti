"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";

const REQUEST_TYPES = [
  "Appuntamento in showroom",
  "Sopralluogo e preventivo",
  "Informazioni prodotti",
  "Assistenza / Post-vendita",
] as const;

export function HomeQuickForm() {
  const uid = useId();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const nome = String(data.get("nome") ?? "").trim();
    const recapito = String(data.get("recapito") ?? "").trim();
    const comune = String(data.get("comune") ?? "").trim();
    const tipoRichiesta = String(data.get("tipoRichiesta") ?? "").trim();
    const messaggio = String(data.get("messaggio") ?? "").trim();
    const privacy = data.get("privacy") === "on";

    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recapito);
    const isPhone = recapito.replace(/[^\d+]/g, "").length >= 6 && !recapito.includes("@");

    const nextErrors: Record<string, string> = {};
    if (nome.length < 2) nextErrors.nome = "Inserisci il nome.";
    if (!isEmail && !isPhone)
      nextErrors.recapito = "Inserisci un telefono o un indirizzo email valido.";
    if (comune.length < 2) nextErrors.comune = "Indica il comune.";
    if (!REQUEST_TYPES.includes(tipoRichiesta as (typeof REQUEST_TYPES)[number]))
      nextErrors.tipoRichiesta = "Seleziona il tipo di richiesta.";
    if (!privacy)
      nextErrors.privacy = "Conferma di aver letto la Privacy Policy.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setFeedback("Controlla i campi evidenziati prima di inviare.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contatti", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome,
          email: isEmail ? recapito : "",
          telefono: isPhone ? recapito : "",
          comune,
          tipoRichiesta,
          messaggio,
          privacy,
        }),
      });
      const json = (await res.json()) as { ok?: boolean; message?: string };
      if (!res.ok || !json.ok) {
        setStatus("error");
        setFeedback(json.message ?? "Invio non riuscito. Chiamaci allo 0422 870488.");
        return;
      }
      setStatus("success");
      setFeedback(
        json.message ??
          "Richiesta ricevuta. Ti ricontatteremo negli orari di apertura."
      );
      form.reset();
    } catch {
      setStatus("error");
      setFeedback("Impossibile inviare ora. Scrivi a info@szserramenti.it o chiama lo 0422 870488.");
    }
  }

  return (
    <form className="home-quick-form" onSubmit={handleSubmit} noValidate>
      <div className="home-quick-grid">
        <div className="form-field">
          <label htmlFor={`${uid}-nome`}>Nome *</label>
          <input
            id={`${uid}-nome`}
            name="nome"
            type="text"
            autoComplete="name"
            className="form-input"
            aria-invalid={Boolean(errors.nome)}
            aria-describedby={errors.nome ? `${uid}-nome-err` : undefined}
          />
          {errors.nome && (
            <span id={`${uid}-nome-err`} className="home-quick-error" role="alert">
              {errors.nome}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor={`${uid}-recapito`}>Telefono o Email *</label>
          <input
            id={`${uid}-recapito`}
            name="recapito"
            type="text"
            inputMode="tel"
            autoComplete="tel"
            className="form-input"
            aria-invalid={Boolean(errors.recapito)}
            aria-describedby={errors.recapito ? `${uid}-recapito-err` : undefined}
          />
          {errors.recapito && (
            <span id={`${uid}-recapito-err`} className="home-quick-error" role="alert">
              {errors.recapito}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor={`${uid}-comune`}>Comune *</label>
          <input
            id={`${uid}-comune`}
            name="comune"
            type="text"
            autoComplete="address-level2"
            className="form-input"
            aria-invalid={Boolean(errors.comune)}
            aria-describedby={errors.comune ? `${uid}-comune-err` : undefined}
          />
          {errors.comune && (
            <span id={`${uid}-comune-err`} className="home-quick-error" role="alert">
              {errors.comune}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor={`${uid}-tipo`}>Tipo di richiesta *</label>
          <select
            id={`${uid}-tipo`}
            name="tipoRichiesta"
            className="form-input"
            defaultValue=""
            aria-invalid={Boolean(errors.tipoRichiesta)}
          >
            <option value="" disabled>
              Seleziona
            </option>
            {REQUEST_TYPES.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.tipoRichiesta && (
            <span className="home-quick-error" role="alert">
              {errors.tipoRichiesta}
            </span>
          )}
        </div>
      </div>

      <div className="form-field">
        <label htmlFor={`${uid}-messaggio`}>Messaggio breve (facoltativo)</label>
        <textarea
          id={`${uid}-messaggio`}
          name="messaggio"
          className="form-input"
          rows={3}
        />
      </div>

      <div className="home-quick-privacy">
        <input
          id={`${uid}-privacy`}
          type="checkbox"
          name="privacy"
          defaultChecked={false}
          aria-invalid={Boolean(errors.privacy)}
        />
        <label htmlFor={`${uid}-privacy`}>
          Ho letto la{" "}
          <Link href="/privacy">Privacy Policy</Link> e autorizzo il trattamento
          dei dati solo per rispondere a questa richiesta. *
        </label>
      </div>
      {errors.privacy && (
        <span className="home-quick-error" role="alert">
          {errors.privacy}
        </span>
      )}

      <div>
        <button type="submit" className="btn-sz" disabled={status === "submitting"}>
          <span>
            {status === "submitting" ? "Invio in corso..." : "Invia richiesta"}
          </span>
        </button>
      </div>

      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className={`home-quick-feedback ${status === "success" ? "is-ok" : "is-error"}`}
        >
          {feedback}
        </div>
      )}
    </form>
  );
}

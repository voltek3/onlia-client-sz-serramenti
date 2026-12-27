import { NextResponse } from "next/server";

const REQUEST_TYPES = new Set([
  "Appuntamento in showroom",
  "Sopralluogo e preventivo",
  "Informazioni prodotti",
  "Assistenza / Post-vendita",
]);

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const nome = String(body.nome ?? "").trim();
    const email = String(body.email ?? "").trim();
    const telefono = String(body.telefono ?? "").trim();
    const comune = String(body.comune ?? "").trim();
    const tipoRichiesta = String(body.tipoRichiesta ?? "").trim();
    const privacy = Boolean(body.privacy);

    const emailOk = email.length === 0 || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const phoneOk = telefono.length === 0 || telefono.replace(/[^\d+]/g, "").length >= 6;
    const hasContact = email.length > 0 || telefono.length > 0;
    const tipoOk = tipoRichiesta.length === 0 || REQUEST_TYPES.has(tipoRichiesta);

    if (
      nome.length < 2 ||
      comune.length < 2 ||
      !privacy ||
      !hasContact ||
      !emailOk ||
      !phoneOk ||
      !tipoOk
    ) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Compila correttamente tutti i campi obbligatori e accetta la Privacy Policy.",
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      message:
        "Richiesta ricevuta correttamente. Il team tecnico SZ Serramenti ti ricontatterà negli orari di apertura (oppure chiamaci allo 0422 870488).",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Formato richiesta non valido." },
      { status: 400 }
    );
  }
}

import { NextResponse } from "next/server";
import { validate } from "@/lib/contact";

export async function POST(request: Request) {
  const data = await request.json().catch(() => null);
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return NextResponse.json({ok:false, message:"Formato richiesta non valido."}, {status:400});
  }
  const errors = validate(data);
  if (Object.keys(errors).length) {
    return NextResponse.json({ok:false, errors, message:"Controlla i campi evidenziati."}, {status:400});
  }
  // No delivery provider is connected. Never acknowledge a lead before durable acceptance.
  return NextResponse.json({
    ok:false,
    message:"Richiesta non inviata. I dati restano nel modulo. Riprova più tardi o chiama lo 0422 870488."
  }, {status:503});
}

import { PRODUCT_LINES } from "@/data/site-data";

export function requestUrl(route: string) {
  return `/contatti?linea=${encodeURIComponent(route.split("/").pop()!)}#richiesta`;
}
export function validLine(value: string) {
  return value === "b2b" || PRODUCT_LINES.some(line => line.route === "/prodotti/" + value);
}
export function validate(data: Record<string, unknown>) {
  const errors: Record<string,string> = {};
  const field = (name: string) => typeof data[name] === "string" ? data[name].trim() : "";
  if (field("nome").length < 2) errors.nome = "Inserisci nome e cognome.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field("email"))) errors.email = "Inserisci un indirizzo email valido.";
  if (!/^\+?[0-9 ()-]+$/.test(field("telefono")) || field("telefono").replace(/\D/g,"").length < 6)
    errors.telefono = "Inserisci un recapito telefonico valido.";
  if (field("comune").length < 2) errors.comune = "Indica il comune dell’intervento.";
  if (data.linea !== undefined && data.linea !== "" && !validLine(field("linea"))) errors.linea = "Seleziona una linea valida.";
  if (data.messaggio !== undefined && typeof data.messaggio !== "string") errors.messaggio = "Messaggio non valido.";
  if (data.privacy !== true) errors.privacy = "È necessario confermare la lettura della Privacy Policy.";
  return errors;
}

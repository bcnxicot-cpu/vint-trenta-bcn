import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";

const htmlPath = new URL("../.next/server/app/index.html", import.meta.url);

test("la página está renderizada con el mensaje y los contactos principales", async () => {
  const html = await readFile(htmlPath, "utf8");
  assert.match(html, /Hay cosas/);
  assert.match(html, /que no se/);
  assert.match(html, /reemplazan/);
  assert.match(html, /info@vinttrenta\.com/);
  assert.match(html, /619 358 417/);
  assert.match(html, /wa\.me\/34619358417/);
  assert.match(html, /Enviar fotos por WhatsApp/);
});

test("la página contiene trabajos reales, especialidades y prueba social", async () => {
  const html = await readFile(htmlPath, "utf8");
  assert.match(html, /12 reseñas en Google/);
  assert.match(html, /Restauración de metales/);
  assert.match(html, /Porcelana y cristal/);
  assert.match(html, /\/images\/desk\.png/);
  assert.match(html, /\/images\/lamp\.jpg/);
});

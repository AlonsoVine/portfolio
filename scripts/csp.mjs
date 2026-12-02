// GitHub Pages no deja poner cabeceras HTTP: la política de seguridad va en un <meta> al principio del <head>
// de cada página exportada, con el hash de cada script en línea que mete Next. Así no hace falta 'unsafe-inline'
// y cualquier script inyectado que no sea de este build queda bloqueado.
import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const OUT = "out";

async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((e) => {
      const p = join(dir, e.name);
      if (e.isDirectory()) return htmlFiles(p);
      return e.name.endsWith(".html") ? [p] : [];
    }),
  );
  return nested.flat();
}

const sha = (s) => `'sha256-${createHash("sha256").update(s, "utf8").digest("base64")}'`;

for (const file of await htmlFiles(OUT)) {
  const html = await readFile(file, "utf8");
  if (html.includes('http-equiv="Content-Security-Policy"')) continue;
  const inline = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).filter(Boolean);
  const policy = [
    "default-src 'self'",
    `script-src 'self' ${[...new Set(inline.map(sha))].join(" ")}`,
    "style-src 'self'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "connect-src 'self'",
    "media-src 'self'",
    "worker-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
    "upgrade-insecure-requests",
  ].join("; ");
  const meta = `<meta http-equiv="Content-Security-Policy" content="${policy}"/>`;
  if (!/<head>/.test(html)) throw new Error(`${file}: sin <head>`);
  await writeFile(file, html.replace("<head>", `<head>${meta}`), "utf8");
  console.log(`CSP: ${file} (${inline.length} scripts en línea)`);
}

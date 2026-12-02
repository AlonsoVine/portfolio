// Diagnóstico temporal: ?sin=bloom,ao,sombras,relieve,alfombra,post apaga cada pieza por separado
// para localizar la mancha blanca que sale en Ubuntu al mirar abajo. Quitar al encontrar la causa.
const raw = typeof window === "undefined" ? null : new URLSearchParams(window.location.search).get("sin");
const OFF = new Set(raw ? raw.split(",") : []);

export const off = (name: string) => OFF.has(name);

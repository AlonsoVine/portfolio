"use client";

/**
 * Código que se va escribiendo en el editor de la ultrawide. Cada pulsación del teclado pide un trozo más y
 * el texto aparece letra a letra; al llegar al final, el fichero vuelve a empezar en blanco.
 * Vive fuera de React: el teclado lo empuja y la pantalla se repinta sin pasar por un render.
 */
export const EDITOR_FILE = "escritorio.tsx";

export const CODE = `import { Canvas } from "@react-three/fiber";
import { Desk, Lamp, Cat } from "./desk";

// Todo lo que hay en la mesa se puede tocar
export default function Escritorio() {
  const [ready, setReady] = useState(false);
  const lang = useLocale();

  return (
    <Canvas shadows="variance" dpr={[1, 1.25]}>
      <Desk lang={lang} onReady={setReady} />
      <Lamp warm intensity={3.2} />
      <Cat mood="ronroneo" tail="suave" />
    </Canvas>
  );
}

async function deploy(branch: string) {
  const build = await run("npm run build");
  if (!build.ok) throw new Error(build.log);
  await publish("out/", { cname: "escritorio" });
  return \`✓ \${branch} desplegado\`;
}

const stack = {
  front: ["Next.js", "React", "Three.js"],
  devops: ["GitHub Actions", "Docker"],
  cafe: 3, // tazas al día, mínimo
};

export function saludo(nombre: string) {
  return \`Hola, \${nombre}. Toca lo que quieras.\`;
}
`;

// Lo que ya está escrito al entrar: el arranque del componente
const START = CODE.indexOf("  return (");
let target = START;
let shown = START;
let raf = 0;
const listeners = new Set<() => void>();

export const getTyped = () => shown;

export function subscribeTyped(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

function tick() {
  shown = Math.min(target, shown + 3);
  listeners.forEach((l) => l());
  raf = shown < target ? requestAnimationFrame(tick) : 0;
}

/**
 * Una pulsación: un clic escribe hasta el final de la palabra siguiente (unas 15-25 letras); una tecla de
 * verdad, solo `chars` letras, para que teclear deprisa se note como escribir.
 */
export function typeCode(chars?: number) {
  if (shown >= CODE.length) {
    target = shown = 0;
  }
  let next = Math.min(CODE.length, target + (chars ?? 15 + Math.floor(Math.random() * 10)));
  if (!chars) while (next < CODE.length && /\w/.test(CODE[next])) next += 1;
  target = next;
  if (!raf) raf = requestAnimationFrame(tick);
}

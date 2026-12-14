import React from "react";
import {
  AbsoluteFill,
  Audio,
  CalculateMetadataFunction,
  Img,
  Loop,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// ============================================================
// FÁBRICA DE NOTICIAS RÁPIDAS (estilo aprobado v4, 21/11/2026)
// Lo rellena solo el script YouTube Faceless\fabrica\fabrica.py
// (props.json). Voz Álvaro −8 %, clips Pexels oscurecidos con zoom
// lento, letras rojo/blanco/azul, cinta roja, música al 5 %.
// ============================================================

export const NR_FPS = 30;
const PAUSA = 0.3; // segundos de aire después de cada frase
const COLA = 15; // frames de fundido al final

export type ClipInfo = { src: string; dur: number; en?: string }; // en = palabras de la voz con las que entra
export type Escena = {
  tipo: "titular" | "numero" | "lista" | "frase" | "pregunta" | "grafico";
  // GRÁFICO de barras animado (para cifras): la última barra (o la marcada) brilla con su número
  barras?: { l: string; v: number; destaca?: boolean }[];
  valor?: string; // número grande junto a la barra destacada: "5,8"
  unidad?: string; // debajo del número: "billones $"
  voz: string; // ruta dentro de public/
  dur: number; // segundos de la voz
  clips: ClipInfo[];
  etiqueta?: string;
  texto?: string;
  arriba?: string;
  numero?: string;
  chapa?: string;
  titulo?: string;
  items?: string[];
  resalta?: string;
  musica?: string; // cambia la música desde esta escena
  // GANCHOS VISUALES (manual del director): cómo entra la escena
  efecto?: "golpe" | "flash" | "temblor" | "suave";
  palabras?: Palabra[]; // cuándo suena cada palabra (lo pone la fábrica) → subtítulos
  lugar?: string; // rótulo profesional abajo a la izquierda: "CIUDAD DE MÉXICO · 19 NOV 2026"
  fuente?: string; // etiqueta arriba a la derecha: "FUENTE: BBC"
  sonido?: "whoosh" | "impacto" | "latido" | "ninguno"; // efecto de sonido al entrar
  // (calculados al montar, no van en el guion) frames en que aparece cada punto de la lista / la chapa
  tiempos?: number[];
  chapaEn?: number;
};
export type Palabra = { t: number; d: number; w: string };
export type NoticiaProps = {
  cinta: string;
  rotulos?: string[]; // textos de la caja roja de la cinta (van cambiando)
  musica: string;
  volumenMusica?: number;
  volumenes?: Record<string, number>; // (10/12) volumen propio de cada canción para que todas suenen igual de bajo
  marca?: string; // nombre del canal arriba a la izquierda
  subtitulos?: boolean; // subtítulos palabra a palabra (por defecto sí)
  escenas: Escena[];
};

const tramo = (e: Escena) => Math.round((e.dur + PAUSA) * NR_FPS);
export const duracionNoticia = (p: NoticiaProps) => p.escenas.reduce((a, e) => a + tramo(e), 0) + COLA;

export const calcularNoticia: CalculateMetadataFunction<NoticiaProps> = ({ props }) => ({
  durationInFrames: Math.max(30, duracionNoticia(props)),
});

const ROJO = "#d7141a";
const AZUL = "#0b1f4b";
const CREMA = "#f4efe6";
const FUENTE = "'Arial Black', 'Helvetica Neue', Arial, sans-serif";
const SOMBRA = "0 10px 40px rgba(0,0,0,.6)";

// Tamaño de letra que se adapta al largo del texto
const useVertical = () => {
  const { width, height } = useVideoConfig();
  return height > width;
};

const tam = (t: string, grande: number, minimo: number, cabe: number) =>
  Math.max(minimo, Math.min(grande, Math.round((grande * cabe) / Math.max(cabe, t.length))));

// Rótulos de la caja roja de la cinta: van cambiando cada ~9 s (idea de Haniel)
export const ROTULOS = ["LA HISTORIA", "NOTICIA EN DESARROLLO", "DETRÁS DE LA VERDAD", "PASO A PASO", "LO QUE SE SABE", "INVESTIGACIÓN"];
// 13/12: nada de «última hora» ni «en directo» (el vídeo no es en directo: YouTube puede verlo como engañoso)
const sinDirecto = (t: string) => t.replace(/[ÚUúu]ltima hora/gi, "NOVEDAD").replace(/en directo/gi, "LA HISTORIA");
const CADA_ROTULO = 9 * NR_FPS;

const Cinta: React.FC<{ texto: string; rotulos?: string[] }> = ({ texto, rotulos }) => {
  const f = useCurrentFrame();
  const lista = (rotulos && rotulos.length ? rotulos : ROTULOS).map(sinDirecto);
  const n = Math.floor(f / CADA_ROTULO);
  const rotulo = lista[n % lista.length];
  const dentro = f - n * CADA_ROTULO;
  const giro = n === 0 ? 1 : interpolate(dentro, [0, 8], [0, 1], { extrapolateRight: "clamp" });
  const x = -((f * 4) % 1400);
  const v = useVertical();
  return (
    <div style={{ position: "absolute", bottom: v ? 330 : 0, left: 0, right: 0, height: 86, display: "flex" }}>
      <div style={{ background: ROJO, color: "white", fontFamily: FUENTE, fontSize: 34, padding: "0 34px", display: "flex", alignItems: "center", zIndex: 2, whiteSpace: "nowrap" }}>
        <span style={{ display: "inline-block", transform: `scaleY(${giro})`, opacity: giro }}>{rotulo}</span>
      </div>
      <div style={{ flex: 1, background: CREMA, overflow: "hidden", display: "flex", alignItems: "center" }}>
        <div style={{ whiteSpace: "nowrap", transform: `translateX(${x}px)`, fontFamily: FUENTE, fontSize: 32, color: AZUL }}>
          {(texto.toUpperCase() + " · ").repeat(6)}
        </div>
      </div>
    </div>
  );
};

const Marca: React.FC<{ texto: string }> = ({ texto }) => {
  const v = useVertical();
  if (!texto) return null;
  return (
    <div style={{ position: "absolute", top: v ? 120 : 40, left: v ? 50 : 50, display: "flex", alignItems: "center", gap: 14 }}>
      <div style={{ width: 18, height: 18, borderRadius: 9, background: ROJO, boxShadow: "0 0 12px rgba(215,20,26,.8)" }} />
      <div style={{ fontFamily: FUENTE, fontSize: v ? 34 : 30, color: "white", letterSpacing: 3, textShadow: "0 3px 12px rgba(0,0,0,.8)" }}>{texto}</div>
    </div>
  );
};

const Chapa: React.FC<{ t?: string; desde: number }> = ({ t, desde }) => {
  const f = useCurrentFrame();
  if (!t) return null;
  const o = interpolate(f, [desde, desde + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ marginTop: 36, opacity: o, display: "inline-block", background: ROJO, color: "white", fontFamily: FUENTE, fontSize: 52, padding: "12px 40px" }}>
      {t}
    </div>
  );
};

const Titular: React.FC<{ e: Escena }> = ({ e }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 12 } });
  const parpadeo = Math.floor(f / 8) % 2 === 0 ? 1 : 0.9;
  const t = e.texto ?? "";
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 100px 86px" }}>
      <div style={{ transform: `scale(${s})`, background: ROJO, padding: "22px 64px", fontFamily: FUENTE, fontSize: 120, color: "white", letterSpacing: 4, opacity: parpadeo, boxShadow: "0 20px 60px rgba(0,0,0,.5)" }}>
        {sinDirecto(e.etiqueta ?? "NOVEDAD")}
      </div>
      <div style={{ marginTop: 40, fontFamily: FUENTE, fontSize: tam(t, 84, 50, 22), color: "white", textShadow: SOMBRA, lineHeight: 1.1, opacity: interpolate(f, [12, 30], [0, 1], { extrapolateRight: "clamp" }) }}>
        {t}
      </div>
    </AbsoluteFill>
  );
};

const Numero: React.FC<{ e: Escena }> = ({ e }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const raw = e.numero ?? "";
  const esNum = /^\d+$/.test(raw) && raw.length < 4; // años (2017) no se cuentan
  const n = esNum ? Math.round(interpolate(f, [5, 40], [0, Number(raw)], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) : raw;
  const entra = spring({ frame: f - 30, fps, config: { damping: 14 } });
  const zoomNum = esNum ? 1 : spring({ frame: f, fps, config: { damping: 12 } });
  const t = e.texto ?? "";
  const v = useVertical();
  return (
    <AbsoluteFill style={v ? { flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 70px 420px", gap: 30 } : { flexDirection: "row", alignItems: "center", padding: "0 120px 86px", gap: 70 }}>
      <div style={{ fontFamily: FUENTE, fontSize: raw.length > 3 ? 260 : 360, color: ROJO, lineHeight: 1, textShadow: SOMBRA, transform: `scale(${zoomNum})` }}>{n}</div>
      <div style={{ transform: v ? `translateY(${(1 - entra) * 200}px)` : `translateX(${(1 - entra) * 300}px)`, opacity: entra, flex: v ? undefined : 1 }}>
        {e.arriba && <div style={{ fontFamily: FUENTE, fontSize: 50, color: CREMA }}>{e.arriba}</div>}
        <div style={{ fontFamily: FUENTE, fontSize: tam(t, 92, 56, 20), color: "white", lineHeight: 1.05, textShadow: SOMBRA }}>{t}</div>
        {e.chapa && (
          <div style={{ marginTop: 26, display: "inline-block", background: CREMA, color: AZUL, fontFamily: FUENTE, fontSize: 44, padding: "8px 24px" }}>{e.chapa}</div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const Lista: React.FC<{ e: Escena }> = ({ e }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const items = e.items ?? [];
  const paso = Math.max(18, Math.min(40, Math.round((e.dur * fps * 0.6) / Math.max(1, items.length))));
  return (
    <AbsoluteFill style={{ justifyContent: "center", padding: "0 160px 86px" }}>
      {e.titulo && <div style={{ fontFamily: FUENTE, fontSize: 52, color: CREMA, marginBottom: 40, letterSpacing: 6 }}>{e.titulo}</div>}
      {items.map((c, i) => {
        const s = spring({ frame: f - (e.tiempos?.[i] ?? 15 + i * paso), fps, config: { damping: 13 } });
        return (
          <div key={c} style={{ display: "flex", alignItems: "center", gap: 30, marginBottom: 34, opacity: s, transform: `translateX(${(1 - s) * -400}px)` }}>
            <div style={{ width: 70, height: 70, flexShrink: 0, background: ROJO, color: "white", fontFamily: FUENTE, fontSize: 44, display: "flex", justifyContent: "center", alignItems: "center" }}>
              {i + 1}
            </div>
            <div style={{ fontFamily: FUENTE, fontSize: tam(c, 84, 52, 22), color: "white", textShadow: SOMBRA }}>{c}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const Frase: React.FC<{ e: Escena }> = ({ e }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 10 } });
  const t = e.texto ?? "";
  const r = e.resalta;
  const partes = r && t.includes(r) ? t.split(r) : [t];
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 100px 86px" }}>
      <div style={{ fontFamily: FUENTE, fontSize: tam(t, 140, 70, 16), color: "white", transform: `scale(${s})`, textShadow: SOMBRA, lineHeight: 1.1 }}>
        {partes.length > 1 ? (
          <>
            {partes[0]}
            <span style={{ color: ROJO }}>{r}</span>
            {partes.slice(1).join(r)}
          </>
        ) : (
          t
        )}
      </div>
      <Chapa t={e.chapa} desde={e.chapaEn ?? Math.round(e.dur * fps * 0.5)} />
    </AbsoluteFill>
  );
};

// Pregunta al espectador: gran "?" rojo que late + la pregunta
const Pregunta: React.FC<{ e: Escena }> = ({ e }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 9 } });
  const late = 1 + Math.sin(f / 6) * 0.04;
  const t = e.texto ?? "";
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 100px 86px" }}>
      <div style={{ fontFamily: FUENTE, fontSize: 300, color: ROJO, lineHeight: 0.9, transform: `scale(${s * late})`, textShadow: SOMBRA }}>?</div>
      <div style={{ marginTop: 20, fontFamily: FUENTE, fontSize: tam(t, 100, 58, 20), color: "white", textShadow: SOMBRA, lineHeight: 1.1, opacity: interpolate(f, [8, 22], [0, 1], { extrapolateRight: "clamp" }) }}>
        {t}
      </div>
    </AbsoluteFill>
  );
};

// SINCRONÍA con la voz: ¿en qué segundo dice Álvaro este texto? (busca el trozo más largo
// de palabras seguidas que coincide; si no lo dice, devuelve null y el texto sale al empezar)
const norm = (w: string) => w.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9ñ]/g, "");
const tokens = (t: string) => t.split(/\s+/).map(norm).filter(Boolean);
export const momento = (ps: Palabra[] | undefined, texto: string | undefined, desde = 0): number | null => {
  if (!ps || !ps.length || !texto) return null;
  const tk = tokens(texto);
  const pw = ps.map((p) => norm(p.w));
  let mejor = 0;
  let cuando: number | null = null;
  for (let i = 0; i < pw.length; i++) {
    if (ps[i].t < desde) continue;
    for (let j = 0; j < tk.length; j++) {
      let n = 0;
      while (i + n < pw.length && j + n < tk.length && pw[i + n] === tk[j + n]) n++;
      const vale = n >= 2 || (n === 1 && tk[j].length >= 5) || (n === 1 && tk.length === 1);
      if (vale && n > mejor) {
        mejor = n;
        cuando = ps[i].t;
      }
    }
  }
  return cuando;
};

// SUBTÍTULOS palabra a palabra: grupos de hasta 3 palabras, la que suena en amarillo y más grande.
const AMARILLO = "#ffd400";
const grupos = (ps: Palabra[]) => {
  const out: Palabra[][] = [];
  let g: Palabra[] = [];
  ps.forEach((p, i) => {
    const pausa = i > 0 ? p.t - (ps[i - 1].t + ps[i - 1].d) : 0;
    if (g.length >= 3 || (g.length > 0 && pausa > 0.35)) {
      out.push(g);
      g = [];
    }
    g.push(p);
  });
  if (g.length) out.push(g);
  return out;
};
const Subtitulos: React.FC<{ ps: Palabra[] }> = ({ ps }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = useVertical();
  const s = f / fps;
  const gs = grupos(ps);
  const g = gs.find((x, i) => s >= x[0].t - 0.05 && s < (gs[i + 1]?.[0].t ?? x[x.length - 1].t + x[x.length - 1].d + 0.4));
  if (!g) return null;
  const ini = Math.round(g[0].t * fps);
  const pop = spring({ frame: f - ini, fps, config: { damping: 11, mass: 0.6 } });
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: v ? 560 : 120, display: "flex", justifyContent: "center", gap: v ? 22 : 18, padding: "0 60px", flexWrap: "wrap", transform: `scale(${0.85 + pop * 0.15})` }}>
      {g.map((p, i) => {
        const activa = s >= p.t - 0.03 && s < p.t + p.d + 0.08;
        return (
          <span key={i} style={{ fontFamily: FUENTE, fontSize: v ? 78 : 58, color: activa ? AMARILLO : "white", transform: activa ? "translateY(-6px)" : "none", display: "inline-block", textTransform: "uppercase", WebkitTextStroke: v ? "3px black" : "2px black", textShadow: "0 6px 18px rgba(0,0,0,.9)" }}>
            {p.w}
          </span>
        );
      })}
    </div>
  );
};

// ENTRADA de cada escena (gancho visual / "pattern interrupt"): cada cambio de escena se SIENTE.
const Entrada: React.FC<{ efecto?: Escena["efecto"]; children: React.ReactNode }> = ({ efecto = "golpe", children }) => {
  const f = useCurrentFrame();
  let escala = 1;
  let x = 0;
  let y = 0;
  if (efecto === "golpe" || efecto === "flash") escala = interpolate(f, [0, 7], [1.12, 1], { extrapolateRight: "clamp" });
  if (efecto === "temblor" && f < 14) {
    const k = (14 - f) * 1.6;
    x = Math.sin(f * 2.7) * k;
    y = Math.cos(f * 3.1) * k;
  }
  const blanco = efecto === "flash" ? interpolate(f, [0, 5], [0.85, 0], { extrapolateRight: "clamp" }) : 0;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `translate(${x}px, ${y}px) scale(${escala})` }}>{children}</AbsoluteFill>
      {blanco > 0 && <AbsoluteFill style={{ background: "white", opacity: blanco }} />}
    </AbsoluteFill>
  );
};

// RÓTULO DE LUGAR (lower third) tipo telediario: barra roja + caja blanca que entran deslizando
const Lugar: React.FC<{ t: string }> = ({ t }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = useVertical();
  const s = spring({ frame: f - 6, fps, config: { damping: 16 } });
  const sale = interpolate(f, [4.5 * fps, 5 * fps], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (sale <= 0) return null;
  const partes = t.split("·").map((x) => x.trim());
  return (
    <div style={{ position: "absolute", left: v ? 50 : 60, ...(v ? { top: 210 } : { bottom: 210 }), display: "flex", opacity: sale, transform: `translateX(${(1 - s) * -700}px)` }}>
      <div style={{ width: 12, background: ROJO }} />
      <div style={{ background: "rgba(244,239,230,.96)", padding: "12px 26px" }}>
        <div style={{ fontFamily: FUENTE, fontSize: v ? 40 : 36, color: AZUL, letterSpacing: 1 }}>📍 {partes[0]}</div>
        {partes[1] && <div style={{ fontFamily: FUENTE, fontSize: v ? 28 : 24, color: ROJO, marginTop: 4, letterSpacing: 2 }}>{partes.slice(1).join(" · ")}</div>}
      </div>
    </div>
  );
};

// ETIQUETA DE FUENTE arriba a la derecha (da credibilidad)
const Fuente: React.FC<{ t: string }> = ({ t }) => {
  const f = useCurrentFrame();
  const v = useVertical();
  const o = interpolate(f, [8, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", top: v ? 120 : 44, right: v ? 50 : 60, opacity: o, background: "rgba(5,13,34,.75)", border: "2px solid rgba(255,255,255,.35)", padding: "6px 16px", fontFamily: FUENTE, fontSize: v ? 26 : 22, color: "white", letterSpacing: 2 }}>
      {t.toUpperCase().startsWith("FUENTE") ? t.toUpperCase() : `FUENTE: ${t.toUpperCase()}`}
    </div>
  );
};

// Viñeta de cine: bordes oscurecidos para que la vista vaya al centro
const Vineta: React.FC = () => <AbsoluteFill style={{ pointerEvents: "none", background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,.55) 100%)" }} />;

// Efecto de sonido de cada escena (sonidos propios en public/sfx, sin derechos)
// 25/11/2026 (Haniel): «al comenzar hace un sonido extraño y cuando cambia de escena, quítale esos sonidos de transición»
// → SIN efectos de sonido en ninguna escena (ni el impacto del inicio, ni whoosh, ni latido), aunque el guion los pida.
// Solo voz + música. Para volver a ponerlos, cambiar SIN_SFX a false.
const SIN_SFX = true;
const sonidoDe = (e: Escena, i: number) => {
  if (SIN_SFX) return null;
  if (e.sonido) return e.sonido === "ninguno" ? null : e.sonido;
  const ef = e.efecto ?? (i === 0 ? "flash" : "golpe");
  if (ef === "flash" || ef === "temblor") return "impacto";
  if (e.tipo === "pregunta") return "latido";
  if (ef === "golpe" && i % 2 === 0) return "whoosh";
  return null;
};
const VOL_SFX: Record<string, number> = { whoosh: 0.12, impacto: 0.3, latido: 0.35 };

// Barra de progreso arriba (solo vídeo largo): el espectador ve que avanza y se queda.
const Barra: React.FC<{ total: number }> = ({ total }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", top: 0, left: 0, height: 8, width: `${(f / total) * 100}%`, background: ROJO, boxShadow: "0 0 10px rgba(215,20,26,.8)" }} />;
};

// Clip real de fondo con zoom lento, oscurecido; se repite si es corto.
const Clip: React.FC<{ c: ClipInfo }> = ({ c }) => {
  const f = useCurrentFrame();
  const esFoto = /\.(jpe?g|png|webp)$/i.test(c.src);
  // Fotos (Wikimedia Commons): zoom y desplazamiento lentos tipo documental
  const zoom = esFoto ? 1.08 + f * 0.0012 : 1.05 + f * 0.0008;
  const mover = esFoto ? `translateX(${-f * 0.15}px)` : "";
  const dur = Math.max(15, Math.floor(c.dur * NR_FPS) - 2);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${zoom}) ${mover}` }}>
        {esFoto ? (
          <Img src={staticFile(c.src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          <Loop durationInFrames={dur}>
            <OffthreadVideo src={staticFile(c.src)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </Loop>
        )}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(5,13,34,.82) 0%, rgba(5,13,34,.55) 55%, rgba(5,13,34,.35) 100%)" }} />
    </AbsoluteFill>
  );
};

// Cada clip entra cuando la voz dice su "en" (lo que se ve = lo que se oye).
// Los clips se ORDENAN por el momento en que se dicen sus palabras: si el "@" de un clip se dice
// justo al empezar la escena, ese clip va primero (antes se descartaba y entraba a mitad de frase).
// Los que no llevan "@" (o no se encuentra) van detrás del clip que tenían delante en el guion
// y se reparten a partes iguales en el hueco libre.
export const iniciosClips = (clips: ClipInfo[], total: number, ps?: Palabra[]) => {
  const fps = NR_FPS;
  const items = clips.map((c, i) => ({ c, i, m: c.en ? momento(ps, c.en, 0) : null }));
  const anclados = items.filter((x) => x.m !== null).sort((x, y) => (x.m as number) - (y.m as number));
  // grupos de clips sin ancla, pegados al anclado que tenían delante en el guion (-1 = al principio)
  const detras = new Map<number, typeof items>();
  let prev = -1;
  items.forEach((x) => {
    if (x.m !== null) prev = x.i;
    else detras.set(prev, [...(detras.get(prev) ?? []), x]);
  });
  const orden: typeof items = [];
  const inicio = detras.get(-1) ?? [];
  const primeroAlEmpezar = anclados.length > 0 && (anclados[0].m as number) < 0.8;
  if (!primeroAlEmpezar) orden.push(...inicio);
  anclados.forEach((x, k) => {
    orden.push(x);
    if (k === 0 && primeroAlEmpezar) orden.push(...inicio);
    orden.push(...(detras.get(x.i) ?? []));
  });
  // frames fijos de los anclados (el primero siempre en 0; mínimo medio segundo entre cambios)
  const fijo: (number | null)[] = [];
  let ultimo = 0;
  orden.forEach((x, k) => {
    if (k === 0) {
      fijo.push(0);
      return;
    }
    const fr = x.m !== null ? Math.max(0, Math.round(((x.m as number) - 0.15) * fps)) : null;
    if (fr !== null && fr > ultimo + 15 && fr < total - 15) {
      fijo.push(fr);
      ultimo = fr;
    } else fijo.push(null);
  });
  const ini = [...fijo] as number[];
  let i = 0;
  while (i < ini.length) {
    if (fijo[i] !== null) {
      i++;
      continue;
    }
    let j = i;
    while (j < ini.length && fijo[j] === null) j++;
    const a0 = ini[i - 1];
    const b0 = j < ini.length ? (fijo[j] as number) : total;
    for (let k = i; k < j; k++) ini[k] = Math.round(a0 + ((b0 - a0) * (k - i + 1)) / (j - i + 1));
    i = j;
  }
  return { orden: orden.map((x) => x.c), ini };
};

const Fondos: React.FC<{ clips: ClipInfo[]; total: number; ps?: Palabra[] }> = ({ clips, total, ps }) => {
  if (clips.length === 0) return <AbsoluteFill style={{ background: AZUL }} />;
  const { orden, ini } = iniciosClips(clips, total, ps);
  return (
    <>
      {orden.map((c, i) => {
        const fin = i === orden.length - 1 ? total : ini[i + 1];
        return fin - ini[i] > 0 ? (
          <Sequence key={i} from={ini[i]} durationInFrames={fin - ini[i]}>
            <Clip c={c} />
          </Sequence>
        ) : null;
      })}
    </>
  );
};

// Tramos de música: [desde, hasta) en frames, cambiando cuando una escena trae "musica".
const tramosMusica = (p: NoticiaProps) => {
  const total = duracionNoticia(p);
  const out: { src: string; desde: number; hasta: number }[] = [];
  let t = 0;
  let actual = p.musica;
  p.escenas.forEach((e, i) => {
    if (i === 0 || (e.musica && e.musica !== actual)) {
      if (e.musica) actual = e.musica;
      if (out.length) out[out.length - 1].hasta = t;
      out.push({ src: actual, desde: t, hasta: total });
    }
    t += tramo(e);
  });
  return out;
};

// GRÁFICO DE BARRAS: las barras crecen una tras otra; la destacada (por defecto la última) en rojo
// con el número gigante encima, que cuenta hasta su valor.
const Grafico: React.FC<{ e: Escena }> = ({ e }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = useVertical();
  const bs = e.barras ?? [];
  if (!bs.length) return <Frase e={e} />;
  const max = Math.max(...bs.map((b) => b.v), 0.0001);
  let iD = bs.findIndex((b) => b.destaca);
  if (iD < 0) iD = bs.length - 1;
  const paso = Math.max(4, Math.min(10, Math.round((fps * 1.6) / bs.length)));
  const altoMax = v ? 760 : 440;
  const ancho = Math.min(130, Math.round((v ? 760 : 1300) / bs.length) - 24);
  const sD = spring({ frame: f - iD * paso - 8, fps, config: { damping: 14 } });
  const num = e.valor ?? "";
  const m = num.match(/^([^\d]*)([\d.]+)(?:,(\d+))?(.*)$/);
  const cuenta = m
    ? (() => {
        const entero = Number(m[2].replace(/\./g, ""));
        const dec = m[3] ? Number(`0.${m[3]}`) : 0;
        const x = (entero + dec) * Math.min(1, sD);
        const txt = m[3] ? x.toFixed(m[3].length).replace(".", ",") : Math.round(x).toLocaleString("es-ES");
        return `${m[1]}${txt}${m[4]}`;
      })()
    : num;
  const panel = interpolate(f, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  const brillo = 0.75 + Math.sin(f / 7) * 0.25; // la barra destacada "respira"
  const lineas = [0.25, 0.5, 0.75, 1];
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: v ? "0 40px 400px" : "0 110px 120px" }}>
      {/* Panel de cristal oscuro tipo telediario */}
      <div style={{ position: "relative", padding: v ? "40px 36px 30px" : "40px 60px 30px", background: "linear-gradient(180deg, rgba(5,13,34,.82), rgba(5,13,34,.62))", border: "1px solid rgba(255,255,255,.14)", borderRadius: 18, boxShadow: "0 30px 80px rgba(0,0,0,.55)", opacity: panel, transform: `translateY(${(1 - panel) * 40}px)` }}>
        {e.titulo && (
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 26 }}>
            <div style={{ width: 10, height: 44, background: ROJO, boxShadow: "0 0 14px rgba(215,20,26,.9)" }} />
            <div style={{ fontFamily: FUENTE, fontSize: v ? 50 : 44, color: "white", letterSpacing: 3 }}>{e.titulo}</div>
          </div>
        )}
        <div style={{ position: "relative", display: "flex", alignItems: "flex-end", gap: 22, height: altoMax + 190, paddingLeft: 10, paddingRight: 10 }}>
          {/* Rejilla horizontal que se dibuja de izquierda a derecha */}
          {lineas.map((p, k) => (
            <div key={k} style={{ position: "absolute", left: 0, right: 0, bottom: 52 + altoMax * p, height: 1, background: "rgba(255,255,255,.12)", transformOrigin: "left", transform: `scaleX(${interpolate(f, [4 + k * 2, 18 + k * 2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})` }} />
          ))}
          {/* Línea base */}
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 50, height: 3, background: "rgba(244,239,230,.7)" }} />
          {bs.map((b, i) => {
            const s = spring({ frame: f - 6 - i * paso, fps, config: { damping: 15 } });
            const h = Math.max(4, (b.v / max) * altoMax * s);
            const d = i === iD;
            return (
              <div key={i} style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", width: ancho }}>
                {d && num && (
                  <div style={{ position: "absolute", bottom: h + 70, textAlign: "center", opacity: sD, transform: `translateY(${(1 - sD) * 30}px)` }}>
                    <div style={{ fontFamily: FUENTE, fontSize: v ? 110 : 100, color: "white", lineHeight: 1, textShadow: "0 0 30px rgba(215,20,26,.7), 0 8px 30px rgba(0,0,0,.8)", whiteSpace: "nowrap" }}>{cuenta}</div>
                    {e.unidad && <div style={{ marginTop: 6, display: "inline-block", background: ROJO, padding: "4px 14px", fontFamily: FUENTE, fontSize: v ? 32 : 28, color: "white", whiteSpace: "nowrap" }}>{e.unidad}</div>}
                  </div>
                )}
                <div
                  style={{
                    width: "100%",
                    height: h,
                    borderRadius: "8px 8px 2px 2px",
                    background: d ? "linear-gradient(180deg, #ff4b4f 0%, #d7141a 45%, #7a070b 100%)" : "linear-gradient(180deg, rgba(244,239,230,.75) 0%, rgba(244,239,230,.25) 100%)",
                    boxShadow: d ? `0 0 ${30 * brillo}px rgba(215,20,26,${0.85 * brillo}), inset 0 2px 0 rgba(255,255,255,.5)` : "inset 0 2px 0 rgba(255,255,255,.35)",
                    marginBottom: 50,
                  }}
                />
                <div style={{ position: "absolute", bottom: 6, fontFamily: FUENTE, fontSize: v ? 28 : 24, color: d ? "white" : "rgba(244,239,230,.75)", whiteSpace: "nowrap", opacity: s }}>{b.l}</div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const TIPOS = { titular: Titular, numero: Numero, lista: Lista, frase: Frase, pregunta: Pregunta, grafico: Grafico };

export const NoticiaRapida: React.FC<NoticiaProps> = (p) => {
  const f = useCurrentFrame();
  const total = duracionNoticia(p);
  const vol = p.volumenMusica ?? 0.05;
  const fin = interpolate(f, [total - COLA, total], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  let inicio = 0;
  const { width, height } = useVideoConfig();
  const v = height > width;
  const k = v ? 0.8 : 1; // en vertical las letras se encogen un poco
  const capa = v ? { width: width / k, height: height / k, transform: `scale(${k})`, transformOrigin: "top left" } : {};
  return (
    <AbsoluteFill style={{ opacity: fin, background: AZUL }}>
      {/* Música según el ambiente (Kevin MacLeod, CC BY 4.0 → la fábrica pone el crédito en la descripción).
          Una escena con "musica" cambia de canción desde ahí, con fundido de 1 s. */}
      {tramosMusica(p).map((m, i) => {
        const X = 30;
        const desde = Math.max(0, m.desde - (i > 0 ? X : 0));
        const largo = m.hasta - desde;
        const finM = m.hasta >= total ? 40 : X;
        return (
          <Sequence key={`m${i}`} from={desde} durationInFrames={largo}>
            <Audio
              src={staticFile(m.src)}
              loop
              volume={(fr) =>
                interpolate(fr, [0, i > 0 ? X : 20, largo - finM, largo], [0, p.volumenes?.[m.src] ?? vol, p.volumenes?.[m.src] ?? vol, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
              }
            />
          </Sequence>
        );
      })}
      {p.escenas.map((e, i) => {
        const T = TIPOS[e.tipo] ?? Frase;
        const dur = tramo(e) + (i === p.escenas.length - 1 ? COLA : 0);
        const desde = inicio;
        inicio += tramo(e);
        const fps = NR_FPS;
        // El texto grande sale JUSTO cuando la voz lo dice (titular y lista: desde el principio)
        const dicho = e.tipo === "titular" || e.tipo === "lista" ? null : momento(e.palabras, e.tipo === "numero" ? `${e.numero ?? ""} ${e.texto ?? ""}` : e.texto);
        const aparece = dicho !== null && dicho > 0.4 ? Math.round((dicho - 0.1) * fps) : 0;
        const sync: Escena = { ...e };
        if (e.tipo === "lista" && e.items) {
          let ult = 0;
          sync.tiempos = e.items.map((it, k) => {
            const m = momento(e.palabras, it, ult);
            const fr = m !== null ? Math.max(0, Math.round((m - 0.1) * fps)) : k === 0 ? 15 : -1;
            ult = m ?? ult;
            return fr;
          });
          // los puntos que no se dicen salen poco después del anterior
          sync.tiempos = sync.tiempos.map((fr, k, a) => (fr >= 0 ? fr : (a[k - 1] ?? 0) + 20));
        }
        if (e.chapa) {
          const m = momento(e.palabras, e.chapa, dicho ?? 0);
          if (m !== null) sync.chapaEn = Math.max(0, Math.round((m - 0.1) * fps) - aparece);
        }
        return (
          <Sequence key={i} from={desde} durationInFrames={dur}>
            <Entrada efecto={e.efecto ?? (i === 0 ? "flash" : "golpe")}>
              <Fondos clips={e.clips} total={dur} ps={e.palabras} />
              <AbsoluteFill style={capa}>
                <Sequence from={aparece}>
                  <T e={sync} />
                </Sequence>
              </AbsoluteFill>
            </Entrada>
            {p.subtitulos !== false && e.palabras && e.palabras.length > 0 && <Subtitulos ps={e.palabras} />}
            {e.lugar && <Lugar t={e.lugar} />}
            {e.fuente && <Fuente t={e.fuente} />}
            {sonidoDe(e, i) && <Audio src={staticFile(`sfx/${sonidoDe(e, i)}.wav`)} volume={VOL_SFX[sonidoDe(e, i) as string]} />}
            <Audio src={staticFile(e.voz)} />
          </Sequence>
        );
      })}
      <Vineta />
      {!v && <Barra total={total} />}
      <Marca texto={p.marca ?? "THE SENTINEL GLOBAL"} />
      <Cinta texto={p.cinta} rotulos={p.rotulos} />
    </AbsoluteFill>
  );
};

export const NOTICIA_EJEMPLO: NoticiaProps = {
  cinta: "Fábrica de noticias · ejemplo",
  musica: "musica/tension--interloper.mp3",
  escenas: [
    { tipo: "titular", voz: "noticia/v1.mp3", dur: 3.12, clips: [{ src: "noticia/c1-policia.mp4", dur: 10 }], etiqueta: "NOVEDAD", texto: "EJEMPLO DE NOTICIA" },
  ],
};

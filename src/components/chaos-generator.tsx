"use client";

import { useMemo, useState, useTransition } from "react";

const defaultPhrase = "dasdasadasasdas";
const fallbackPhrases = [
  "luminous drift",
  "ultra glitch",
  "quantum bloom",
  "saturated echo",
  "fractal hush",
  "neon tide",
];

function stringToSeed(value: string): number {
  if (!value) return 42;
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash) + 1;
}

function generatePalette(seed: number) {
  const colors = Array.from({ length: 4 }, (_, index) => {
    const hue = (seed * (index + 3) * 137.508) % 360;
    const saturation = 60 + ((seed >> index) % 20);
    const lightness = 40 + ((seed >> (index + 1)) % 25);
    return `hsl(${hue.toFixed(2)}, ${saturation}%, ${lightness}%)`;
  });

  return {
    gradient: `linear-gradient(135deg, ${colors[0]}, ${colors[1]} 55%, ${colors[2]})`,
    swatches: colors,
  };
}

function generateWaveData(seed: number) {
  const length = 32;
  const points = new Array<number>(length);
  for (let i = 0; i < length; i += 1) {
    const n = Math.sin(seed * 0.0002 * (i + 1)) + Math.cos(seed * 0.00008 * (length - i));
    const mod = ((n + 2) / 4) * 100;
    points[i] = Math.max(8, Math.min(92, mod));
  }
  return points;
}

function pickTexture(seed: number) {
  const textures = [
    "Liquid Prism",
    "Echo Chamber",
    "Hypergrid",
    "Vapor Bloom",
    "Ion Drift",
    "Subharmonic Field",
  ];
  return textures[seed % textures.length];
}

export function ChaosGenerator() {
  const [phrase, setPhrase] = useState(defaultPhrase);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [isPending, startTransition] = useTransition();

  const seed = useMemo(() => stringToSeed(phrase.trim()), [phrase]);
  const palette = useMemo(() => generatePalette(seed), [seed]);
  const wave = useMemo(() => generateWaveData(seed), [seed]);
  const texture = useMemo(() => pickTexture(seed), [seed]);

  const handleRandomize = () => {
    startTransition(() => {
      const choice = fallbackPhrases[Math.floor(Math.random() * fallbackPhrases.length)];
      setPhrase(choice);
    });
  };

  const handleCopy = async (color: string, index: number) => {
    try {
      await navigator.clipboard.writeText(color);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex((value) => (value === index ? null : value)), 1200);
    } catch (error) {
      console.error("Clipboard copy failed", error);
    }
  };

  return (
    <section className="relative isolate flex flex-col gap-10 overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-10 shadow-[0_0_120px_rgba(93,41,255,0.25)] backdrop-blur-2xl">
      <div className="absolute inset-0 -z-10 opacity-60" style={{ background: palette.gradient }} />
      <div className="absolute -left-36 top-1/2 -z-10 h-72 w-72 -translate-y-1/2 rounded-full bg-cyan-400/30 blur-3xl" />
      <div className="absolute -right-24 top-16 -z-10 h-64 w-64 rounded-full bg-purple-500/25 blur-3xl" />

      <header className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.4em] text-white/80">
            Signal Found
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Map the resonance inside
            <span className="ml-2 inline-block rounded-full bg-white/80 px-3 py-1 text-base font-medium text-slate-900 shadow-lg">
              {phrase || "-"}
            </span>
          </h1>
          <p className="text-base text-white/80 sm:text-lg">
            Feed the chaos core with any fragment of text and receive a living palette,
            spectral waveform, and texture codename to fuel visual systems, sonic moods, and
            generative experiments.
          </p>
        </div>
        <div className="flex flex-col gap-3 text-sm text-white/80 lg:text-right">
          <span className="font-mono uppercase tracking-[0.35em] text-white/60">Texture</span>
          <span className="text-2xl font-light text-white">{texture}</span>
          <span className="font-mono text-xs text-white/60">Seed : {seed}</span>
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="space-y-8">
          <div className="rounded-2xl border border-white/20 bg-black/30 p-6">
            <label className="flex flex-col gap-3 text-white/80">
              <span className="text-xs font-medium uppercase tracking-[0.3em] text-white/60">
                Inject Signal
              </span>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                  value={phrase}
                  onChange={(event) => setPhrase(event.target.value)}
                  placeholder="Type anything fractured"
                  spellCheck="false"
                  className="flex-1 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/40 focus:border-white/50 focus:outline-none focus:ring-2 focus:ring-white/40"
                />
                <button
                  type="button"
                  onClick={handleRandomize}
                  className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-medium text-white transition hover:border-white/40 hover:bg-white/20"
                >
                  <span className="h-2 w-2 animate-ping rounded-full bg-white/70" />
                  Randomize
                </button>
              </div>
            </label>
            {isPending && (
              <p className="mt-3 text-xs font-mono uppercase tracking-[0.4em] text-white/50">
                Parsing chaos ...
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-white/15 bg-black/40 p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-medium uppercase tracking-[0.35em] text-white/60">
                Harmonic Colors
              </h2>
              <span className="text-xs text-white/50">Tap to copy</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-4">
              {palette.swatches.map((color, index) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => handleCopy(color, index)}
                  className="group relative flex aspect-square flex-col justify-end overflow-hidden rounded-2xl border border-white/20 bg-white/5 p-4 text-left text-white shadow-lg transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
                  style={{ background: color }}
                >
                  <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-90" />
                  <span className="relative font-mono text-xs uppercase tracking-[0.3em]">
                    {copiedIndex === index ? "Copied" : color}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="overflow-hidden rounded-2xl border border-white/20 bg-black/50 p-6 shadow-[0_0_40px_rgba(34,211,238,0.2)]">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-white/60">
              <span>Spectral Wave</span>
              <span>Amplitude Map</span>
            </div>
            <div className="mt-5 flex h-40 items-end justify-between gap-[2px]">
              {wave.map((value, index) => (
                <span
                  key={`${value}-${index}`}
                  className="hidden w-full rounded-full bg-gradient-to-t from-white/20 via-white/50 to-white sm:block"
                  style={{ height: `${value}%` }}
                />
              ))}
            </div>
            <p className="mt-6 text-sm text-white/75">
              Waveform carved from the entropy field. Use it to sculpt audio envelopes or
              generative motion curves.
            </p>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/10 p-6 text-sm text-white/80 shadow-inner shadow-white/10">
            <h3 className="text-xs font-semibold uppercase tracking-[0.35em] text-white/60">
              Creative Prompt
            </h3>
            <p className="mt-3 leading-relaxed">
              Compose a <span className="font-semibold text-white">{texture}</span> visual score
              that layers gradients <span className="font-semibold text-white">{palette.swatches[0]}</span>
              {" -> "}
              <span className="font-semibold text-white">{palette.swatches[2]}</span> across a slow, rising
              oscillator shaped by amplitude frame #{wave[8].toFixed(0)}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const features = [
  {
    title: "Gradient Architect",
    description:
      "Synthesises luminous palettes in real time, tuned by micro-shifts in your text signal.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-cyan-200">
        <path
          d="M12 3c4.97 0 9 4.03 9 9"
          stroke="#67e8f9"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M21 12a9 9 0 1 1-9-9"
          stroke="#cffafe"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="2 4"
        />
        <circle cx="12" cy="12" r="3" fill="#a855f7" opacity="0.7" />
      </svg>
    ),
  },
  {
    title: "Audio Envelope Lab",
    description:
      "Export waveforms as JSON snippets ready for synths, animation libraries, or creative coding.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-purple-200">
        <path
          d="M3 15.5c2.5-5 3.5-7.5 5.5-7.5s3 6 5 6 3-8.5 7.5-8.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M3 19h18" stroke="currentColor" strokeOpacity="0.5" />
      </svg>
    ),
  },
  {
    title: "Prompt Composer",
    description:
      "Auto-generate creative briefs mixing color science, sound design, and speculative storytelling.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-indigo-200">
        <path
          d="M7 7h10M7 12h10M7 17h6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="18" cy="17" r="2" fill="currentColor" />
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeOpacity="0.4" />
      </svg>
    ),
  },
  {
    title: "Vercel Friendly",
    description:
      "Built for instant deployment with edge-ready routes and zero-config static optimisation.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-white">
        <path d="M12 4l8 14H4l8-14Z" fill="currentColor" />
      </svg>
    ),
  },
];

export function FeatureShowcase() {
  return (
    <section className="relative mt-20 grid gap-6 md:grid-cols-2">
      {features.map((feature) => (
        <article
          key={feature.title}
          className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-white/30 hover:bg-white/10"
        >
          <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100" aria-hidden>
            <div className="absolute -inset-[60%] bg-[radial-gradient(circle_at_center,_rgba(103,232,249,0.18)_0%,_transparent_70%)]" />
          </div>
          <div className="relative flex h-full flex-col gap-4">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-black/30">
              {feature.icon}
            </span>
            <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
            <p className="text-sm text-white/75">{feature.description}</p>
            <div className="mt-auto pt-4 text-xs font-semibold uppercase tracking-[0.35em] text-white/60">
              Ready for launch
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

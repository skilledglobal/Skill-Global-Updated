import React, { useMemo } from 'react';

/**
 * HeroBackground
 * Pure CSS-keyframe animated background (no canvas / no JS loop).
 * Animations are defined in src/index.css (@theme -> --animate-*),
 * so Tailwind utilities like animate-orbit-cw, animate-float-y, animate-twinkle work.
 * Use it ONLY inside the Home hero: <HeroBackground />
 */

const CHANNELS = [
  { label: 'AI',         pos: 'top-[18%] right-[6%]',   delay: '0s' },
  { label: 'CLOUD',      pos: 'top-[8%] right-[34%]',   delay: '-1.4s' },
  { label: 'DATA',       pos: 'top-[40%] right-[2%]',   delay: '-2.8s' },
  { label: 'SECURITY',   pos: 'bottom-[24%] right-[8%]', delay: '-4.2s' },
  { label: 'AUTOMATION', pos: 'bottom-[10%] right-[32%]', delay: '-5.6s' },
  { label: 'ANALYTICS',  pos: 'top-[44%] right-[42%]',  delay: '-3.5s' },
];

// Deterministic "sphere" of nodes (Fibonacci sphere projected to 2D) + links
function buildNetwork() {
  const N = 46;
  const golden = Math.PI * (3 - Math.sqrt(5));
  const nodes = Array.from({ length: N }, (_, i) => {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = golden * i;
    const x = Math.cos(t) * r;
    const z = Math.sin(t) * r;
    return {
      x: 200 + x * 120,
      y: 200 + y * 120,
      z, // -1..1 (depth)
      r: 2.2 + (z + 1) * 1.8,
      delay: -((i * 0.37) % 3.6),
    };
  });

  const links = [];
  for (let i = 0; i < N; i++) {
    for (let j = i + 1; j < N; j++) {
      const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
      if (d < 52) links.push([nodes[i], nodes[j], d]);
    }
  }
  return { nodes, links };
}

const TONES = {
  dark: {
    orb1: 'bg-blue-600/25', orb2: 'bg-indigo-600/20', orb3: 'bg-blue-500/20',
    link: 'rgba(245,205,92,0.55)', ring1: 'rgba(245,205,92,0.6)', ring2: 'rgba(147,171,214,0.6)',
    packet: '#f5cd5c', nodeHi: '#fbe39a', nodeLo: '#e8b52e', dot: 'bg-blue-300/70 shadow-[0_0_10px_2px_rgba(245,205,92,0.6)]',
    glow: 'bg-blue-500/20',
  },
  light: {
    orb1: 'bg-blue-500/20', orb2: 'bg-indigo-500/15', orb3: 'bg-blue-400/20',
    link: 'rgba(201,149,18,0.28)', ring1: 'rgba(201,149,18,0.35)', ring2: 'rgba(58,95,163,0.35)',
    packet: '#f5cd5c', nodeHi: '#e8b52e', nodeLo: '#2750a6', dot: 'bg-blue-500/50 shadow-[0_0_10px_2px_rgba(232,181,46,0.55)]',
    glow: 'bg-blue-400/15',
  },
};

/**
 * variant="dark"  -> inside the dark hero
 * variant="light" -> whole-page layer (position: fixed, sits behind all sections)
 */
export default function HeroBackground({ variant = 'dark', fixed = false }) {
  const { nodes, links } = useMemo(buildNetwork, []);
  const t = TONES[variant];

  return (
    <div
      aria-hidden="true"
      className={`${fixed ? 'fixed -z-10' : 'absolute z-0'} inset-0 overflow-hidden pointer-events-none`}
    >
      {/* Drifting glow orbs */}
      <div className={`absolute -top-24 -left-24 h-96 w-96 rounded-full ${t.orb1} blur-3xl animate-drift motion-reduce:animate-none`} />
      <div
        className={`absolute -bottom-32 left-1/3 h-[28rem] w-[28rem] rounded-full ${t.orb2} blur-3xl animate-drift motion-reduce:animate-none`}
        style={{ animationDelay: '-9s', animationDirection: 'alternate-reverse' }}
      />
      <div
        className={`absolute top-1/4 right-0 h-80 w-80 rounded-full ${t.orb3} blur-3xl animate-drift motion-reduce:animate-none`}
        style={{ animationDelay: '-5s' }}
      />

      {/* Rising particles across the whole hero */}
      {Array.from({ length: 14 }, (_, i) => (
        <span
          key={i}
          className={`absolute bottom-0 h-1.5 w-1.5 rounded-full ${t.dot} animate-rise motion-reduce:animate-none`}
          style={{ left: `${(i * 7 + 5) % 100}%`, animationDuration: `${9 + (i % 5) * 3}s`, animationDelay: `${-(i * 1.7)}s` }}
        />
      ))}

      {/* Network globe (right side). Faded on mobile so text stays readable */}
      <div className="absolute top-[38%] -right-[25%] sm:-right-[12%] lg:-right-[6%] -translate-y-1/2 w-[min(130vw,980px)] aspect-square opacity-40 lg:opacity-100">
        {/* Slow breathing glow */}
        <div className={`absolute inset-[18%] rounded-full ${t.glow} blur-3xl animate-breathe motion-reduce:animate-none`} />

        {/* Outer orbit ring (clockwise) */}
        <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full animate-orbit-cw motion-reduce:animate-none">
          <ellipse cx="200" cy="200" rx="190" ry="105" transform="rotate(-24 200 200)"
            fill="none" stroke={t.ring1} strokeWidth="1.2" />
          <circle cx="200" cy="95" r="4" fill={t.nodeHi} className="animate-twinkle" />
          <circle cx="10" cy="200" r="3" fill={t.nodeLo} className="animate-twinkle" style={{ animationDelay: '-1.5s' }} />
        </svg>

        {/* Inner orbit ring (counter-clockwise) */}
        <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full animate-orbit-ccw motion-reduce:animate-none">
          <ellipse cx="200" cy="200" rx="165" ry="80" transform="rotate(32 200 200)"
            fill="none" stroke={t.ring2} strokeWidth="1.2" strokeDasharray="4 6" />
          <circle cx="335" cy="236" r="3.5" fill={t.nodeHi} className="animate-twinkle" style={{ animationDelay: '-0.8s' }} />
        </svg>

        {/* Rotating node sphere */}
        <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full animate-orbit-cw motion-reduce:animate-none" style={{ animationDuration: '140s' }}>
          <g stroke={t.link} strokeWidth="1">
            {links.map(([a, b], i) => (
              <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
            ))}
          </g>

          {/* "Data packets" travelling along some links */}
          <g stroke={t.packet} strokeWidth="1.6" strokeLinecap="round" fill="none">
            {links.filter((_, i) => i % 6 === 0).map(([a, b], i) => (
              <line
                key={i}
                x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                strokeDasharray="6 114"
                className="animate-packet motion-reduce:animate-none"
                style={{ animationDelay: `${-(i * 0.7)}s` }}
              />
            ))}
          </g>

          {nodes.map((n, i) => (
            <circle
              key={i}
              cx={n.x} cy={n.y} r={n.r}
              fill={n.z > 0.3 ? t.nodeHi : t.nodeLo}
              className="animate-twinkle motion-reduce:animate-none"
              style={{ animationDelay: `${n.delay}s` }}
            />
          ))}
        </svg>
      </div>

      {/* Floating channel chips (desktop only) */}
      {variant === 'dark' && (<div className="hidden lg:block">
        {CHANNELS.map((c) => (
          <span
            key={c.label}
            className={`absolute ${c.pos} animate-float-y motion-reduce:animate-none rounded-md border border-blue-400/25 bg-slate-900/60 px-2.5 py-1 font-mono text-[10px] tracking-[0.2em] text-blue-200/90 backdrop-blur-sm`}
            style={{ animationDelay: c.delay }}
          >
            {c.label}
          </span>
        ))}
      </div>)}

      {/* Fade left side so hero text stays readable */}
      {variant === 'dark' && <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/30 to-transparent lg:from-slate-950/60 lg:via-transparent" />}
    </div>
  );
}

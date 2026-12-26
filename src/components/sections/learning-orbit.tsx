"use client";

import { useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/cn";
import type { LearningTrack } from "@/types";

const rings = [
  { radius: 130, duration: 38, offset: -40 },
  { radius: 178, duration: 54, offset: 95 },
  { radius: 226, duration: 70, offset: 200 },
  { radius: 274, duration: 88, offset: 310 },
];

/** The degree sits in the middle; each current topic has its own orbit. */
export function LearningOrbit({ tracks }: { tracks: LearningTrack[] }) {
  const [activeId, setActiveId] = useState(tracks[0].id);

  return (
    <div className="mt-12 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      <Reveal className="mx-auto w-full max-w-[36rem]">
        <svg viewBox="0 0 600 600" className="w-full overflow-visible" aria-hidden>
          <defs>
            <radialGradient id="core" cx="0.7" cy="0.25" r="0.95">
              <stop offset="0" stopColor="#74d7ff" />
              <stop offset="0.4" stopColor="#2a93ff" />
              <stop offset="1" stopColor="#0a2342" />
            </radialGradient>
          </defs>
          {tracks.map((track, index) => {
            const { radius, duration, offset } = rings[index % rings.length];
            const active = track.id === activeId;
            return (
              <g key={track.id} transform={`rotate(${offset} 300 300)`}>
                <circle
                  cx="300"
                  cy="300"
                  r={radius}
                  fill="none"
                  strokeWidth={active ? 3 : 1}
                  className={cn(
                    "transition-all duration-500",
                    active ? "stroke-electric" : "stroke-line-strong",
                  )}
                />
                <g
                  className="origin-[300px_300px] motion-safe:animate-[spin_linear_infinite]"
                  style={{ animationDuration: `${duration}s` }}
                >
                  <circle
                    cx={300 + radius}
                    cy="300"
                    r={active ? 13 : 7}
                    className={cn(
                      "transition-all duration-500",
                      active ? "fill-ember" : "fill-muted",
                    )}
                  />
                </g>
              </g>
            );
          })}
          <circle cx="300" cy="300" r="88" fill="url(#core)" />
          <text
            x="300"
            y="315"
            textAnchor="middle"
            className="fill-void font-display text-[44px]"
          >
            BCA
          </text>
        </svg>
      </Reveal>

      <div>
        <Reveal>
          <h3 className="text-2xl font-semibold">Bachelor of Computer Applications</h3>
          <p className="mt-2 text-lg text-muted">
            The foundation. These are the subjects I&rsquo;m working on now.
          </p>
        </Reveal>
        <Reveal className="mt-8">
          <ul>
            {tracks.map(({ id, title, description }) => (
              <li key={id}>
                <button
                  type="button"
                  aria-pressed={id === activeId}
                  onClick={() => setActiveId(id)}
                  onPointerEnter={() => setActiveId(id)}
                  onFocus={() => setActiveId(id)}
                  className={cn(
                    "w-full border-l-2 py-4 pl-6 text-left transition-colors duration-500",
                    id === activeId ? "border-ember" : "border-line hover:border-line-strong",
                  )}
                >
                  <span className="block text-xl font-semibold">{title}</span>
                  <span className="mt-1 block text-muted">{description}</span>
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </div>
  );
}

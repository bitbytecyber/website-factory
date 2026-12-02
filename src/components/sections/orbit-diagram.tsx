"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { MOTION_OK_QUERY, motionTokens } from "@/config/motion";

gsap.registerPlugin(useGSAP);

type Body = { label: string; angle: number };
type Orbit = { radius: number; duration: number; direction: 1 | -1; bodies: Body[]; dashed?: boolean };

const CENTER = 300;

const orbits: Orbit[] = [
  {
    radius: 118,
    duration: motionTokens.duration.ambient,
    direction: 1,
    bodies: [
      { label: "Planner", angle: -40 },
      { label: "Memory", angle: 150 },
    ],
  },
  {
    radius: 192,
    duration: motionTokens.duration.ambient * 1.6,
    direction: -1,
    dashed: true,
    bodies: [
      { label: "Research", angle: 20 },
      { label: "Tools", angle: 135 },
      { label: "Review", angle: 250 },
    ],
  },
  {
    radius: 262,
    duration: motionTokens.duration.ambient * 2.4,
    direction: 1,
    bodies: [
      { label: "Human approval", angle: 75 },
      { label: "Systems of record", angle: 215 },
    ],
  },
];

function polar(radius: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: CENTER + radius * Math.cos(rad), y: CENTER + radius * Math.sin(rad) };
}

/**
 * Hero illustration: an orchestrator at the centre of a multi-agent "orrery".
 * Decorative (aria-hidden) — the same information is in the page copy.
 * Motion: slow ambient rotation via GSAP; disabled for prefers-reduced-motion.
 */
export function OrbitDiagram({ className }: { className?: string }) {
  const root = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK_QUERY, () => {
        gsap.from("[data-orbit-ring]", {
          scale: 0.85,
          opacity: 0,
          transformOrigin: "50% 50%",
          duration: 1.2,
          ease: motionTokens.ease.gsapOut,
          stagger: 0.12,
        });
        gsap.utils.toArray<SVGGElement>("[data-orbit]").forEach((group) => {
          const direction = Number(group.dataset.direction ?? 1);
          const duration = Number(group.dataset.duration ?? 40);
          gsap.to(group, {
            rotation: 360 * direction,
            svgOrigin: `${CENTER} ${CENTER}`,
            duration,
            ease: "none",
            repeat: -1,
          });
          // Keep labels upright while their orbit turns.
          gsap.to(group.querySelectorAll("[data-label]"), {
            rotation: -360 * direction,
            transformOrigin: "50% 50%",
            duration,
            ease: "none",
            repeat: -1,
          });
        });
        gsap.to("[data-core-pulse]", {
          scale: 1.5,
          opacity: 0,
          transformOrigin: "50% 50%",
          duration: 2.4,
          ease: "power1.out",
          repeat: -1,
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <svg
      ref={root}
      viewBox="0 0 600 600"
      aria-hidden="true"
      focusable="false"
      className={className}
      role="presentation"
    >
      <defs>
        <radialGradient id="orbit-fade" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--color-paper-deep)" stopOpacity="1" />
          <stop offset="100%" stopColor="var(--color-paper)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={CENTER} cy={CENTER} r="290" fill="url(#orbit-fade)" />

      {orbits.map((orbit) => (
        <circle
          key={orbit.radius}
          data-orbit-ring=""
          cx={CENTER}
          cy={CENTER}
          r={orbit.radius}
          fill="none"
          stroke="var(--color-ink)"
          strokeOpacity={0.28}
          strokeWidth={1}
          strokeDasharray={orbit.dashed ? "3 6" : undefined}
        />
      ))}

      {/* Crosshair guides */}
      <g stroke="var(--color-ink)" strokeOpacity={0.12} strokeWidth={1}>
        <line x1={CENTER} y1={20} x2={CENTER} y2={580} />
        <line x1={20} y1={CENTER} x2={580} y2={CENTER} />
      </g>

      {orbits.map((orbit) => (
        <g
          key={`bodies-${orbit.radius}`}
          data-orbit=""
          data-direction={orbit.direction}
          data-duration={orbit.duration}
        >
          {orbit.bodies.map((body) => {
            const p = polar(orbit.radius, body.angle);
            const labelWidth = body.label.length * 7.4 + 22;
            return (
              <g key={body.label}>
                <line
                  x1={CENTER}
                  y1={CENTER}
                  x2={p.x}
                  y2={p.y}
                  stroke="var(--color-signal)"
                  strokeOpacity={0.35}
                  strokeWidth={1}
                  strokeDasharray="1 5"
                />
                <circle cx={p.x} cy={p.y} r={6} fill="var(--color-ink)" />
                <circle cx={p.x} cy={p.y} r={11} fill="none" stroke="var(--color-ink)" strokeOpacity={0.3} />
                <g data-label="" style={{ transformBox: "fill-box" }}>
                  <rect
                    x={p.x - labelWidth / 2}
                    y={p.y + 16}
                    width={labelWidth}
                    height={24}
                    rx={3}
                    fill="var(--color-paper)"
                    stroke="var(--color-ink)"
                    strokeOpacity={0.2}
                  />
                  <text
                    x={p.x}
                    y={p.y + 32}
                    textAnchor="middle"
                    fill="var(--color-ink)"
                    style={{ font: "500 11px var(--font-mono)", letterSpacing: "0.04em" }}
                  >
                    {body.label.toUpperCase()}
                  </text>
                </g>
              </g>
            );
          })}
        </g>
      ))}

      {/* Core: the orchestrator */}
      <circle data-core-pulse="" cx={CENTER} cy={CENTER} r={44} fill="none" stroke="var(--color-signal)" />
      <circle cx={CENTER} cy={CENTER} r={44} fill="var(--color-signal)" />
      <text
        x={CENTER}
        y={CENTER + 4}
        textAnchor="middle"
        fill="var(--color-paper)"
        style={{ font: "600 10.5px var(--font-mono)", letterSpacing: "0.08em" }}
      >
        ORCHESTRATOR
      </text>
    </svg>
  );
}

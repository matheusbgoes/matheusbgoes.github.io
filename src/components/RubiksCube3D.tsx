import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Cubie {
  id: string;
  x: number;
  y: number;
  z: number;
  isTop: boolean;
  emeraldAccent: boolean;
}

const COORDS = [-1, 0, 1] as const;

const CUBIES: Cubie[] = [];
for (const x of COORDS) {
  for (const y of COORDS) {
    for (const z of COORDS) {
      if (x === 0 && y === 0 && z === 0) continue;
      CUBIES.push({
        id: `${x}_${y}_${z}`,
        x,
        y,
        z,
        isTop: y === -1,
        emeraldAccent:
          (x === 1 && y === -1 && z === 1) ||
          (x === -1 && y === 0 && z === 1) ||
          (x === 0 && y === 1 && z === -1),
      });
    }
  }
}

export function RubiksCube3D() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const cubeStageRef = useRef<HTMLDivElement | null>(null);
  const [pointerOffset, setPointerOffset] = useState({ rx: 0, ry: 0 });
  const [angle, setAngle] = useState({ rx: -24, ry: -34 });
  const [topTwist, setTopTwist] = useState(0);
  const [explodeFactor, setExplodeFactor] = useState(0);

  // Continuous smooth 3D rotation + gentle top-layer twist cycle
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = (now - start) / 1000;
      // Continuous slow orbital tumble + gentle wave
      const ry = -34 + t * 18;
      const rx = -24 + Math.sin(t * 0.7) * 9;
      // Smooth periodic 90deg twist and return on top slice
      const cycle = (t % 7) / 7;
      let twist = 0;
      if (cycle > 0.25 && cycle < 0.45) {
        const p = (cycle - 0.25) / 0.2;
        twist = 90 * (0.5 - 0.5 * Math.cos(Math.PI * p));
      } else if (cycle >= 0.45 && cycle < 0.75) {
        twist = 90;
      } else if (cycle >= 0.75 && cycle < 0.95) {
        const p = (cycle - 0.75) / 0.2;
        twist = 90 * (1 - (0.5 - 0.5 * Math.cos(Math.PI * p)));
      }

      setAngle({ rx, ry });
      setTopTwist(twist);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  // Expand cubies gracefully outward on scroll from Hero -> About
  useEffect(() => {
    const ctx = gsap.context(() => {
      const state = { explode: 0 };
      gsap.to(state, {
        explode: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
          onUpdate: () => {
            setExplodeFactor(state.explode < 0.015 ? 0 : state.explode);
          },
        },
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerOffset({ rx: -ny * 22, ry: nx * 26 });
  }

  function handlePointerLeave() {
    setPointerOffset({ rx: 0, ry: 0 });
  }

  const size = 48; // px per cubie
  const gap = 3.5; // crisp spacing revealing emerald inner core seams
  const step = size + gap + explodeFactor * 38;
  const half = size / 2;

  return (
    <div
      id="hero-cube-anchor"
      ref={wrapperRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto flex h-[320px] w-[320px] sm:h-[370px] sm:w-[370px] items-center justify-center select-none cursor-grab active:cursor-grabbing"
      style={{ perspective: "1050px" }}
      aria-hidden="true"
    >
      {/* Subtle soft emerald radial glow beneath the floating cube */}
      <div
        className="pointer-events-none absolute h-56 w-56 rounded-full bg-emerald-200/25 blur-3xl transition-opacity duration-300"
        style={{ opacity: 0.9 - explodeFactor * 0.6 }}
      />

      <div
        ref={cubeStageRef}
        className="relative"
        style={{
          width: 0,
          height: 0,
          transformStyle: "preserve-3d",
          transform: `rotateX(${angle.rx + pointerOffset.rx}deg) rotateY(${angle.ry + pointerOffset.ry + explodeFactor * 42}deg) scale(${1 - explodeFactor * 0.14})`,
        }}
      >
        {CUBIES.map((c) => {
          const rad = c.isTop ? (topTwist * Math.PI) / 180 : 0;
          const rx = c.x * Math.cos(rad) - c.z * Math.sin(rad);
          const rz = c.x * Math.sin(rad) + c.z * Math.cos(rad);
          const tx = rx * step;
          const ty = c.y * step - (c.isTop ? explodeFactor * 16 : 0);
          const tz = rz * step;

          const borderColor = c.emeraldAccent ? "#10B981" : "#1A1A1A";
          const faceBg = c.emeraldAccent ? "#ECFDF5" : "#FFFFFF";
          const innerBg = "#D1FAE5";

          const faceBase: React.CSSProperties = {
            position: "absolute",
            width: `${size}px`,
            height: `${size}px`,
            left: `${-half}px`,
            top: `${-half}px`,
            borderRadius: "7px",
            border: `1.6px solid ${borderColor}`,
            backfaceVisibility: "visible",
            boxSizing: "border-box",
            opacity: Math.max(0.2, 1 - explodeFactor * 0.75),
          };

          return (
            <div
              key={c.id}
              style={{
                position: "absolute",
                transformStyle: "preserve-3d",
                transform: `translate3d(${tx}px, ${ty}px, ${tz}px) rotateY(${c.isTop ? topTwist : 0}deg)`,
              }}
            >
              {/* Front */}
              <div
                style={{
                  ...faceBase,
                  backgroundColor: c.z === 1 ? faceBg : innerBg,
                  transform: `translateZ(${half}px)`,
                }}
              />
              {/* Back */}
              <div
                style={{
                  ...faceBase,
                  backgroundColor: c.z === -1 ? faceBg : innerBg,
                  transform: `rotateY(180deg) translateZ(${half}px)`,
                }}
              />
              {/* Right */}
              <div
                style={{
                  ...faceBase,
                  backgroundColor: c.x === 1 ? faceBg : innerBg,
                  transform: `rotateY(90deg) translateZ(${half}px)`,
                }}
              />
              {/* Left */}
              <div
                style={{
                  ...faceBase,
                  backgroundColor: c.x === -1 ? faceBg : innerBg,
                  transform: `rotateY(-90deg) translateZ(${half}px)`,
                }}
              />
              {/* Top */}
              <div
                style={{
                  ...faceBase,
                  backgroundColor: c.y === -1 ? faceBg : innerBg,
                  transform: `rotateX(90deg) translateZ(${half}px)`,
                }}
              />
              {/* Bottom */}
              <div
                style={{
                  ...faceBase,
                  backgroundColor: c.y === 1 ? faceBg : innerBg,
                  transform: `rotateX(-90deg) translateZ(${half}px)`,
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

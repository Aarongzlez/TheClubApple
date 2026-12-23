"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { ActionBar } from "@/components/action-bar";
import { stops } from "@/lib/club";
import { clubMinutes } from "@/lib/hours";
import { useSectionAt } from "@/lib/use-section-at";

const LENS_MAP_SIZE = { width: 112, height: 56 };

const everyMinute = (notify: () => void) => {
  const timer = setInterval(notify, 60_000);
  return () => clearInterval(timer);
};

/** Stops are evenly spaced, so the clock is interpolated between them. Returns 0 to 1, or null overnight. */
function dialPosition(minutes: number) {
  const next = stops.findIndex((stop) => stop.minutes >= minutes);
  if (next === -1) return null;
  if (next === 0) return minutes === stops[0].minutes ? 0.5 / stops.length : null;
  const from = stops[next - 1].minutes;
  const progress = (minutes - from) / (stops[next].minutes - from);
  return (next - 0.5 + progress) / stops.length;
}

/** Displacement map for the lens: neutral in the middle, bending the backdrop inward near the rim. */
function drawLensMap() {
  const { width, height } = LENS_MAP_SIZE;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return null;
  const image = context.createImageData(width, height);
  const radius = height / 2;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const nearestX = Math.min(Math.max(x, radius), width - radius);
      const dx = (x - nearestX) / radius;
      const dy = (y - radius) / radius;
      const distance = Math.min(Math.hypot(dx, dy), 1);
      const bend = distance ** 4;
      const at = (y * width + x) * 4;
      image.data[at] = 128 - dx * bend * 127;
      image.data[at + 1] = 128 - dy * bend * 127;
      image.data[at + 2] = 128;
      image.data[at + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  return canvas.toDataURL();
}

// Only Chromium paints SVG filters inside backdrop-filter. Firefox accepts the value and paints nothing.
function canRefract() {
  const brands = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands;
  return (
    Boolean(brands?.some(({ brand }) => brand === "Chromium")) &&
    matchMedia("(pointer: fine)").matches &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !matchMedia("(prefers-reduced-transparency: reduce)").matches
  );
}

export function DayDial() {
  const { scene: active, tone } = useSectionAt(60);
  const map = useRef<SVGFEImageElement>(null);
  const minutes = useSyncExternalStore(everyMinute, () => clubMinutes(new Date()), () => null);

  useEffect(() => {
    if (!canRefract()) return;
    const url = drawLensMap();
    if (!url || !map.current) return;
    map.current.setAttribute("href", url);
    document.documentElement.dataset.lens = "on";
    return () => {
      delete document.documentElement.dataset.lens;
    };
  }, []);

  const index = stops.findIndex((stop) => stop.id === active);
  const now = minutes === null ? null : dialPosition(minutes);

  return (
    <div className="bottom-bar" data-tone={tone} data-in-scene={index >= 0} data-past-scenes={active === "after"}>
      <svg aria-hidden="true" className="lens-filter">
        <filter
          id="dial-lens"
          x="0"
          y="0"
          width={LENS_MAP_SIZE.width}
          height={LENS_MAP_SIZE.height}
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            ref={map}
            x="0"
            y="0"
            width={LENS_MAP_SIZE.width}
            height={LENS_MAP_SIZE.height}
            preserveAspectRatio="none"
            result="map"
          />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="34" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <nav className="dial glass" aria-label="A day at the club">
        <span className="dial-ruler" aria-hidden="true" />
        {now !== null && <span className="dial-now" aria-hidden="true" style={{ left: `${now * 100}%` }} />}
        <span
          className="dial-lens"
          aria-hidden="true"
          data-visible={index >= 0}
          style={{ transform: `translateX(${Math.max(index, 0) * 100}%)` }}
        >
          <span />
        </span>
        <ol>
          {stops.map((stop) => (
            <li key={stop.id}>
              <a href={`#scene-${stop.id}`} aria-current={stop.id === active ? "location" : undefined}>
                {stop.label}
                <span className="dial-period"> {stop.period}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <ActionBar />
    </div>
  );
}

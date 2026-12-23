"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Tone } from "@/lib/club";

type Section = { scene: string | null; tone: Tone };

/** The `[data-tone]` section crossing a horizontal line, given as a percentage of viewport height. */
export function useSectionAt(linePercent: number): Section {
  const pathname = usePathname();
  const [section, setSection] = useState<Section>({ scene: null, tone: "night" });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.findLast((entry) => entry.isIntersecting);
        if (!hit) return;
        const { scene, tone } = (hit.target as HTMLElement).dataset;
        setSection({ scene: scene ?? null, tone: tone === "day" ? "day" : "night" });
      },
      { rootMargin: `-${linePercent}% 0px -${99 - linePercent}% 0px` },
    );
    document.querySelectorAll("main [data-tone], footer[data-tone]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [linePercent, pathname]);

  return section;
}

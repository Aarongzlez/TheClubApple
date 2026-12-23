"use client";

import { ActionBar } from "@/components/action-bar";
import { useSectionAt } from "@/lib/use-section-at";

/** Bottom bar of the inner pages. It follows the tone of the section behind it. */
export function PageBar() {
  const { tone } = useSectionAt(92);
  return (
    <div className="bottom-bar" data-tone={tone}>
      <ActionBar />
    </div>
  );
}

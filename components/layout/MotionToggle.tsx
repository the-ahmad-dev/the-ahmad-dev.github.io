"use client";

import { Pause, Play } from "lucide-react";
import { useSyncExternalStore } from "react";
import { MOTION_STORAGE_KEY, type MotionPreference } from "@/lib/motion";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] });
  return () => observer.disconnect();
}

const getSnapshot = (): MotionPreference =>
  document.documentElement.getAttribute("data-motion") === "off" ? "off" : "on";

/** The server renders the "on" state; the client corrects after hydration. */
const getServerSnapshot = (): MotionPreference => "on";

/**
 * Pauses or resumes the recurring ambient animation in the illustrations. The choice is stored.
 * Visitors who prefer reduced motion start paused and can switch it on here.
 */
export function MotionToggle() {
  const motion = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const on = motion === "on";

  function toggle() {
    const next: MotionPreference = on ? "off" : "on";
    document.documentElement.setAttribute("data-motion", next);
    try {
      window.localStorage.setItem(MOTION_STORAGE_KEY, next);
    } catch {
      /* storage unavailable: the choice applies for this visit only */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={!on}
      aria-label="Pause ambient animation"
      title={on ? "Pause ambient animation" : "Resume ambient animation"}
      className="text-muted hover:bg-raised hover:text-fg motion-toggle inline-grid size-10 place-items-center rounded-md transition-colors"
    >
      {on ? (
        <Pause aria-hidden="true" className="size-[18px]" strokeWidth={1.75} />
      ) : (
        <Play aria-hidden="true" className="size-[18px]" strokeWidth={1.75} />
      )}
    </button>
  );
}

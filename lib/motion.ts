export const MOTION_STORAGE_KEY = "motion";

export type MotionPreference = "on" | "off";

/**
 * Blocking script inlined in <head>, after the theme script. It sets `data-motion` on <html> before
 * first paint: the stored choice, otherwise "on", or "off" for visitors who prefer reduced motion.
 * Ambient animation runs only when `data-motion="on"`, so it never starts for someone who has
 * asked for less motion until they explicitly enable it. Without JavaScript the attribute is
 * absent and nothing animates.
 */
export const motionInitScript = `(function(){try{var m=null;try{m=localStorage.getItem("${MOTION_STORAGE_KEY}")}catch(e){}if(m!=="on"&&m!=="off"){m=window.matchMedia("(prefers-reduced-motion: reduce)").matches?"off":"on"}document.documentElement.setAttribute("data-motion",m)}catch(e){}})();`;

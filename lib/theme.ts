export const THEME_STORAGE_KEY = "theme";

export type Theme = "light" | "dark";

/**
 * Blocking script inlined in <head>. It resolves the theme before first paint
 * (stored choice, otherwise the system preference) so there is no visible flash
 * and the server HTML never disagrees with the first client render.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})();`;

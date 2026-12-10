/** Clé de stockage du thème choisi (« light » ou « dark »), comme dans in-seach. */
export const THEME_STORAGE_KEY = "theme";

/**
 * Script exécuté avant l'affichage : pose la classe du thème sur <html> pour éviter
 * un flash clair en mode sombre. Thème par défaut : clair ; le choix du visiteur est mémorisé.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");var d=document.documentElement;d.classList.remove("light","dark");d.classList.add(t==="dark"?"dark":"light");}catch(e){}})();`;

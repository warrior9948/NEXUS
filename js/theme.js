
/* ==========================================
   NEXUS THEME ENGINE
   Version: 0.2.1
========================================== */

import StorageEngine from "./storage.js";

const ThemeEngine = {

    currentTheme: "dark",

    // Initialize theme
    initialize() {

        const savedTheme = StorageEngine.get(
            "theme",
            "dark"
        );

        this.apply(savedTheme, false);

        console.log("NEXUS Theme Engine initialized.");

    },

    // Apply theme
    apply(theme, save = true) {

        if (theme !== "dark" && theme !== "light") {
            theme = "dark";
        }

        this.currentTheme = theme;

        document.body.classList.toggle(
            "light-theme",
            theme === "light"
        );

        if (save) {
            StorageEngine.set("theme", theme);
        }

        return this.currentTheme;

    },

    // Switch between themes
    toggle() {

        const nextTheme =
            this.currentTheme === "dark"
                ? "light"
                : "dark";

        return this.apply(nextTheme);

    },

    // Get active theme
    getCurrentTheme() {

        return this.currentTheme;

    }

};

export default ThemeEngine;

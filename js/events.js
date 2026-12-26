
/* ==========================================
   NEXUS EVENT ENGINE
   Version: 0.2.1
========================================== */

import Router from "./router.js";
import ThemeEngine from "./theme.js";

const EventEngine = {

    initialized: false,

    initialize() {

        // Prevent duplicate event listeners
        if (this.initialized) {
            return;
        }

        // Navigation buttons
        document.querySelectorAll("[data-view]").forEach(button => {

            button.addEventListener("click", () => {

                Router.navigate(button.dataset.view);

            });

        });

        // Module-opening buttons
        document.querySelectorAll("[data-open]").forEach(button => {

            button.addEventListener("click", () => {

                Router.navigate(button.dataset.open);

            });

        });

        // Theme controls
        document.querySelectorAll(
            "#theme-toggle, #settings-theme"
        ).forEach(button => {

            button.addEventListener("click", () => {

                ThemeEngine.toggle();

            });

        });

        this.initialized = true;

        console.log("NEXUS Event Engine initialized.");

    }

};

export default EventEngine;

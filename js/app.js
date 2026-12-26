
/* ==========================================
   NEXUS APPLICATION CONTROLLER
   Version: 0.2.1
========================================== */

import { NEXUS_CONFIG } from "./config.js";

import StorageEngine from "./storage.js";
import Router from "./router.js";
import ClockEngine from "./clock.js";
import ThemeEngine from "./theme.js";
import EventEngine from "./events.js";

const NexusCore = {

    initialized: false,

    // Start NEXUS
    initialize() {

        if (this.initialized) {
            return;
        }

        console.log("--------------------------------");
        console.log("NEXUS INITIALIZING...");
        console.log("--------------------------------");

        // Apply saved theme
        ThemeEngine.initialize();

        // Start live clock
        ClockEngine.start();

        // Initialize navigation
        Router.initialize();

        // Connect interface events
        EventEngine.initialize();

        this.initialized = true;

        console.log("--------------------------------");
        console.log(NEXUS_CONFIG.name + " ONLINE");
        console.log("Version:", NEXUS_CONFIG.version);
        console.log("Active module:", Router.getCurrentView());
        console.log("--------------------------------");

    },

    // System information
    getSystemInfo() {

        return {

            name: NEXUS_CONFIG.name,

            version: NEXUS_CONFIG.version,

            status: NEXUS_CONFIG.status,

            currentView: Router.getCurrentView(),

            theme: ThemeEngine.getCurrentTheme(),

            storageAvailable: typeof localStorage !== "undefined"

        };

    }

};

// Start after the document is ready
if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", () => {

        NexusCore.initialize();

    });

} else {

    NexusCore.initialize();

}

export default NexusCore;

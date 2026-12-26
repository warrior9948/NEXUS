
/* ==========================================
   NEXUS DESKTOP INTERFACE ENGINE
   Version: 0.5.0
========================================== */

import InterfaceSettings from "./settings.js";

const DesktopInterface = {

    initialized: false,

    settings: {

        keyboardControls: true,
        mouseControls: true,
        multiPanel: true,
        floatingWindows: true,
        expandedWorkspace: true

    },

    // Load saved preferences
    loadSettings() {

        const saved = InterfaceSettings.getAll();

        this.settings.keyboardControls =
            saved.keyboardControls;

        this.settings.mouseControls =
            saved.mouseControls;

        this.settings.floatingWindows =
            saved.floatingWindows;

        this.settings.expandedWorkspace =
            saved.expandedWorkspace;

        this.applySettings();

    },

    // Apply desktop settings
    applySettings() {

        const root = document.documentElement;

        root.dataset.desktopLayout = "enabled";

        root.dataset.keyboardControls =
            this.settings.keyboardControls
                ? "enabled"
                : "disabled";

        root.dataset.mouseControls =
            this.settings.mouseControls
                ? "enabled"
                : "disabled";

        root.dataset.multiPanel =
            this.settings.multiPanel
                ? "enabled"
                : "disabled";

        root.dataset.floatingWindows =
            this.settings.floatingWindows
                ? "enabled"
                : "disabled";

        root.dataset.expandedWorkspace =
            this.settings.expandedWorkspace
                ? "enabled"
                : "disabled";

    },

    // Detect keyboard and mouse availability
    detectInput() {

        return {

            keyboard: true,

            mouse:
                window.matchMedia(
                    "(pointer: fine)"
                ).matches,

            touch:
                navigator.maxTouchPoints > 0

        };

    },

    // Initialize desktop interface
    initialize() {

        if (this.initialized) {
            return true;
        }

        this.loadSettings();

        const input = this.detectInput();

        console.log(
            "NEXUS Desktop Input:",
            input
        );

        this.initialized = true;

        console.log(
            "NEXUS Desktop Interface Online"
        );

        return true;

    },

    // Update desktop setting
    setSetting(name, value) {

        if (
            !Object.prototype.hasOwnProperty.call(
                this.settings,
                name
            )
        ) {
            return false;
        }

        if (typeof value !== "boolean") {
            return false;
        }

        const centralNames = {

            keyboardControls: "keyboardControls",

            mouseControls: "mouseControls",

            floatingWindows: "floatingWindows",

            expandedWorkspace: "expandedWorkspace"

        };

        const centralName = centralNames[name];

        // Save centrally managed preferences
        if (centralName) {

            return InterfaceSettings.set(
                centralName,
                value
            );

        }

        // Multi-panel remains local for now
        this.settings[name] = value;

        this.applySettings();

        return true;

    },

    // Get current settings
    getSettings() {

        return { ...this.settings };

    },

    // Shut down desktop interface
    destroy() {

        const root = document.documentElement;

        delete root.dataset.desktopLayout;
        delete root.dataset.keyboardControls;
        delete root.dataset.mouseControls;
        delete root.dataset.multiPanel;
        delete root.dataset.floatingWindows;
        delete root.dataset.expandedWorkspace;

        this.initialized = false;

        console.log(
            "NEXUS Desktop Interface Offline"
        );

    }

};

export default DesktopInterface;

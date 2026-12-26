
/* ==========================================
   NEXUS MOBILE INTERFACE ENGINE
   Version: 0.5.0
========================================== */

import InterfaceSettings from "./settings.js";

const MobileInterface = {

    initialized: false,

    settings: {

        touchControls: true,
        compactLayout: true,
        bottomNavigation: true,
        swipeNavigation: true

    },

    // Load saved preferences
    loadSettings() {

        const saved = InterfaceSettings.getAll();

        this.settings.touchControls =
            saved.touchControls;

        this.settings.compactLayout =
            saved.compactLayout;

        this.settings.swipeNavigation =
            saved.gestures;

        this.applySettings();

    },

    // Apply mobile interface settings
    applySettings() {

        const root = document.documentElement;

        root.dataset.mobileLayout = "enabled";

        root.dataset.touchControls =
            this.settings.touchControls
                ? "enabled"
                : "disabled";

        root.dataset.compactLayout =
            this.settings.compactLayout
                ? "enabled"
                : "disabled";

        root.dataset.bottomNavigation =
            this.settings.bottomNavigation
                ? "enabled"
                : "disabled";

        root.dataset.swipeNavigation =
            this.settings.swipeNavigation
                ? "enabled"
                : "disabled";

    },

    // Check touch support
    supportsTouch() {

        return (
            navigator.maxTouchPoints > 0 ||
            "ontouchstart" in window
        );

    },

    // Initialize mobile interface
    initialize() {

        if (this.initialized) {
            return true;
        }

        this.loadSettings();

        if (!this.supportsTouch()) {

            console.warn(
                "NEXUS: Touch input unavailable."
            );

        }

        this.initialized = true;

        console.log(
            "NEXUS Mobile Interface Online"
        );

        return true;

    },

    // Update mobile setting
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

            touchControls: "touchControls",

            compactLayout: "compactLayout",

            swipeNavigation: "gestures"

        };

        const centralName = centralNames[name];

        // Save centrally managed preferences
        if (centralName) {

            return InterfaceSettings.set(
                centralName,
                value
            );

        }

        // Bottom navigation remains local for now
        this.settings[name] = value;

        this.applySettings();

        return true;

    },

    // Get current settings
    getSettings() {

        return { ...this.settings };

    },

    // Shut down mobile interface
    destroy() {

        const root = document.documentElement;

        delete root.dataset.mobileLayout;
        delete root.dataset.touchControls;
        delete root.dataset.compactLayout;
        delete root.dataset.bottomNavigation;
        delete root.dataset.swipeNavigation;

        this.initialized = false;

        console.log(
            "NEXUS Mobile Interface Offline"
        );

    }

};

export default MobileInterface;

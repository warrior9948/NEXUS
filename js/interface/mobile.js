
/* ==========================================
   NEXUS MOBILE INTERFACE ENGINE
   Version: 0.6.0
========================================== */

import InterfaceSettings from "./settings.js";

const MobileInterface = {

    initialized: false,

    settingsUnsubscribe: null,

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

        this.settings.bottomNavigation =
            saved.bottomNavigation;

        this.settings.swipeNavigation =
            saved.gestures;

        this.applySettings();

    },

    // Subscribe to central settings
    subscribeToSettings() {

        if (this.settingsUnsubscribe) {

            this.settingsUnsubscribe();

            this.settingsUnsubscribe = null;

        }

        this.settingsUnsubscribe =
            InterfaceSettings.onChange((change) => {

                const settingMap = {

                    touchControls: "touchControls",

                    compactLayout: "compactLayout",

                    bottomNavigation: "bottomNavigation",

                    gestures: "swipeNavigation"

                };

                const localName =
                    settingMap[change.name];

                if (!localName) {
                    return;
                }

                this.settings[localName] =
                    change.value;

                this.applySettings();

            });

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

        this.subscribeToSettings();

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

            bottomNavigation: "bottomNavigation",

            swipeNavigation: "gestures"

        };

        const centralName = centralNames[name];

        if (centralName) {

            return InterfaceSettings.set(
                centralName,
                value
            );

        }

        return false;

    },

    // Get current settings
    getSettings() {

        return { ...this.settings };

    },

    // Shut down mobile interface
    destroy() {

        if (this.settingsUnsubscribe) {

            this.settingsUnsubscribe();

            this.settingsUnsubscribe = null;

        }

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

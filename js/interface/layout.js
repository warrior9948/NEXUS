
/* ==========================================
   NEXUS RESPONSIVE LAYOUT ENGINE
   Version: 0.5.0
========================================== */

import InterfaceSettings from "./settings.js";

const LayoutEngine = {

    initialized: false,

    currentLayout: null,

    resizeHandler: null,

    settingsUnsubscribe: null,

    breakpoints: {
        mobile: 600,
        tablet: 1024,
        desktop: 1440
    },

    settings: {
        compactLayout: true,
        expandedWorkspace: true
    },

    // Load saved preferences
    loadSettings() {

        const saved = InterfaceSettings.getAll();

        this.settings.compactLayout =
            saved.compactLayout;

        this.settings.expandedWorkspace =
            saved.expandedWorkspace;

        this.applyLayout();

    },

    // Subscribe to central settings
    subscribeToSettings() {

        if (this.settingsUnsubscribe) {

            this.settingsUnsubscribe();

            this.settingsUnsubscribe = null;

        }

        this.settingsUnsubscribe =
            InterfaceSettings.onChange((change) => {

                const validNames = [
                    "compactLayout",
                    "expandedWorkspace"
                ];

                if (!validNames.includes(change.name)) {
                    return;
                }

                this.settings[change.name] = change.value;

                this.applyLayout();

            });

    },

    // Detect screen dimensions
    getScreen() {

        return {

            width: window.innerWidth,

            height: window.innerHeight,

            orientation:
                window.innerWidth >= window.innerHeight
                    ? "landscape"
                    : "portrait"

        };

    },

    // Select layout based on screen width
    detectLayout() {

        const width = window.innerWidth;

        if (width <= this.breakpoints.mobile) {
            return "mobile";
        }

        if (width <= this.breakpoints.tablet) {
            return "tablet";
        }

        return "desktop";

    },

    // Apply layout
    applyLayout() {

        const root = document.documentElement;

        const layout = this.detectLayout();

        const screen = this.getScreen();

        root.classList.remove(
            "layout-mobile",
            "layout-tablet",
            "layout-desktop",
            "orientation-portrait",
            "orientation-landscape"
        );

        root.classList.add(
            `layout-${layout}`,
            `orientation-${screen.orientation}`
        );

        root.dataset.layout = layout;

        root.dataset.orientation = screen.orientation;

        root.dataset.compactLayout =
            this.settings.compactLayout
                ? "enabled"
                : "disabled";

        root.dataset.expandedWorkspace =
            this.settings.expandedWorkspace
                ? "enabled"
                : "disabled";

        this.currentLayout = layout;

        return {
            layout,
            screen
        };

    },

    // Initialize engine
    initialize() {

        if (this.initialized) {
            return this.currentLayout;
        }

        this.loadSettings();

        // Handle screen resizing
        this.resizeHandler = () => {
            this.applyLayout();
        };

        window.addEventListener(
            "resize",
            this.resizeHandler
        );

        // Listen for central preference changes
        this.subscribeToSettings();

        this.initialized = true;

        console.log(
            "NEXUS Layout Engine Online:",
            this.currentLayout
        );

        return this.currentLayout;

    },

    // Get current layout
    getLayout() {

        return this.currentLayout ||
            this.detectLayout();

    },

    // Get screen information
    getScreenInfo() {

        return this.getScreen();

    },

    // Update breakpoints
    setBreakpoints(settings) {

        if (
            !settings ||
            typeof settings !== "object"
        ) {
            return false;
        }

        const updated = {
            ...this.breakpoints
        };

        Object.keys(settings).forEach(key => {

            if (
                Object.prototype.hasOwnProperty.call(
                    updated,
                    key
                ) &&
                Number.isFinite(settings[key]) &&
                settings[key] > 0
            ) {

                updated[key] = settings[key];

            }

        });

        if (
            updated.mobile >= updated.tablet ||
            updated.tablet >= updated.desktop
        ) {

            console.warn(
                "NEXUS: Invalid breakpoint order."
            );

            return false;

        }

        this.breakpoints = updated;

        if (this.initialized) {
            this.applyLayout();
        }

        return true;

    },

    // Update layout preferences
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

        return InterfaceSettings.set(
            name,
            value
        );

    },

    // Get current settings
    getSettings() {

        return { ...this.settings };

    },

    // Shut down engine
    destroy() {

        // Remove resize listener
        if (this.resizeHandler) {

            window.removeEventListener(
                "resize",
                this.resizeHandler
            );

            this.resizeHandler = null;

        }

        // Remove settings subscription
        if (this.settingsUnsubscribe) {

            this.settingsUnsubscribe();

            this.settingsUnsubscribe = null;

        }

        const root = document.documentElement;

        root.classList.remove(
            "layout-mobile",
            "layout-tablet",
            "layout-desktop",
            "orientation-portrait",
            "orientation-landscape"
        );

        delete root.dataset.layout;
        delete root.dataset.orientation;
        delete root.dataset.compactLayout;
        delete root.dataset.expandedWorkspace;

        this.currentLayout = null;

        this.initialized = false;

        console.log(
            "NEXUS Layout Engine Offline"
        );

    }

};

export default LayoutEngine;

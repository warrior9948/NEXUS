
/* ==========================================
   NEXUS MOBILE INTERFACE ENGINE
   Version: 0.4.1
========================================== */

const MobileInterface = {

    initialized: false,

    settings: {
        touchControls: true,
        compactLayout: true,
        bottomNavigation: true,
        swipeNavigation: true
    },

    // Apply mobile interface settings
    applySettings() {

        const root = document.documentElement;

        root.dataset.mobileLayout = "enabled";

        root.dataset.touchControls =
            this.settings.touchControls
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

    // Detect touch capability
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

        this.applySettings();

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

    // Update a mobile setting
    setSetting(name, value) {

        if (
            !Object.prototype.hasOwnProperty.call(
                this.settings,
                name
            )
        ) {
            return false;
        }

        this.settings[name] = Boolean(value);

        this.applySettings();

        return true;

    },

    // Read mobile settings
    getSettings() {

        return { ...this.settings };

    },

    // Shut down mobile interface
    destroy() {

        const root = document.documentElement;

        delete root.dataset.mobileLayout;
        delete root.dataset.touchControls;
        delete root.dataset.bottomNavigation;
        delete root.dataset.swipeNavigation;

        this.initialized = false;

        console.log(
            "NEXUS Mobile Interface Offline"
        );

    }

};

export default MobileInterface;

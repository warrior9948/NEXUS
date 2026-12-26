
/* ==========================================
   NEXUS DESKTOP INTERFACE ENGINE
   Version: 0.4.2
========================================== */

const DesktopInterface = {

    initialized: false,

    settings: {
        keyboardControls: true,
        mouseControls: true,
        multiPanel: true,
        floatingWindows: true,
        expandedWorkspace: true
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

        this.applySettings();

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

        this.settings[name] = Boolean(value);

        this.applySettings();

        return true;

    },

    // Get desktop settings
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

        this.initialized = false;

        console.log(
            "NEXUS Desktop Interface Offline"
        );

    }

};

export default DesktopInterface;

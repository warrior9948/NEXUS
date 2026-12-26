
/* ==========================================
   NEXUS ADAPTIVE INTERACTION ENGINE
   Version: 0.4.4
========================================== */

const InteractionEngine = {

    initialized: false,

    inputMode: "unknown",

    settings: {
        touch: true,
        mouse: true,
        keyboard: true,
        gestures: true,
        shortcuts: true,
        contextMenu: true
    },

    callbacks: [],

    // Detect available input methods
    detectInputs() {

        return {
            touch: navigator.maxTouchPoints > 0,

            mouse: window.matchMedia(
                "(pointer: fine)"
            ).matches,

            keyboard: true
        };

    },

    // Detect primary interaction mode
    detectMode() {

        const inputs = this.detectInputs();

        if (inputs.touch && !inputs.mouse) {
            return "touch";
        }

        if (inputs.mouse) {
            return "mouse";
        }

        return "keyboard";

    },

    // Apply interaction settings
    applySettings() {

        const root = document.documentElement;

        Object.keys(this.settings).forEach(key => {

            root.dataset[key] =
                this.settings[key]
                    ? "enabled"
                    : "disabled";

        });

        root.dataset.inputMode = this.inputMode;

    },

    // Register an interaction callback
    on(eventName, callback) {

        if (
            typeof eventName !== "string" ||
            typeof callback !== "function"
        ) {
            return false;
        }

        this.callbacks.push({
            eventName,
            callback
        });

        return true;

    },

    // Dispatch an interaction event
    emit(eventName, data = {}) {

        this.callbacks.forEach(item => {

            if (item.eventName === eventName) {

                try {

                    item.callback(data);

                } catch (error) {

                    console.error(
                        "NEXUS Interaction Error:",
                        error
                    );

                }

            }

        });

    },

    // Update a setting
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

    // Get current settings
    getSettings() {

        return { ...this.settings };

    },

    // Initialize interaction engine
    initialize() {

        if (this.initialized) {
            return this.inputMode;
        }

        this.inputMode = this.detectMode();

        this.applySettings();

        this.initialized = true;

        console.log(
            "NEXUS Interaction Engine Online:",
            this.inputMode
        );

        this.emit("initialized", {
            mode: this.inputMode,
            inputs: this.detectInputs()
        });

        return this.inputMode;

    },

    // Shut down engine
    destroy() {

        this.callbacks = [];

        const root = document.documentElement;

        Object.keys(this.settings).forEach(key => {
            delete root.dataset[key];
        });

        delete root.dataset.inputMode;

        this.initialized = false;
        this.inputMode = "unknown";

        console.log(
            "NEXUS Interaction Engine Offline"
        );

    }

};

export default InteractionEngine;

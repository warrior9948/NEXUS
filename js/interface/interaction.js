
/* ==========================================
   NEXUS ADAPTIVE INTERACTION ENGINE
   Version: 0.5.1
========================================== */

import InterfaceSettings from "./settings.js";

const InteractionEngine = {

    initialized: false,

    inputMode: "unknown",

    settingsUnsubscribe: null,

    settings: {

        touch: true,
        mouse: true,
        keyboard: true,
        gestures: true,
        shortcuts: true,
        contextMenu: true

    },

    callbacks: [],

    // Load central preferences
    loadSettings() {

        const saved = InterfaceSettings.getAll();

        this.settings.touch = saved.touchControls;
        this.settings.mouse = saved.mouseControls;
        this.settings.keyboard = saved.keyboardControls;
        this.settings.gestures = saved.gestures;

        this.applySettings();

    },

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

        root.dataset.touchControls =
            this.settings.touch ? "enabled" : "disabled";

        root.dataset.mouseControls =
            this.settings.mouse ? "enabled" : "disabled";

        root.dataset.keyboardControls =
            this.settings.keyboard ? "enabled" : "disabled";

        root.dataset.gestures =
            this.settings.gestures ? "enabled" : "disabled";

        root.dataset.shortcuts =
            this.settings.shortcuts ? "enabled" : "disabled";

        root.dataset.contextMenu =
            this.settings.contextMenu ? "enabled" : "disabled";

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

        if (typeof value !== "boolean") {
            return false;
        }

        const centralNames = {

            touch: "touchControls",
            mouse: "mouseControls",
            keyboard: "keyboardControls",
            gestures: "gestures"

        };

        const centralName = centralNames[name];

        if (centralName) {

            return InterfaceSettings.set(
                centralName,
                value
            );

        }

        this.settings[name] = value;

        this.applySettings();

        return true;

    },

    // Get current settings
    getSettings() {

        return { ...this.settings };

    },

    // Subscribe to central settings
    subscribeToSettings() {

        // Remove any previous subscription
        if (this.settingsUnsubscribe) {

            this.settingsUnsubscribe();

            this.settingsUnsubscribe = null;

        }

        this.settingsUnsubscribe =
            InterfaceSettings.onChange((change) => {

                const centralNames = {

                    touchControls: "touch",
                    mouseControls: "mouse",
                    keyboardControls: "keyboard",
                    gestures: "gestures"

                };

                const localName =
                    centralNames[change.name];

                if (localName) {

                    this.settings[localName] =
                        change.value;

                    this.applySettings();

                }

            });

    },

    // Initialize interaction engine
    initialize() {

        if (this.initialized) {
            return this.inputMode;
        }

        this.inputMode = this.detectMode();

        this.loadSettings();

        this.subscribeToSettings();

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

        // Unsubscribe from central settings
        if (this.settingsUnsubscribe) {

            this.settingsUnsubscribe();

            this.settingsUnsubscribe = null;

        }

        this.callbacks = [];

        const root = document.documentElement;

        delete root.dataset.touchControls;
        delete root.dataset.mouseControls;
        delete root.dataset.keyboardControls;
        delete root.dataset.gestures;
        delete root.dataset.shortcuts;
        delete root.dataset.contextMenu;
        delete root.dataset.inputMode;

        this.initialized = false;

        this.inputMode = "unknown";

        console.log(
            "NEXUS Interaction Engine Offline"
        );

    }

};

export default InteractionEngine;

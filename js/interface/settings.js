
/* ==========================================
   NEXUS INTERFACE SETTINGS ENGINE
   Version: 0.4.5
========================================== */

import StorageEngine from "../storage.js";

const InterfaceSettings = {

    initialized: false,

    storageKey: "interface_settings",

    defaults: {

        interfaceMode: "auto",

        preferredInterface: "mobile",

        touchControls: true,

        keyboardControls: true,

        mouseControls: true,

        gestures: true,

        compactLayout: true,

        expandedWorkspace: true,

        floatingWindows: true,

        animations: true

    },

    settings: {},

    // Load saved settings
    load() {

        const saved = StorageEngine.get(
            this.storageKey
        );

        this.settings = {
            ...this.defaults,
            ...(saved && typeof saved === "object"
                ? saved
                : {})
        };

        return this.settings;

    },

    // Save settings
    save() {

        StorageEngine.set(
            this.storageKey,
            this.settings
        );

        return true;

    },

    // Get all settings
    getAll() {

        return { ...this.settings };

    },

    // Get one setting
    get(name) {

        return this.settings[name];

    },

    // Change a setting
    set(name, value) {

        if (
            !Object.prototype.hasOwnProperty.call(
                this.defaults,
                name
            )
        ) {
            return false;
        }

        if (name === "interfaceMode") {

            if (!["auto", "mobile", "desktop", "windows"].includes(value)) {
                return false;
            }

        }

        if (name === "preferredInterface") {

            if (!["mobile", "desktop", "windows"].includes(value)) {
                return false;
            }

        }

        this.settings[name] = value;

        this.save();

        return true;

    },

    // Restore defaults
    reset() {

        this.settings = {
            ...this.defaults
        };

        this.save();

        return this.getAll();

    },

    // Initialize settings engine
    initialize() {

        if (this.initialized) {
            return this.getAll();
        }

        this.load();

        this.initialized = true;

        console.log(
            "NEXUS Interface Settings Online",
            this.settings
        );

        return this.getAll();

    },

    // Shut down engine
    destroy() {

        this.initialized = false;

        console.log(
            "NEXUS Interface Settings Offline"
        );

    }

};

export default InterfaceSettings;

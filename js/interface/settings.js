
/* ==========================================
   NEXUS INTERFACE SETTINGS ENGINE
   Version: 0.5.0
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

    listeners: new Set(),

    // Validate individual settings
    isValid(name, value) {

        if (!Object.prototype.hasOwnProperty.call(
            this.defaults,
            name
        )) {
            return false;
        }

        if (name === "interfaceMode") {

            return [
                "auto",
                "mobile",
                "desktop",
                "windows"
            ].includes(value);

        }

        if (name === "preferredInterface") {

            return [
                "mobile",
                "desktop",
                "windows"
            ].includes(value);

        }

        return typeof value ===
            typeof this.defaults[name];

    },

    // Load saved preferences safely
    load() {

        const saved = StorageEngine.get(this.storageKey);

        this.settings = { ...this.defaults };

        if (saved && typeof saved === "object") {

            Object.keys(this.defaults).forEach(name => {

                if (
                    Object.prototype.hasOwnProperty.call(
                        saved,
                        name
                    ) &&
                    this.isValid(name, saved[name])
                ) {

                    this.settings[name] = saved[name];

                }

            });

        }

        return this.getAll();

    },

    // Save preferences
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

    // Update one setting
    set(name, value) {

        if (!this.isValid(name, value)) {
            return false;
        }

        this.settings[name] = value;

        this.save();

        this.notify(name, value);

        return true;

    },

    // Reset all preferences
    reset() {

        this.settings = { ...this.defaults };

        this.save();

        // Notify subscribers about every reset setting
        Object.keys(this.defaults).forEach(name => {

            this.notify(
                name,
                this.settings[name]
            );

        });

        console.log(
            "NEXUS Settings Reset"
        );

        return this.getAll();

    },

    // Subscribe to settings changes
    onChange(callback) {

        if (typeof callback !== "function") {
            return null;
        }

        this.listeners.add(callback);

        // Return individual unsubscribe function
        return () => {

            this.listeners.delete(callback);

        };

    },

    // Notify subscribers
    notify(name, value) {

        const change = {

            name,
            value,
            settings: this.getAll()

        };

        this.listeners.forEach(callback => {

            try {

                callback(change);

            } catch (error) {

                console.error(
                    "NEXUS Settings Listener Error:",
                    error
                );

            }

        });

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

    // Shut down settings engine
    destroy() {

        this.initialized = false;

        this.listeners.clear();

        console.log(
            "NEXUS Interface Settings Offline"
        );

    }

};

export default InterfaceSettings;

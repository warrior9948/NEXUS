
/* ==========================================
   NEXUS INTERFACE SETTINGS ENGINE
   Version: 0.4.9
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

    listeners: [],

    load() {

        const saved = StorageEngine.get(this.storageKey);

        this.settings = {
            ...this.defaults,
            ...(saved && typeof saved === "object" ? saved : {})
        };

        return this.getAll();

    },

    save() {

        StorageEngine.set(
            this.storageKey,
            this.settings
        );

        return true;

    },

    getAll() {

        return { ...this.settings };

    },

    get(name) {

        return this.settings[name];

    },

    set(name, value) {

        if (!Object.prototype.hasOwnProperty.call(this.defaults, name)) {
            return false;
        }

        if (name === "interfaceMode") {

            if (!["auto", "mobile", "desktop", "windows"].includes(value)) {
                return false;
            }

        } else if (name === "preferredInterface") {

            if (!["mobile", "desktop", "windows"].includes(value)) {
                return false;
            }

        } else if (typeof this.defaults[name] === "boolean") {

            if (typeof value !== "boolean") {
                return false;
            }

        }

        this.settings[name] = value;

        this.save();

        this.notify(name, value);

        return true;

    },

    reset() {

        this.settings = { ...this.defaults };

        this.save();

        this.notify("reset", this.getAll());

        return this.getAll();

    },

    onChange(callback) {

        if (typeof callback !== "function") {
            return false;
        }

        this.listeners.push(callback);

        return true;

    },

    notify(name, value) {

        this.listeners.forEach(callback => {

            callback({
                name,
                value,
                settings: this.getAll()
            });

        });

    },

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

    destroy() {

        this.initialized = false;

        this.listeners = [];

        console.log("NEXUS Interface Settings Offline");

    }

};

export default InterfaceSettings;

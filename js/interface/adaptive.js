
/* ==========================================
   NEXUS ADAPTIVE INTERFACE ENGINE
   Version: 0.5.0
========================================== */

import DeviceEngine from "./device.js";
import InterfaceSettings from "./settings.js";

const AdaptiveEngine = {

    activeInterface: null,

    callbacks: [],

    initialized: false,

    currentDevice: null,

    deviceUnsubscribe: null,

    settingsUnsubscribe: null,

    // Select interface using saved preferences
    selectInterface(device) {

        const mode = InterfaceSettings.get("interfaceMode");

        if (mode && mode !== "auto") {
            return mode;
        }

        if (
            device.type === "mobile" ||
            device.type === "tablet"
        ) {
            return "mobile";
        }

        if (device.os === "windows") {
            return "windows";
        }

        return "desktop";

    },

    // Apply selected interface
    applyInterface(device) {

        if (!device) {
            return null;
        }

        this.currentDevice = device;

        const selected = this.selectInterface(device);

        const root = document.documentElement;

        root.classList.remove(
            "nexus-mobile",
            "nexus-desktop",
            "nexus-windows"
        );

        root.classList.add(`nexus-${selected}`);

        root.dataset.interface = selected;
        root.dataset.os = device.os;
        root.dataset.device = device.type;

        const changed =
            this.activeInterface !== selected;

        this.activeInterface = selected;

        if (changed) {
            this.notify(device);
        }

        console.log("NEXUS Interface:", selected);

        return selected;

    },

    // Change interface manually
    setInterface(mode) {

        const validModes = [
            "auto",
            "mobile",
            "desktop",
            "windows"
        ];

        if (!validModes.includes(mode)) {
            return false;
        }

        return InterfaceSettings.set(
            "interfaceMode",
            mode
        );

    },

    // Subscribe to device changes
    subscribeToDevice() {

        if (this.deviceUnsubscribe) {

            this.deviceUnsubscribe();

            this.deviceUnsubscribe = null;

        }

        this.deviceUnsubscribe =
            DeviceEngine.onChange((updatedDevice) => {

                this.applyInterface(updatedDevice);

            });

    },

    // Subscribe to settings changes
    subscribeToSettings() {

        if (this.settingsUnsubscribe) {

            this.settingsUnsubscribe();

            this.settingsUnsubscribe = null;

        }

        this.settingsUnsubscribe =
            InterfaceSettings.onChange((change) => {

                if (
                    change.name === "interfaceMode" &&
                    this.currentDevice
                ) {

                    this.applyInterface(
                        this.currentDevice
                    );

                }

            });

    },

    // Initialize adaptive system
    initialize() {

        if (this.initialized) {
            return this.activeInterface;
        }

        const device = DeviceEngine.initialize();

        this.applyInterface(device);

        this.subscribeToDevice();

        this.subscribeToSettings();

        this.initialized = true;

        console.log(
            "NEXUS Adaptive Engine Online"
        );

        return this.activeInterface;

    },

    // Get active interface
    getActiveInterface() {

        return this.activeInterface;

    },

    // Register interface change callback
    onChange(callback) {

        if (typeof callback !== "function") {
            return null;
        }

        this.callbacks.push(callback);

        return () => {

            this.callbacks =
                this.callbacks.filter(
                    item => item !== callback
                );

        };

    },

    // Notify registered systems
    notify(device) {

        this.callbacks.forEach(callback => {

            try {

                callback({

                    interface: this.activeInterface,

                    device

                });

            } catch (error) {

                console.error(
                    "NEXUS Adaptive Callback Error:",
                    error
                );

            }

        });

    },

    // Shut down adaptive system
    destroy() {

        if (this.deviceUnsubscribe) {

            this.deviceUnsubscribe();

            this.deviceUnsubscribe = null;

        }

        if (this.settingsUnsubscribe) {

            this.settingsUnsubscribe();

            this.settingsUnsubscribe = null;

        }

        this.callbacks = [];

        this.activeInterface = null;

        this.currentDevice = null;

        this.initialized = false;

        const root = document.documentElement;

        root.classList.remove(
            "nexus-mobile",
            "nexus-desktop",
            "nexus-windows"
        );

        delete root.dataset.interface;
        delete root.dataset.os;
        delete root.dataset.device;

        console.log(
            "NEXUS Adaptive Engine Offline"
        );

    }

};

export default AdaptiveEngine;

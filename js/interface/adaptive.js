
/* ==========================================
   NEXUS ADAPTIVE INTERFACE ENGINE
   Version: 0.4.9
========================================== */

import DeviceEngine from "./device.js";
import InterfaceSettings from "./settings.js";

const AdaptiveEngine = {

    activeInterface: null,

    callbacks: [],

    initialized: false,

    currentDevice: null,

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

        const changed = this.activeInterface !== selected;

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

        InterfaceSettings.set("interfaceMode", mode);

        if (this.currentDevice) {
            this.applyInterface(this.currentDevice);
        }

        return true;

    },

    // Initialize adaptive system
    initialize() {

        if (this.initialized) {
            return this.activeInterface;
        }

        const device = DeviceEngine.initialize();

        this.applyInterface(device);

        DeviceEngine.onChange((updatedDevice) => {
            this.applyInterface(updatedDevice);
        });

        InterfaceSettings.onChange((change) => {

            if (
                change.name === "interfaceMode" &&
                this.currentDevice
            ) {
                this.applyInterface(this.currentDevice);
            }

        });

        this.initialized = true;

        console.log("NEXUS Adaptive Engine Online");

        return this.activeInterface;

    },

    getActiveInterface() {
        return this.activeInterface;
    },

    onChange(callback) {

        if (typeof callback === "function") {
            this.callbacks.push(callback);
        }

    },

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

    }

};

export default AdaptiveEngine;

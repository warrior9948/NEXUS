
/* ==========================================
   NEXUS ADAPTIVE INTERFACE ENGINE
   Version: 0.4.0
========================================== */

import DeviceEngine from "./device.js";

const AdaptiveEngine = {

    activeInterface: null,

    callbacks: [],

    initialized: false,

    // Select the correct interface
    selectInterface(device) {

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

        const selected = this.selectInterface(device);

        const root = document.documentElement;

        root.classList.remove(
            "nexus-mobile",
            "nexus-desktop",
            "nexus-windows"
        );

        root.classList.add(
            `nexus-${selected}`
        );

        root.dataset.interface = selected;
        root.dataset.os = device.os;
        root.dataset.device = device.type;

        const changed =
            this.activeInterface !== selected;

        this.activeInterface = selected;

        if (changed) {
            this.notify(device);
        }

        console.log(
            "NEXUS Interface:",
            selected
        );

        return selected;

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

        if (typeof callback === "function") {
            this.callbacks.push(callback);
        }

    },

    // Notify registered systems
    notify(device) {

        this.callbacks.forEach(callback => {

            try {
                callback({
                    interface: this.activeInterface,
                    device: device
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

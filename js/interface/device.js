
/* ==========================================
   NEXUS DEVICE DETECTION ENGINE
   Version: 0.3.1
========================================== */

const DeviceEngine = {

    device: null,

    callbacks: [],

    initialized: false,

    // Detect operating system
    detectOS() {

        const platform =
            navigator.userAgentData?.platform ||
            navigator.platform ||
            "";

        const userAgent = navigator.userAgent || "";

        if (/Windows/i.test(platform)) {
            return "windows";
        }

        if (/Android/i.test(userAgent)) {
            return "android";
        }

        if (/iPhone|iPad|iPod/i.test(userAgent)) {
            return "ios";
        }

        if (/Mac/i.test(platform)) {
            return "macos";
        }

        if (/Linux/i.test(platform)) {
            return "linux";
        }

        return "unknown";

    },

    // Detect device category
    detectType() {

    const userAgent = navigator.userAgent || "";

    const isIPad =
        /iPad/i.test(userAgent) ||
        (
            /Macintosh/i.test(userAgent) &&
            navigator.maxTouchPoints > 1
        );

    const isAndroid = /Android/i.test(userAgent);

    const isAndroidTablet =
        isAndroid && !/Mobile/i.test(userAgent);

    const isPhone =
        /iPhone|iPod/i.test(userAgent) ||
        (isAndroid && /Mobile/i.test(userAgent));

    if (
        isIPad ||
        isAndroidTablet ||
        /Tablet/i.test(userAgent)
    ) {
        return "tablet";
    }

    if (isPhone) {
        return "mobile";
    }

    return "desktop";

},

    // Detect screen information
    detectScreen() {

        return {

            width: window.innerWidth,

            height: window.innerHeight,

            orientation:
                window.innerWidth >= window.innerHeight
                    ? "landscape"
                    : "portrait"

        };

    },

    // Collect device information
    detect() {

        const type = this.detectType();

        this.device = {

            os: this.detectOS(),

            type: type,

            interface:
                type === "mobile" || type === "tablet"
                    ? "mobile"
                    : "desktop",

            touchSupported:
                navigator.maxTouchPoints > 0,

            screen: this.detectScreen()

        };

        return this.device;

    },

    // Initialize engine
    initialize() {

        if (this.initialized) {
            return this.device;
        }

        this.detect();

        window.addEventListener("resize", () => {

            const previousInterface =
                this.device.interface;

            this.detect();

            if (
                previousInterface !== this.device.interface
            ) {

                this.notify();

            }

        });

        this.initialized = true;

        console.log(
            "NEXUS Device Engine:",
            this.device
        );

        return this.device;

    },

    // Get device information
    getDevice() {

        return this.device || this.detect();

    },

    // Get active interface
    getInterface() {

        return this.getDevice().interface;

    },

    // Register device change callback
    onChange(callback) {

        if (typeof callback === "function") {

            this.callbacks.push(callback);

        }

    },

    // Notify registered systems
    notify() {

        this.callbacks.forEach(callback => {

            try {

                callback(this.device);

            } catch (error) {

                console.error(
                    "NEXUS Device Callback Error:",
                    error
                );

            }

        });

    }

};

export default DeviceEngine;

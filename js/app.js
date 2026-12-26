
/* ==========================================
   NEXUS APPLICATION CONTROLLER
   Version: 0.3.1
========================================== */

// Existing core systems
import { NEXUS_CONFIG } from "./config.js";
import Router from "./router.js";
import ClockEngine from "./clock.js";
import ThemeEngine from "./theme.js";
import EventEngine from "./events.js";

// Adaptive interface systems
import DeviceEngine from "./interface/device.js";
import AdaptiveEngine from "./interface/adaptive.js";
import MobileInterface from "./interface/mobile.js";
import DesktopInterface from "./interface/desktop.js";
import LayoutEngine from "./interface/layout.js";
import InteractionEngine from "./interface/interaction.js";
import GestureEngine from "./interface/gestures.js";
import InterfaceSettings from "./interface/settings.js";


const NexusCore = {

    initialized: false,

    activeInterfaceEngine: null,

    activeInterface: null,

    adaptiveUnsubscribe: null,

    settingsUnsubscribe: null,

    // Activate the selected interface
    activateInterface(interfaceName) {

        if (this.activeInterface === interfaceName) {
            return;
        }

        // Shut down previous interface
        if (this.activeInterfaceEngine) {
            this.activeInterfaceEngine.destroy();
        }

        // Select new interface
        if (interfaceName === "mobile") {

            this.activeInterfaceEngine = MobileInterface;

        } else {

            this.activeInterfaceEngine = DesktopInterface;

        }

        this.activeInterfaceEngine.initialize();

        this.activeInterface = interfaceName;

        console.log(
            "NEXUS Active Interface:",
            interfaceName
        );

    },

    // Subscribe to adaptive interface changes
    subscribeToAdaptive() {

        if (this.adaptiveUnsubscribe) {

            this.adaptiveUnsubscribe();

            this.adaptiveUnsubscribe = null;

        }

        this.adaptiveUnsubscribe =
            AdaptiveEngine.onChange((data) => {

                this.activateInterface(data.interface);

            });

    },

    // Subscribe to central settings changes
    subscribeToSettings() {

        if (this.settingsUnsubscribe) {

            this.settingsUnsubscribe();

            this.settingsUnsubscribe = null;

        }

        this.settingsUnsubscribe =
            InterfaceSettings.onChange(() => {

                if (
                    this.activeInterfaceEngine &&
                    this.activeInterfaceEngine.initialized
                ) {

                    this.activeInterfaceEngine.loadSettings();

                    console.log(
                        "NEXUS Interface Settings Synchronized"
                    );

                }

            });

    },

    // Remove application subscriptions
    unsubscribeAll() {

        if (this.adaptiveUnsubscribe) {

            this.adaptiveUnsubscribe();

            this.adaptiveUnsubscribe = null;

        }

        if (this.settingsUnsubscribe) {

            this.settingsUnsubscribe();

            this.settingsUnsubscribe = null;

        }

    },

    // Start NEXUS
    initialize() {

        if (this.initialized) {
            return;
        }

        console.log("--------------------------------");
        console.log("NEXUS INITIALIZING...");
        console.log("--------------------------------");

        // Load interface preferences
        InterfaceSettings.initialize();

        // Detect device and select interface
        AdaptiveEngine.initialize();

        // Activate selected interface
        this.activateInterface(
            AdaptiveEngine.getActiveInterface()
        );

        // Initialize responsive layout
        LayoutEngine.initialize();

        // Initialize interaction system
        InteractionEngine.initialize();

        // Initialize gesture system
        GestureEngine.initialize();

        // Register system subscriptions
        this.subscribeToAdaptive();

        this.subscribeToSettings();

        // Apply saved theme
        ThemeEngine.initialize();

        // Start live clock
        ClockEngine.start();

        // Initialize navigation
        Router.initialize();

        // Connect interface events
        EventEngine.initialize();

        this.initialized = true;

        console.log("--------------------------------");
        console.log(NEXUS_CONFIG.name + " ONLINE");
        console.log("Version:", NEXUS_CONFIG.version);
        console.log("Active module:", Router.getCurrentView());
        console.log("Interface:", this.activeInterface);
        console.log("--------------------------------");

    },

    // System information
    getSystemInfo() {

        return {

            name: NEXUS_CONFIG.name,

            version: NEXUS_CONFIG.version,

            status: NEXUS_CONFIG.status,

            currentView: Router.getCurrentView(),

            theme: ThemeEngine.getCurrentTheme(),

            interface: this.activeInterface,

            device: DeviceEngine.getDevice(),

            layout: LayoutEngine.getLayout(),

            inputMode: InteractionEngine.inputMode,

            storageAvailable:
                typeof localStorage !== "undefined"

        };

    }

};


// Start after the document is ready
if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", () => {

        NexusCore.initialize();

    });

} else {

    NexusCore.initialize();

}

export default NexusCore;

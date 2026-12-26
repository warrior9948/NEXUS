
/* ==========================================
   NEXUS RESPONSIVE LAYOUT ENGINE
   Version: 0.4.3
========================================== */

const LayoutEngine = {

    initialized: false,

    currentLayout: null,

    breakpoints: {
        mobile: 600,
        tablet: 1024,
        desktop: 1440
    },

    // Detect screen dimensions
    getScreen() {

        return {
            width: window.innerWidth,
            height: window.innerHeight,

            orientation:
                window.innerWidth >= window.innerHeight
                    ? "landscape"
                    : "portrait"
        };

    },

    // Select layout based on screen width
    detectLayout() {

        const width = window.innerWidth;

        if (width <= this.breakpoints.mobile) {
            return "mobile";
        }

        if (width <= this.breakpoints.tablet) {
            return "tablet";
        }

        return "desktop";

    },

    // Apply layout
    applyLayout() {

        const root = document.documentElement;

        const layout = this.detectLayout();
        const screen = this.getScreen();

        root.classList.remove(
            "layout-mobile",
            "layout-tablet",
            "layout-desktop",
            "orientation-portrait",
            "orientation-landscape"
        );

        root.classList.add(
            `layout-${layout}`,
            `orientation-${screen.orientation}`
        );

        root.dataset.layout = layout;
        root.dataset.orientation = screen.orientation;

        this.currentLayout = layout;

        return {
            layout,
            screen
        };

    },

    // Initialize engine
    initialize() {

        if (this.initialized) {
            return this.currentLayout;
        }

        this.applyLayout();

        window.addEventListener(
            "resize",
            () => {
                this.applyLayout();
            }
        );

        this.initialized = true;

        console.log(
            "NEXUS Layout Engine Online:",
            this.currentLayout
        );

        return this.currentLayout;

    },

    // Get current layout
    getLayout() {
        return this.currentLayout || this.detectLayout();
    },

    // Get screen information
    getScreenInfo() {
        return this.getScreen();
    },

    // Update breakpoints
    setBreakpoints(settings) {

        Object.keys(settings).forEach(key => {

            if (
                Object.prototype.hasOwnProperty.call(
                    this.breakpoints,
                    key
                ) &&
                Number.isFinite(settings[key]) &&
                settings[key] > 0
            ) {

                this.breakpoints[key] = settings[key];

            }

        });

        if (this.initialized) {
            this.applyLayout();
        }

    },

    // Shutdown engine
    destroy() {

        window.removeEventListener(
            "resize",
            this.resizeHandler
        );

        const root = document.documentElement;

        root.classList.remove(
            "layout-mobile",
            "layout-tablet",
            "layout-desktop",
            "orientation-portrait",
            "orientation-landscape"
        );

        delete root.dataset.layout;
        delete root.dataset.orientation;

        this.currentLayout = null;
        this.initialized = false;

        console.log(
            "NEXUS Layout Engine Offline"
        );

    }

};

export default LayoutEngine;

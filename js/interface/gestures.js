
/* ==========================================
   NEXUS GESTURE ENGINE
   Version: 0.4.7
========================================== */

import Router from "../router.js";

const GestureEngine = {

    startX: 0,
    startY: 0,

    endX: 0,
    endY: 0,

    minSwipeDistance: 70,

    isTracking: false,

    initialize() {

        document.addEventListener(
            "touchstart",
            (event) => this.handleStart(event),
            { passive: true }
        );

        document.addEventListener(
            "touchend",
            (event) => this.handleEnd(event),
            { passive: true }
        );

        console.log("NEXUS Gesture Engine initialized.");

    },

    handleStart(event) {

        if (event.touches.length !== 1) {
            this.isTracking = false;
            return;
        }

        const touch = event.touches[0];

        this.startX = touch.clientX;
        this.startY = touch.clientY;

        this.isTracking = true;

    },

    handleEnd(event) {

        if (!this.isTracking || !event.changedTouches.length) {
            return;
        }

        const touch = event.changedTouches[0];

        this.endX = touch.clientX;
        this.endY = touch.clientY;

        const deltaX = this.endX - this.startX;
        const deltaY = this.endY - this.startY;

        this.isTracking = false;

        // Ignore vertical scrolling
        if (Math.abs(deltaY) > Math.abs(deltaX)) {
            return;
        }

        // Ignore short movements
        if (Math.abs(deltaX) < this.minSwipeDistance) {
            return;
        }

        if (deltaX < 0) {

            this.navigateNext();

        } else {

            this.navigatePrevious();

        }

    },

    navigateNext() {

        const modules = RouterModules();

        const currentIndex = modules.findIndex(
            module => module.id === Router.getCurrentView()
        );

        if (currentIndex < modules.length - 1) {

            Router.navigate(
                modules[currentIndex + 1].id
            );

        }

    },

    navigatePrevious() {

        const modules = RouterModules();

        const currentIndex = modules.findIndex(
            module => module.id === Router.getCurrentView()
        );

        if (currentIndex > 0) {

            Router.navigate(
                modules[currentIndex - 1].id
            );

        }

    }

};

// Get registered NEXUS modules
function RouterModules() {

    return window.NEXUS_CONFIG_MODULES || [];

}

export default GestureEngine;

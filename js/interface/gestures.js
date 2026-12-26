
import Router from "../router.js";
import { NEXUS_CONFIG } from "../config.js";

const GestureEngine = {

    startX: 0,
    startY: 0,
    minSwipeDistance: 70,
    isTracking: false,

    initialize() {

        console.log("NEXUS GESTURES READY");
        alert("NEXUS GESTURES LOADED");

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

    },

    handleStart(event) {

        if (event.touches.length !== 1) return;

        this.startX = event.touches[0].clientX;
        this.startY = event.touches[0].clientY;

        this.isTracking = true;

    },

    handleEnd(event) {

        if (!this.isTracking) return;

        this.isTracking = false;

        if (!event.changedTouches.length) return;

        const touch = event.changedTouches[0];

        const deltaX = touch.clientX - this.startX;
        const deltaY = touch.clientY - this.startY;

        console.log("Swipe detected:", deltaX, deltaY);

        if (Math.abs(deltaX) < this.minSwipeDistance) return;

        if (Math.abs(deltaX) <= Math.abs(deltaY)) return;

        const modules = NEXUS_CONFIG.modules;

        const currentIndex = modules.findIndex(
            module => module.id === Router.getCurrentView()
        );

        if (currentIndex === -1) return;

        if (deltaX < 0 && currentIndex < modules.length - 1) {

            Router.navigate(modules[currentIndex + 1].id);

        } else if (deltaX > 0 && currentIndex > 0) {

            Router.navigate(modules[currentIndex - 1].id);

        }

    }

};

export default GestureEngine;

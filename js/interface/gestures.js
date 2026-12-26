
/* ==========================================
   NEXUS GESTURE ENGINE
   Version: 0.4.8
========================================== */

import Router from "../router.js";
import { NEXUS_CONFIG } from "../config.js";

const GestureEngine = {

    startX: 0,
    startY: 0,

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

        const target = event.target;

        // Ignore interactive elements
        if (target.closest(
            "input, textarea, select, button, a, [contenteditable='true']"
        )) {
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

        const deltaX = touch.clientX - this.startX;
        const deltaY = touch.clientY - this.startY;

        this.isTracking = false;

        // Ignore vertical scrolling
        if (Math.abs(deltaY) >= Math.abs(deltaX)) {
            return;
        }

        if (Math.abs(deltaX) < this.minSwipeDistance) {
            return;
        }

        if (deltaX < 0) {
            this.navigateNext();
        } else {
            this.navigatePrevious();
        }

    },

    getModules() {
        return NEXUS_CONFIG.modules;
    },

    navigateNext() {

        const modules = this.getModules();

        const currentIndex = modules.findIndex(
            module => module.id === Router.getCurrentView()
        );

        if (currentIndex >= 0 && currentIndex < modules.length - 1) {
            Router.navigate(modules[currentIndex + 1].id);
        }

    },

    navigatePrevious() {

        const modules = this.getModules();

        const currentIndex = modules.findIndex(
            module => module.id === Router.getCurrentView()
        );

        if (currentIndex > 0) {
            Router.navigate(modules[currentIndex - 1].id);
        }

    }

};

export default GestureEngine;

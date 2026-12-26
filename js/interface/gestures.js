
/* ==========================================
   NEXUS GESTURE ENGINE
   Version: 0.5.1
========================================== */

import Router from "../router.js";
import { NEXUS_CONFIG } from "../config.js";
import InterfaceSettings from "./settings.js";

const GestureEngine = {

    initialized: false,

    enabled: true,

    startX: 0,
    startY: 0,

    lastTapTime: 0,

    minSwipeDistance: 70,
    maxSwipeDeviation: 60,
    doubleTapDelay: 300,
    longPressDelay: 600,

    isTracking: false,
    longPressTimer: null,
    longPressTriggered: false,

    handlers: {},

    settingsUnsubscribe: null,

    // Load central gesture preference
    loadSettings() {

        this.enabled =
            InterfaceSettings.get("gestures") === true;

    },

    // Initialize gesture system
    initialize() {

        if (this.initialized) {
            return true;
        }

        this.loadSettings();

        this.handlers.start = (event) =>
            this.handleStart(event);

        this.handlers.end = (event) =>
            this.handleEnd(event);

        this.handlers.cancel = () =>
            this.handleCancel();

        document.addEventListener(
            "touchstart",
            this.handlers.start,
            { passive: true }
        );

        document.addEventListener(
            "touchend",
            this.handlers.end,
            { passive: true }
        );

        document.addEventListener(
            "touchcancel",
            this.handlers.cancel,
            { passive: true }
        );

        // Subscribe to central settings
        this.settingsUnsubscribe =
            InterfaceSettings.onChange((change) => {

                if (change.name === "gestures") {
                    this.setEnabled(change.value);
                }

            });

        this.initialized = true;

        console.log(
            "NEXUS Gesture Engine Online:",
            this.enabled
        );

        return true;

    },

    // Detect gesture start
    handleStart(event) {

        if (!this.enabled) return;

        if (event.touches.length !== 1) {

            this.handleCancel();
            return;

        }

        const touch = event.touches[0];

        this.startX = touch.clientX;
        this.startY = touch.clientY;

        this.isTracking = true;
        this.longPressTriggered = false;

        clearTimeout(this.longPressTimer);

        this.longPressTimer = setTimeout(() => {

            if (this.isTracking) {

                this.longPressTriggered = true;

                this.emit("longpress", {
                    x: this.startX,
                    y: this.startY
                });

            }

        }, this.longPressDelay);

    },

    // Detect gesture end
    handleEnd(event) {

        if (!this.enabled || !this.isTracking) return;

        this.isTracking = false;

        clearTimeout(this.longPressTimer);
        this.longPressTimer = null;

        if (!event.changedTouches.length) return;

        const touch = event.changedTouches[0];

        const deltaX = touch.clientX - this.startX;
        const deltaY = touch.clientY - this.startY;

        const distance = Math.hypot(deltaX, deltaY);

        // Long press must not count as a tap
        if (this.longPressTriggered) {

            this.longPressTriggered = false;
            this.lastTapTime = 0;

            return;

        }

        // Detect taps
        if (distance < 15) {

            const now = Date.now();

            if (
                this.lastTapTime !== 0 &&
                now - this.lastTapTime <= this.doubleTapDelay
            ) {

                this.emit("doubletap", {
                    x: touch.clientX,
                    y: touch.clientY
                });

                this.lastTapTime = 0;

            } else {

                this.lastTapTime = now;

            }

            return;

        }

        // Detect horizontal swipe
        if (
            Math.abs(deltaX) < this.minSwipeDistance ||
            Math.abs(deltaX) <= Math.abs(deltaY) ||
            Math.abs(deltaY) > this.maxSwipeDeviation
        ) {

            this.lastTapTime = 0;
            return;

        }

        this.lastTapTime = 0;

        this.handleSwipe(deltaX, deltaY);

    },

    // Handle horizontal navigation
    handleSwipe(deltaX, deltaY) {

        const modules = NEXUS_CONFIG.modules;

        const currentIndex = modules.findIndex(
            module => module.id === Router.getCurrentView()
        );

        if (currentIndex === -1) return;

        let navigated = false;

        if (
            deltaX < 0 &&
            currentIndex < modules.length - 1
        ) {

            Router.navigate(
                modules[currentIndex + 1].id
            );

            navigated = true;

        } else if (
            deltaX > 0 &&
            currentIndex > 0
        ) {

            Router.navigate(
                modules[currentIndex - 1].id
            );

            navigated = true;

        }

        if (navigated) {

            this.emit("swipe", {
                direction: deltaX < 0 ? "left" : "right",
                deltaX,
                deltaY
            });

        }

    },

    // Cancel gesture tracking
    handleCancel() {

        this.isTracking = false;
        this.longPressTriggered = false;

        clearTimeout(this.longPressTimer);

        this.longPressTimer = null;

        this.lastTapTime = 0;

    },

    // Enable or disable gestures
    setEnabled(value) {

        if (typeof value !== "boolean") {
            return false;
        }

        this.enabled = value;

        if (!this.enabled) {
            this.handleCancel();
        }

        console.log(
            "NEXUS Gestures:",
            this.enabled ? "Enabled" : "Disabled"
        );

        return true;

    },

    // Emit gesture events
    emit(name, data = {}) {

        document.dispatchEvent(
            new CustomEvent("nexus:gesture", {
                detail: {
                    name,
                    ...data
                }
            })
        );

    },

    // Shut down gesture system
    destroy() {

        this.handleCancel();

        // Remove touch listeners
        if (this.handlers.start) {

            document.removeEventListener(
                "touchstart",
                this.handlers.start
            );

        }

        if (this.handlers.end) {

            document.removeEventListener(
                "touchend",
                this.handlers.end
            );

        }

        if (this.handlers.cancel) {

            document.removeEventListener(
                "touchcancel",
                this.handlers.cancel
            );

        }

        // Unsubscribe from central settings
        if (this.settingsUnsubscribe) {

            this.settingsUnsubscribe();

            this.settingsUnsubscribe = null;

        }

        this.handlers = {};

        this.initialized = false;

        console.log(
            "NEXUS Gesture Engine Offline"
        );

    }

};

export default GestureEngine;

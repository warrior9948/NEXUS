
/* ==========================================
   NEXUS CLOCK ENGINE
   Version: 0.2.1
========================================== */

const ClockEngine = {

    interval: null,

    callbacks: [],

    currentTime: null,

    // Get current date and time
    getTime() {

        return new Date();

    },

    // Format time
    formatTime(date = new Date()) {

        return date.toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false
        });

    },

    // Format date
    formatDate(date = new Date()) {

        return date.toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    },

    // Register a time update callback
    onTick(callback) {

        if (typeof callback !== "function") {

            throw new TypeError("Callback must be a function.");

        }

        this.callbacks.push(callback);

    },

    // Update the clock
    update() {

        this.currentTime = this.getTime();

        const time = this.formatTime(this.currentTime);

        const shortTime = this.currentTime.toLocaleTimeString(
            "en-IN",
            {
                hour: "2-digit",
                minute: "2-digit",
                hour12: false
            }
        );

        const clock = document.getElementById("live-clock");

        const dashboardClock = document.getElementById(
            "dashboard-clock"
        );

        if (clock) {

            clock.textContent = time;

        }

        if (dashboardClock) {

            dashboardClock.textContent = shortTime;

        }

        // Notify registered modules
        this.callbacks.forEach(callback => {

            try {

                callback(this.currentTime);

            } catch (error) {

                console.error("Clock callback error:", error);

            }

        });

    },

    // Start clock
    start() {

        if (this.interval !== null) {

            return;

        }

        this.update();

        this.interval = setInterval(() => {

            this.update();

        }, 1000);

        console.log("NEXUS Clock Engine started.");

    },

    // Stop clock
    stop() {

        if (this.interval !== null) {

            clearInterval(this.interval);

            this.interval = null;

            console.log("NEXUS Clock Engine stopped.");

        }

    },

    // Get current formatted time
    now() {

        return this.formatTime();

    }

};

export default ClockEngine;


/* ==========================================
   NEXUS STORAGE ENGINE
   Version: 0.2.1
========================================== */

import { NEXUS_CONFIG } from "./config.js";

const StorageEngine = {

    // Generate consistent storage keys
    createKey(key) {

        return NEXUS_CONFIG.storagePrefix + key;

    },


    // Save information
    set(key, value) {

        try {

            const storageKey = this.createKey(key);

            const data = JSON.stringify(value);

            localStorage.setItem(storageKey, data);

            return {
                success: true,
                message: "Data saved successfully."
            };

        } catch (error) {

            console.error("NEXUS Storage Error:", error);

            return {
                success: false,
                message: "Unable to save data."
            };

        }

    },


    // Retrieve information
    get(key, fallback = null) {

        try {

            const storageKey = this.createKey(key);

            const data = localStorage.getItem(storageKey);

            if (data === null) {

                return fallback;

            }

            return JSON.parse(data);

        } catch (error) {

            console.error("NEXUS Storage Error:", error);

            return fallback;

        }

    },


    // Delete stored information
    remove(key) {

        try {

            localStorage.removeItem(this.createKey(key));

            return true;

        } catch (error) {

            console.error("NEXUS Storage Error:", error);

            return false;

        }

    },


    // Check whether information exists
    has(key) {

        return localStorage.getItem(
            this.createKey(key)
        ) !== null;

    },


    // Clear all NEXUS storage
    clear() {

        try {

            const prefix = NEXUS_CONFIG.storagePrefix;

            const keys = [];

            for (let i = 0; i < localStorage.length; i++) {

                const key = localStorage.key(i);

                if (key && key.startsWith(prefix)) {

                    keys.push(key);

                }

            }

            keys.forEach(key => {

                localStorage.removeItem(key);

            });

            return true;

        } catch (error) {

            console.error("NEXUS Storage Error:", error);

            return false;

        }

    }

};

export default StorageEngine;


/* ==========================================
   NEXUS ROUTER ENGINE
   Version: 0.2.1
========================================== */

import { NEXUS_CONFIG } from "./config.js";
import StorageEngine from "./storage.js";

const Router = {

    currentView: null,

    initialize() {

        console.log("NEXUS Router initialized.");

        const savedView = StorageEngine.get(
            "last_view",
            NEXUS_CONFIG.defaultView
        );

        this.navigate(savedView);

    },

    navigate(viewName) {

        // Check whether the module exists
        const moduleExists = NEXUS_CONFIG.modules.some(
            module => module.id === viewName
        );

        if (!moduleExists) {

            console.warn("NEXUS Router: Module not found.");

            return false;

        }

        // Find the module interface
        const target = document.getElementById(viewName);

        if (!target) {

            console.warn("NEXUS Router: View not found:", viewName);

            return false;

        }

        // Hide all views
        document.querySelectorAll(".view").forEach(view => {

            view.classList.remove("active");

        });

        // Display selected view
        target.classList.add("active");

        // Update navigation buttons
        document.querySelectorAll("[data-view]").forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.view === viewName
            );

        });

        // Update page heading
        const module = NEXUS_CONFIG.modules.find(
            item => item.id === viewName
        );

        const title = document.getElementById("page-title");

        if (title) {

            title.textContent = module.name;

        }

        // Update current module
        this.currentView = viewName;

        // Save navigation history
        StorageEngine.set("last_view", viewName);

        console.log("NEXUS Router:", viewName);

        return true;

    },

    getCurrentView() {

        return this.currentView;

    }

};

export default Router;

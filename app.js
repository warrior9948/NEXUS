
/* ==========================================
   NEXUS CORE
   Version: 0.2.0
   Architecture: Vanilla JavaScript
========================================== */

"use strict";

// ==========================================
// 1. NEXUS APPLICATION CONFIGURATION
// ==========================================

const NEXUS = {

    name: "NEXUS",

    version: "0.2.0",

    status: "ONLINE",

    modules: [
        "dashboard",
        "terminal",
        "knowledge",
        "laboratory",
        "settings"
    ],

    currentView: "dashboard"

};


// ==========================================
// 2. STORAGE ENGINE
// ==========================================

const StorageEngine = {

    get(key, fallback = null) {

        try {

            const value = localStorage.getItem(key);

            return value === null
                ? fallback
                : JSON.parse(value);

        } catch (error) {

            console.error("Storage read error:", error);

            return fallback;

        }

    },

    set(key, value) {

        try {

            localStorage.setItem(
                key,
                JSON.stringify(value)
            );

            return true;

        } catch (error) {

            console.error("Storage write error:", error);

            return false;

        }

    }

};


// ==========================================
// 3. MODULE NAVIGATION SYSTEM
// ==========================================

const Router = {

    navigate(viewName) {

        if (!NEXUS.modules.includes(viewName)) {

            console.warn("Module not found:", viewName);

            return;

        }

        const target = document.getElementById(viewName);

        if (!target) {

            console.warn("Module interface missing:", viewName);

            return;

        }

        // Hide all views

        document.querySelectorAll(".view").forEach(view => {

            view.classList.remove("active");

        });


        // Show selected view

        target.classList.add("active");


        // Update navigation

        document.querySelectorAll(".nav-item").forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.view === viewName
            );

        });


        // Update page title

        const titles = {

            dashboard: "Dashboard",
            terminal: "NEXUS Terminal",
            knowledge: "Knowledge Vault",
            laboratory: "Scientific Laboratories",
            settings: "System Settings"

        };

        document.getElementById("page-title").textContent =
            titles[viewName] || "NEXUS";


        NEXUS.currentView = viewName;

        StorageEngine.set("nexus_last_view", viewName);

    }

};


// ==========================================
// 4. CLOCK ENGINE
// ==========================================

const ClockEngine = {

    update() {

        const now = new Date();

        const time = now.toLocaleTimeString(
            "en-IN",
            {
                hour12: false
            }
        );

        const shortTime = now.toLocaleTimeString(
            "en-IN",
            {
                hour: "2-digit",
                minute: "2-digit",
                hour12: false
            }
        );

        document.getElementById("live-clock").textContent =
            time;

        document.getElementById("dashboard-clock").textContent =
            shortTime;

    },

    start() {

        this.update();

        setInterval(() => {

            this.update();

        }, 1000);

    }

};


// ==========================================
// 5. THEME ENGINE
// ==========================================

const ThemeEngine = {

    apply(theme) {

        document.body.classList.toggle(
            "light-theme",
            theme === "light"
        );

        StorageEngine.set("nexus_theme", theme);

    },

    toggle() {

        const current = document.body.classList.contains(
            "light-theme"
        ) ? "light" : "dark";

        const next = current === "dark"
            ? "light"
            : "dark";

        this.apply(next);

    },

    initialize() {

        const savedTheme = StorageEngine.get(
            "nexus_theme",
            "dark"
        );

        this.apply(savedTheme);

    }

};


// ==========================================
// 6. TERMINAL ENGINE
// ==========================================

const TerminalEngine = {

    output: document.getElementById("terminal-output"),

    print(message) {

        const line = document.createElement("p");

        line.textContent = message;

        this.output.appendChild(line);

        this.output.scrollTop = this.output.scrollHeight;

    },

    execute(command) {

        const input = command.trim();

        const cmd = input.toLowerCase();

        if (!input) return;


        this.print("nexus > " + input);


        switch (cmd) {

            case "help":

                this.print("AVAILABLE COMMANDS:");

                this.print("help - Show available commands");

                this.print("clear - Clear terminal");

                this.print("time - Show current time");

                this.print("status - Show core status");

                this.print("modules - List registered modules");

                this.print("open dashboard - Open dashboard");

                this.print("open laboratory - Open laboratories");

                this.print("open knowledge - Open Knowledge Vault");

                this.print("open settings - Open settings");

                break;


            case "clear":

                this.output.replaceChildren();

                break;


            case "time":

                this.print(
                    "SYSTEM TIME: " + new Date().toLocaleString()
                );

                break;


            case "status":

                this.print("NEXUS CORE: " + NEXUS.status);

                this.print("VERSION: " + NEXUS.version);

                this.print("ACTIVE VIEW: " + NEXUS.currentView);

                break;


            case "modules":

                this.print(
                    "REGISTERED MODULES: " +
                    NEXUS.modules.join(", ")
                );

                break;


            case "open dashboard":

                Router.navigate("dashboard");

                this.print("Dashboard opened.");

                break;


            case "open laboratory":

                Router.navigate("laboratory");

                this.print("Laboratories opened.");

                break;


            case "open knowledge":

                Router.navigate("knowledge");

                this.print("Knowledge Vault opened.");

                break;


            case "open settings":

                Router.navigate("settings");

                this.print("Settings opened.");

                break;


            default:

                this.print("Unknown command: " + input);

                this.print("Type 'help' for available commands.");

        }

    },

    initialize() {

        document.getElementById("terminal-form")
            .addEventListener("submit", event => {

                event.preventDefault();

                const input = document.getElementById(
                    "terminal-command"
                );

                this.execute(input.value);

                input.value = "";

            });

    }

};


// ==========================================
// 7. KNOWLEDGE VAULT ENGINE
// ==========================================

const KnowledgeEngine = {

    notes: [],

    initialize() {

        this.notes = StorageEngine.get(
            "nexus_notes",
            []
        );

        this.render();

        document.getElementById("save-note")
            .addEventListener("click", () => {

                this.save();

            });

    },

    save() {

        const input = document.getElementById(
            "knowledge-input"
        );

        const content = input.value.trim();

        if (!content) {

            alert("Please write something first.");

            return;

        }

        const note = {

            id: Date.now(),

            content: content,

            date: new Date().toLocaleString()

        };

        this.notes.unshift(note);

        const saved = StorageEngine.set(
            "nexus_notes",
            this.notes
        );

        if (!saved) {

            this.notes.shift();

            alert("Could not save note. Storage may be full.");

            return;

        }

        input.value = "";

        this.render();

    },

    delete(id) {

        this.notes = this.notes.filter(note => {

            return note.id !== id;

        });

        StorageEngine.set("nexus_notes", this.notes);

        this.render();

    },

    render() {

        const container = document.getElementById(
            "notes-list"
        );

        container.replaceChildren();

        if (this.notes.length === 0) {

            const empty = document.createElement("p");

            empty.textContent = "No saved notes yet.";

            container.appendChild(empty);

            return;

        }

        this.notes.forEach(note => {

            const card = document.createElement("div");

            card.className = "note-item";

            const content = document.createElement("p");

            content.textContent = note.content;

            const date = document.createElement("small");

            date.textContent = note.date;

            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete Note";

            deleteButton.addEventListener("click", () => {

                this.delete(note.id);

            });

            card.append(content, date, deleteButton);

            container.appendChild(card);

        });

    }

};


// ==========================================
// 8. EVENT SYSTEM
// ==========================================

const EventEngine = {

    initialize() {

        // Sidebar navigation

        document.querySelectorAll("[data-view]")
            .forEach(button => {

                button.addEventListener("click", () => {

                    Router.navigate(button.dataset.view);

                });

            });


        // Module buttons

        document.querySelectorAll("[data-open]")
            .forEach(button => {

                button.addEventListener("click", () => {

                    Router.navigate(button.dataset.open);

                });

            });


        // Theme buttons

        document.getElementById("theme-toggle")
            .addEventListener("click", () => {

                ThemeEngine.toggle();

            });


        document.getElementById("settings-theme")
            .addEventListener("click", () => {

                ThemeEngine.toggle();

            });

    }

};


// ==========================================
// 9. APPLICATION INITIALIZATION
// ==========================================

const NexusCore = {

    initialize() {

        console.log("Initializing NEXUS CORE...");


        // Initialize system engines

        ThemeEngine.initialize();

        ClockEngine.start();

        EventEngine.initialize();

        TerminalEngine.initialize();

        KnowledgeEngine.initialize();


        // Restore previous view

        const lastView = StorageEngine.get(
            "nexus_last_view",
            "dashboard"
        );

        Router.navigate(
            NEXUS.modules.includes(lastView)
                ? lastView
                : "dashboard"
        );


        // Update registered module count

        document.getElementById("module-count").textContent =
            String(NEXUS.modules.length).padStart(2, "0");


        console.log("NEXUS CORE ONLINE.");

        console.log("Version:", NEXUS.version);

    }

};


// Start application

document.addEventListener("DOMContentLoaded", () => {

    NexusCore.initialize();

});


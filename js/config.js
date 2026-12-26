
/* ==========================================
   NEXUS CONFIGURATION ENGINE
   Version: 0.2.1
========================================== */

export const NEXUS_CONFIG = {

    name: "NEXUS",

    version: "0.2.1",

    environment: "development",

    status: "ONLINE",

    defaultView: "dashboard",

    storagePrefix: "nexus_",

    modules: [

        {
            id: "dashboard",
            name: "Dashboard",
            status: "active"
        },

        {
            id: "terminal",
            name: "Terminal",
            status: "active"
        },

        {
            id: "knowledge",
            name: "Knowledge Vault",
            status: "active"
        },

        {
            id: "laboratory",
            name: "Laboratories",
            status: "preview"
        },

        {
            id: "settings",
            name: "Settings",
            status: "active"
        }

    ]

};

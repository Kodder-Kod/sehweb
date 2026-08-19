"use client";

import { useEffect } from "react";


const TawkSetup = () => {
    useEffect(() => {
        if (typeof window !== "undefined") {
            const checkTawkReady = setInterval(() => {
                if (window.Tawk_API && typeof window.Tawk_API.onLoad === "function") {
                    clearInterval(checkTawkReady);

                    // Set visitor info
                    window.Tawk_API.visitor = {
                        name: "Sabatia Eye Hospital",
                        email: "sabatiaeyehospital@gmail.com",
                    };

                    // onLoad callback
                    window.Tawk_API.onLoad = function () {
                        console.log("Tawk.to loaded");
                    };

                    // Status change listener
                    window.Tawk_API.onStatusChange = function (status) {
                        console.log("Tawk.to status:", status);
                        if (status === "online") {
                            window.Tawk_API.showWidget();
                        }
                    };
                }
            }, 300);
        }
    }, []);

    return null; // No UI needed, it just runs the effect
}


export default TawkSetup
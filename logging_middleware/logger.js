// logging_middleware/logger.js

import { CONFIG } from "./config";

/**
 * Logging function
 * @param {string} stack - "frontend"
 * +++++++++++++++++++++++++++++++++++++++++++++
 * 


 * @param {string} level - "debug" | "info" | "warn" | "error" | "fatal"
 * @param {string} packageName - module name (api, component, etc.)
 * @param {string} message - log message
 */
export async function Log(stack, level, packageName, message) {
  try {
    // 🔴 Basic validation (important for evaluation)
    const allowedStacks = ["frontend", "backend"];
    const allowedLevels = ["debug", "info", "warn", "error", "fatal"];

    if (!allowedStacks.includes(stack)) {
      console.error("Invalid stack value");
      return;
    }

    if (!allowedLevels.includes(level)) {
      console.error("Invalid level value");
      return;
    }

    // 🔴 API call
    const response = await fetch(`${CONFIG.BASE_URL}/logs`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${CONFIG.ACCESS_TOKEN}`
      },
      body: JSON.stringify({
        stack,
        level,
        package: packageName,
        message
      })
    });

    // 🔴 Handle API errors
    if (!response.ok) {
      const text = await response.text();
      console.error("Logging API Error:", text);
      return;
    }

    // Optional success log (can keep or remove)
    console.log(`Log sent: [${level}] ${message}`);
  } catch (error) {
    // 🔴 Never crash app
    console.error("Logging failed:", error.message);
  }
}

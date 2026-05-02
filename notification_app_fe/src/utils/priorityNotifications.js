// src/utils/priorityNotifications.js

import { CONFIG } from "../../../logging_middleware/config";
import { Log } from "../../../logging_middleware/logger";

// 🔴 Assign weights
const TYPE_WEIGHTS = {
  Placement: 3,
  Result: 2,
  Event: 1
};

// 🔴 Fetch notifications from API
async function fetchNotifications() {
  try {
    const response = await fetch(
      "http://20.207.122.201/evaluation-service/notifications",
      {
        headers: {
          Authorization: `Bearer ${CONFIG.ACCESS_TOKEN}`
        }
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch notifications");
    }

    const data = await response.json();

    await Log("frontend", "info", "api", "Fetched notifications");

    return data.notifications || [];
  } catch (error) {
    await Log("frontend", "error", "api", error.message);
    console.error(error);
    return [];
  }
}

// 🔴 Calculate priority score
function calculatePriority(notification) {
  const weight = TYPE_WEIGHTS[notification.Type] || 0;

  const timestamp = new Date(notification.Timestamp).getTime();

  return {
    ...notification,
    priority: weight * 1000000000000 + timestamp
  };
}

// 🔴 Get Top N notifications
export async function getTopNotifications(limit = 10) {
  const notifications = await fetchNotifications();

  const processed = notifications.map(calculatePriority);

  // 🔴 Sort by priority DESC
  processed.sort((a, b) => b.priority - a.priority);

  const top = processed.slice(0, limit);

  await Log("frontend", "info", "logic", "Computed top notifications");

  return top;
}

// 🔴 Test function (for console)
export async function testTopNotifications() {
  const top = await getTopNotifications(10);

  console.log("🔝 Top Notifications:");

  top.forEach((n, index) => {
    console.log(
      `${index + 1}. [${n.Type}] ${n.Message} (${n.Timestamp})`
    );
  });
}
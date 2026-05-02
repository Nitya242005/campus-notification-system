// src/services/notificationService.js

// 🔴 Dummy notifications
const dummyNotifications = [
  {
    ID: "1",
    Type: "Placement",
    Message: "Google hiring for SDE",
    Timestamp: "2026-04-22 18:10:00"
  },
  {
    ID: "2",
    Type: "Result",
    Message: "Mid sem results released",
    Timestamp: "2026-04-22 17:50:00"
  },
  {
    ID: "3",
    Type: "Event",
    Message: "Tech fest this weekend",
    Timestamp: "2026-04-22 17:30:00"
  },
  {
    ID: "4",
    Type: "Placement",
    Message: "Amazon hiring drive",
    Timestamp: "2026-04-22 18:05:00"
  },
  {
    ID: "5",
    Type: "Result",
    Message: "Project review scheduled",
    Timestamp: "2026-04-22 17:20:00"
  },
  {
    ID: "6",
    Type: "Event",
    Message: "Guest lecture on AI",
    Timestamp: "2026-04-22 17:10:00"
  },
  {
    ID: "7",
    Type: "Placement",
    Message: "Microsoft internship open",
    Timestamp: "2026-04-22 18:15:00"
  },
  {
    ID: "8",
    Type: "Event",
    Message: "Hackathon announcement",
    Timestamp: "2026-04-22 17:40:00"
  },
  {
    ID: "9",
    Type: "Result",
    Message: "Assignment grades updated",
    Timestamp: "2026-04-22 17:25:00"
  },
  {
    ID: "10",
    Type: "Placement",
    Message: "TCS hiring update",
    Timestamp: "2026-04-22 18:00:00"
  }
];

/**
 * Simulate API
 */
export async function fetchNotifications({
  page = 1,
  limit = 10,
  type = ""
} = {}) {
  return new Promise((resolve) => {
    setTimeout(() => {
      let data = [...dummyNotifications];

      // 🔴 Filter
      if (type) {
        data = data.filter((n) => n.Type === type);
      }

      // 🔴 Pagination
      const start = (page - 1) * limit;
      const end = start + limit;

      resolve(data.slice(start, end));
    }, 500); // simulate loading
  });
}


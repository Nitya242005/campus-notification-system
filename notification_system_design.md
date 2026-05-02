# Stage 1 — Priority Notification System Design

## 🔹 Problem Statement

Users receive a large number of notifications and often miss important ones. The goal is to display the top 'N' most important unread notifications based on priority.

---

## 🔹 Approach

### 1. Data Source

Notifications are fetched from the provided API:
GET /evaluation-service/notifications

Each notification contains:

* ID
* Type (Event, Result, Placement)
* Message
* Timestamp

---

### 2. Priority Calculation

Priority is determined using:

#### a) Type Weight

* Placement → 3
* Result → 2
* Event → 1

#### b) Recency

* More recent notifications are more important

---

### 3. Priority Formula

Priority Score is calculated as:

priority = (type_weight × large_constant) + timestamp

This ensures:

* Type importance dominates
* Recency resolves ties

---

### 4. Sorting Strategy

Steps:

1. Fetch notifications
2. Assign priority score
3. Sort in descending order of priority
4. Select top N (default = 10)

---

## 🔹 Logging

Logging middleware is used to track:

* API fetch success/failure
* Priority computation steps

Logs are sent to external logging API with:

* stack: frontend
* level: info/error/debug
* package: api/logic

---

## 🔹 Efficient Handling of Continuous Notifications

When new notifications keep arriving, recomputing everything is inefficient.

### ✅ Optimized Approach: Min Heap (Priority Queue)

* Maintain a Min Heap of size N (e.g., 10)
* Each element stores priority score

### Algorithm:

1. Insert first N notifications into heap
2. For each new notification:

   * Compute priority
   * Compare with smallest element in heap
   * If higher → replace root
3. Heap always contains top N notifications

### Benefits:

* Time Complexity: O(log N) per update
* Efficient for real-time systems
* Avoids full sorting repeatedly

---

## 🔹 Conclusion

The system ensures:

* Important notifications are always visible
* Efficient performance with growing data
* Scalable and real-time ready design



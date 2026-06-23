# Notification System Design
# Stage 1 - Notification System Design

## Objective

The goal is to implement a Priority Inbox for campus notifications. Users receive a large number of notifications related to Placements, Results, and Events. To ensure important notifications are not missed, the system displays the Top 10 highest-priority unread notifications.

---

## Priority Calculation Strategy

Priority is determined using two factors:

1. Notification Type Weight
2. Recency (Timestamp)

### Notification Weights

| Notification Type | Weight |
| ----------------- | ------ |
| Placement         | 3      |
| Result            | 2      |
| Event             | 1      |

Placement notifications are considered the most important, followed by Results and then Events.

### Priority Score Formula

Priority Score = (Weight × Large Constant) + Timestamp

This ensures that:

* Placement notifications always rank above Result notifications.
* Result notifications always rank above Event notifications.
* Within the same notification type, newer notifications rank higher.

---

## Algorithm

1. Fetch notifications from the Notification API.
2. Calculate a priority score for each notification.
3. Sort notifications in descending order of priority score.
4. Select the Top 10 notifications.
5. Display them in the Priority Inbox.

---

## Efficient Maintenance of Top 10 Notifications

New notifications continuously arrive in the system.

Instead of sorting all notifications every time, a Min Heap of size 10 can be maintained.

### Approach

1. Maintain a Min Heap containing the current Top 10 notifications.
2. When a new notification arrives:

   * Calculate its priority score.
   * If the heap contains fewer than 10 notifications, insert it.
   * Otherwise compare it with the minimum-priority notification in the heap.
   * If the new notification has higher priority, remove the minimum element and insert the new notification.

### Complexity

| Operation              | Complexity |
| ---------------------- | ---------- |
| Insert Notification    | O(log 10)  |
| Remove Lowest Priority | O(log 10)  |
| Space Usage            | O(10)      |

This approach efficiently maintains the Top 10 notifications even when a large number of notifications are received.

---

## Logging Strategy

All important operations are logged through the custom logging middleware.

Examples:

* Notification fetch started
* Notification fetch completed
* Priority calculation started
* Priority calculation completed
* Top 10 notifications generated

No direct console logging is used.

---

## Output

The application displays the Top 10 priority notifications sorted based on notification weight and recency.

This implementation satisfies the requirements of Stage 1.

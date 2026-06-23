const WEIGHTS = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

export function calculatePriority(notification) {
  return (
    WEIGHTS[notification.Type] * 10000000000000 +
    new Date(notification.Timestamp).getTime()
  );
}

export function getTopNotifications(notifications, limit = 10) {
  return notifications
    .map((n) => ({
      ...n,
      priority: calculatePriority(n),
    }))
    .sort((a, b) => b.priority - a.priority)
    .slice(0, limit);
}
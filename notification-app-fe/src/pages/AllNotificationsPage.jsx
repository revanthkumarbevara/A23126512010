import { useEffect, useState } from "react";
import { Paper, Typography, Chip } from "@mui/material";
import { fetchNotifications } from "../api/notificationService";

export default function AllNotificationsPage() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetchNotifications().then((data) => {
      const viewed =
        JSON.parse(localStorage.getItem("viewedNotifications")) || [];

      const updated = data.map((n) => ({
        ...n,
        viewed: viewed.includes(n.ID),
      }));

      setNotifications(updated);
    });
  }, []);

  const markViewed = (id) => {
    const viewed =
      JSON.parse(localStorage.getItem("viewedNotifications")) || [];

    if (!viewed.includes(id)) {
      viewed.push(id);
      localStorage.setItem(
        "viewedNotifications",
        JSON.stringify(viewed)
      );
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <Typography variant="h4">
        All Notifications
      </Typography>

      {notifications.map((n) => (
        <Paper
          key={n.ID}
          sx={{ p: 2, mt: 2 }}
          onClick={() => markViewed(n.ID)}
        >
          <Typography variant="h6">
            {n.Message}
          </Typography>

          <Chip
            label={n.viewed ? "Viewed" : "New"}
          />

          <Typography>
            {n.Type}
          </Typography>
        </Paper>
      ))}
    </div>
  );
}
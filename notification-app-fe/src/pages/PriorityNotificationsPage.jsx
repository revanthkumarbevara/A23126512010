import { useEffect, useState } from "react";
import {
  Typography,
  MenuItem,
  Select,
  Paper
} from "@mui/material";

import { fetchNotifications } from "../api/notificationService";
import { getTopNotifications } from "../utils/priorityUtils";

export default function PriorityNotificationsPage() {
  const [type, setType] = useState("All");
  const [limit, setLimit] = useState(10);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetchNotifications().then((data) => {

      let filtered = data;

      if (type !== "All") {
        filtered = data.filter(
          (n) => n.Type === type
        );
      }

      setNotifications(
        getTopNotifications(filtered, limit)
      );
    });
  }, [type, limit]);

  return (
    <div style={{ padding: 20 }}>
      <Typography variant="h4">
        Priority Inbox
      </Typography>

      <Select
        value={type}
        onChange={(e) =>
          setType(e.target.value)
        }
      >
        <MenuItem value="All">All</MenuItem>
        <MenuItem value="Placement">
          Placement
        </MenuItem>
        <MenuItem value="Result">
          Result
        </MenuItem>
        <MenuItem value="Event">
          Event
        </MenuItem>
      </Select>

      <Select
        value={limit}
        onChange={(e) =>
          setLimit(e.target.value)
        }
        sx={{ ml: 2 }}
      >
        <MenuItem value={5}>5</MenuItem>
        <MenuItem value={10}>10</MenuItem>
        <MenuItem value={15}>15</MenuItem>
        <MenuItem value={20}>20</MenuItem>
      </Select>

      {notifications.map((n) => (
        <Paper
          key={n.ID}
          sx={{ p: 2, mt: 2 }}
        >
          <Typography>
            {n.Message}
          </Typography>
          <Typography>
            {n.Type}
          </Typography>
        </Paper>
      ))}
    </div>
  );
}
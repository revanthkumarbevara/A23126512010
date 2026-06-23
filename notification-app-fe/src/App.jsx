import { useEffect, useState } from "react";
import { fetchNotifications } from "./api/notificationService";
import { getTopNotifications } from "./utils/priorityUtils";
import { logger } from "./utils/logger";

function App() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    async function loadNotifications() {
      logger.info("Fetching notifications");

      const data = await fetchNotifications();

      logger.info("Calculating priorities");

      const top10 = getTopNotifications(data, 10);

      setNotifications(top10);

      logger.info("Displaying top notifications");
    }

    loadNotifications();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Stage 1 - Priority Inbox</h1>

      {notifications.map((notification) => (
        <div
          key={notification.ID}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{notification.Type}</h3>
          <p>{notification.Message}</p>
          <small>{notification.Timestamp}</small>
        </div>
      ))}
    </div>
  );
}

export default App;
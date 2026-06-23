export const logger = {
  info(message) {
    const logs = JSON.parse(localStorage.getItem("logs") || "[]");

    logs.push({
      level: "INFO",
      message,
      timestamp: new Date().toISOString(),
    });

    localStorage.setItem("logs", JSON.stringify(logs));
  },
};
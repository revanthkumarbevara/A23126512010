export const logger = {
  info(message) {
    saveLog("INFO", message);
  },

  error(message) {
    saveLog("ERROR", message);
  },
};

function saveLog(level, message) {
  const logs = JSON.parse(localStorage.getItem("logs") || "[]");

  logs.push({
    level,
    message,
    timestamp: new Date().toISOString(),
  });

  localStorage.setItem("logs", JSON.stringify(logs));
}
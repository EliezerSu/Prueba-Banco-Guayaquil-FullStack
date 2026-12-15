export function logError(message, details) {
  const entry = {
    date: new Date().toISOString(),
    message,
    details: String(details ?? ""),
  };
  console.error(entry.date, message, details ?? "");

  // Guarda los últimos 50 errores
  const logs = JSON.parse(localStorage.getItem("errorLog") ?? "[]");
  localStorage.setItem("errorLog", JSON.stringify([...logs, entry].slice(-50)));
}

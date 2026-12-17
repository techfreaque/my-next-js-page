/**
 * Minimal server logger for the slim fork: one JSON line per event on stderr,
 * which `docker logs` collects. No database, no error-log table.
 */

type LogValue = string | number | boolean | null | undefined;

function write(
  level: "info" | "warn" | "error",
  event: string,
  fields: Record<string, LogValue>,
): void {
  process.stderr.write(
    `${JSON.stringify({ time: new Date().toISOString(), level, event, ...fields })}\n`,
  );
}

export const serverLog = {
  info: (event: string, fields: Record<string, LogValue> = {}): void =>
    write("info", event, fields),
  warn: (event: string, fields: Record<string, LogValue> = {}): void =>
    write("warn", event, fields),
  error: (event: string, fields: Record<string, LogValue> = {}): void =>
    write("error", event, fields),
};

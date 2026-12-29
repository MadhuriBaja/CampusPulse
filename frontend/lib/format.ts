const relativeFormatter = new Intl.RelativeTimeFormat("en", { numeric: "auto" })

export function timeAgo(iso: string): string {
  const seconds = Math.round((new Date(iso).getTime() - Date.now()) / 1000)
  const abs = Math.abs(seconds)
  if (abs < 60) return "just now"
  if (abs < 3600) return relativeFormatter.format(Math.round(seconds / 60), "minute")
  if (abs < 86400) return relativeFormatter.format(Math.round(seconds / 3600), "hour")
  return relativeFormatter.format(Math.round(seconds / 86400), "day")
}

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  })
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter((part) => /^[A-Za-z]/.test(part))
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("")
}

import { formatDistanceToNow, format } from "date-fns";

export const timeAgo = (iso: string) => formatDistanceToNow(new Date(iso), { addSuffix: true });
export const shortDate = (iso: string) => format(new Date(iso), "d MMM yyyy");
export const fileSize = (kb: number) => (kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`);

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export function greeting(date = new Date()) {
  const h = date.getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

export function masteryLevel(v: number): "Strong" | "Developing" | "Weak" {
  if (v >= 70) return "Strong";
  if (v >= 50) return "Developing";
  return "Weak";
}

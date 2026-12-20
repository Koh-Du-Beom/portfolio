import { projects } from "@/data/projects";

// Longitude follows the project list. Adjacent labels sit on different parallels.
const latitudes: Record<string, number> = {
  "dpre-front": -4, onprem: 29, "korea-slope": -25,
  "news-insight-agent": 18, skala: -18, capstone: 20, "capstone-4k-video": -32,
};
export const step = Math.PI * 2 / projects.length;
export const latitude = (i: number) => (latitudes[projects[i].id] ?? 0) * Math.PI / 180;
export const wrap = (i: number) => (i % projects.length + projects.length) % projects.length;

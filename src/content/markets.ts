import type { Market } from "./types";

/** GCC cities we serve. Coordinates are real and drive the footer radar (distance + bearing from the studio). */
export const markets: Market[] = [
  { name: "Dubai", latitude: 25.2048, longitude: 55.2708 },
  { name: "Sharjah", latitude: 25.3463, longitude: 55.4209 },
  { name: "Doha", latitude: 25.2854, longitude: 51.531 },
  { name: "Manama", latitude: 26.2285, longitude: 50.586 },
  { name: "Muscat", latitude: 23.588, longitude: 58.3829 },
  { name: "Riyadh", latitude: 24.7136, longitude: 46.6753 },
  { name: "Kuwait City", latitude: 29.3759, longitude: 47.9774 },
  { name: "Jeddah", latitude: 21.4858, longitude: 39.1925 },
];

/** Words in the scrolling marquee. */
export const marqueeCities = [
  "Abu Dhabi",
  "Dubai",
  "Sharjah",
  "Umm Al Quwain",
  "Al Ain",
  "Fujairah",
  "Ras Al Khaimah",
  "Ajman",
];

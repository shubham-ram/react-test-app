import axios from "axios";

// Mock destination data – simulates what an API would return
const DESTINATIONS = [
  { id: 1, name: "Paris", country: "France", emoji: "🗼" },
  { id: 2, name: "Tokyo", country: "Japan", emoji: "🏯" },
  { id: 3, name: "New York", country: "United States", emoji: "🗽" },
  { id: 4, name: "London", country: "United Kingdom", emoji: "🎡" },
  { id: 5, name: "Dubai", country: "UAE", emoji: "🏙️" },
  { id: 6, name: "Sydney", country: "Australia", emoji: "🐨" },
  { id: 7, name: "Rome", country: "Italy", emoji: "🏛️" },
  { id: 8, name: "Barcelona", country: "Spain", emoji: "⛪" },
  { id: 9, name: "Bali", country: "Indonesia", emoji: "🌴" },
  { id: 10, name: "Bangkok", country: "Thailand", emoji: "🛕" },
  { id: 11, name: "Istanbul", country: "Turkey", emoji: "🕌" },
  { id: 12, name: "Singapore", country: "Singapore", emoji: "🦁" },
  { id: 13, name: "Amsterdam", country: "Netherlands", emoji: "🌷" },
  { id: 14, name: "Prague", country: "Czech Republic", emoji: "🏰" },
  { id: 15, name: "Santorini", country: "Greece", emoji: "🏖️" },
  { id: 16, name: "Maldives", country: "Maldives", emoji: "🏝️" },
  { id: 17, name: "Cairo", country: "Egypt", emoji: "🐫" },
  { id: 18, name: "Marrakech", country: "Morocco", emoji: "🕌" },
  { id: 19, name: "Reykjavik", country: "Iceland", emoji: "🧊" },
  { id: 20, name: "Kyoto", country: "Japan", emoji: "⛩️" },
];

/**
 * Simulates an API call to search destinations.
 * Uses axios.get with a CancelToken to demonstrate realistic HTTP patterns,
 * but falls back to local filtering since we don't have a real backend.
 */
export const searchDestinations = async (query, cancelToken) => {
  // Simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 200));

  // Check if the request was cancelled during the delay
  if (cancelToken?.token?.reason) {
    throw new axios.Cancel("Request cancelled");
  }

  const normalizedQuery = query.toLowerCase().trim();

  if (!normalizedQuery) {
    return [];
  }

  const results = DESTINATIONS.filter(
    (dest) =>
      dest.name.toLowerCase().includes(normalizedQuery) ||
      dest.country.toLowerCase().includes(normalizedQuery)
  );

  return results;
};

/**
 * Returns a curated list of popular destinations for display.
 */
export const getPopularDestinations = () => {
  return DESTINATIONS.filter((d) =>
    ["Paris", "Tokyo", "Bali", "Santorini"].includes(d.name)
  );
};

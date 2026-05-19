/**
 * Vibrant user colors for collaborative presence.
 * Each collaborator gets a unique color from this palette.
 */
export const USER_COLORS = [
  '#EF4444', '#F97316', '#F59E0B', '#22C55E',
  '#14B8A6', '#06B6D4', '#3B82F6', '#6366F1',
  '#8B5CF6', '#A855F7', '#EC4899', '#F43F5E',
  '#10B981', '#0EA5E9', '#D946EF', '#FB923C',
];

/**
 * Get a deterministic color based on a string (e.g. username or clientId).
 * @param {string} str - Input string
 * @returns {string} Hex color
 */
export function getColorFromString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return USER_COLORS[Math.abs(hash) % USER_COLORS.length];
}

/**
 * Get a random color from the palette.
 * @returns {string} Hex color
 */
export function getRandomColor() {
  return USER_COLORS[Math.floor(Math.random() * USER_COLORS.length)];
}

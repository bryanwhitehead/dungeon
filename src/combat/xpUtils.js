// utils/xpUtils.js

const ranks = [
  "Novice",
  "Apprentice",
  "Initiate",
  "Adventurer",
  "Warden",
  "Rogue",
  "Warrior",
  "Champion",
  "Slayer",
  "Master",
  "Grandmaster Elder",
  "Warlord Sir"
];

// Cumulative XP thresholds for each rank (1.5x scaling)
const xpCumulativeThresholds = [
  0,    // Novice
  100,  // Apprentice
  250,  // Initiate
  475,  // Adventurer
  813,  // Warden
  1319, // Rogue
  2078, // Warrior
  3217, // Champion
  4925, // Slayer
  7487, // Master
  11330, // Grandmaster Elder
  17095 // Warlord Sir
];

/**
 * Returns the rank name based on XP. Defaults XP to 0 if invalid or missing.
 * @param {number|string} xpValue - player's XP
 * @param {string} name - optional honorific appended to the top rank
 * @returns {string} rank title (with name if maxed)
 */
export function getRankByXp(xpValue, name = 'Hero') {
  // Safely coerce XP to a number and default to 0
  const xp = Number(xpValue) || 0;

  // Iterate thresholds starting at index 1
  for (let i = 1; i < xpCumulativeThresholds.length; i++) {
    if (xp < xpCumulativeThresholds[i]) {
      return ranks[i - 1];
    }
  }

  // If XP exceeds all thresholds, return top rank + name
  return `${ranks[ranks.length - 1]} ${name}`;
}

export { xpCumulativeThresholds };

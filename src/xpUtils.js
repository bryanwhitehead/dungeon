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

// Precomputed cumulative XP needed for each rank (1.5x scaling)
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

export const getRankByXp = (xp, name = 'Hero') => {
  for (let i = 0; i < xpCumulativeThresholds.length; i++) {
    if (xp < xpCumulativeThresholds[i]) {
      return ranks[i - 1] || ranks[0];
    }
  }
  return `${ranks[ranks.length - 1]} ${name}`;
};

export { xpCumulativeThresholds };
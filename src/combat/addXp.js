import { xpCumulativeThresholds } from './xpUtils'; // adjust if needed

export const addXp = (player, setPlayer, gainedXp) => {
  const currentXp = player.xp || 0;
  const totalXp = currentXp + gainedXp;

  // Determine new level based on cumulative thresholds
  let newLevel = 1;
  for (let i = 1; i < xpCumulativeThresholds.length; i++) {
    if (totalXp < xpCumulativeThresholds[i]) break;
    newLevel = i;
  }

  const nextThreshold = xpCumulativeThresholds[newLevel] || Infinity;

  console.log(`🎖️ Gained ${gainedXp} XP → Total XP: ${totalXp}, Level: ${newLevel}`);

  // Update player state
  setPlayer(prev => ({
    ...prev,
    xp: totalXp,
    level: newLevel,
    xpToNext: nextThreshold
  }));
};

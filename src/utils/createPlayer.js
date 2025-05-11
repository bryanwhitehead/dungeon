import { getRankByXp } from '../combat/xpUtils'; // Make sure you have this

export const createPlayer = (spawnX, spawnY, name = 'Hero') => ({
  name,
  x: spawnX,
  y: spawnY,
  gold: 0,
  xp: 0,
  rank: 'Novice', // default
  visitedRooms: new Set(),
});
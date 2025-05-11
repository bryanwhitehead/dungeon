import { createDungeon } from './createDungeon';

export const generateDungeonLevels = () => {
  return Array.from({ length: 25 }, (_, levelIndex) => {
    const map = createDungeon(50, 37);
    const floorTiles = map.flat().filter(tile => tile.type === 'floor');

    const getRandomFloorTile = () => {
      if (floorTiles.length === 0) return null;
      return floorTiles[Math.floor(Math.random() * floorTiles.length)];
    };

    let stairsUp = null, stairsDown = null;
    // Stairs logic (as-is)...

    // Chests logic (as-is)...

    return { level: levelIndex, map, stairsUp, stairsDown, chests };
  });
};
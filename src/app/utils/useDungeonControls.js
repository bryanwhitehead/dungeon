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

    if (levelIndex === 0) {
      stairsUp = getRandomFloorTile();
      stairsDown = getRandomFloorTile();
      if (stairsUp) stairsUp.type = 'stairsUp';
      if (stairsDown) stairsDown.type = 'stairsDown';
    } else if (levelIndex === 24) {
      stairsUp = getRandomFloorTile();
      if (stairsUp) stairsUp.type = 'stairsUp';
    } else {
      stairsUp = getRandomFloorTile();
      stairsDown = getRandomFloorTile();
      if (stairsUp) stairsUp.type = 'stairsUp';
      if (stairsDown) stairsDown.type = 'stairsDown';
    }

    const chests = [];
    const validChestTiles = floorTiles.filter(tile => {
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          const neighbor = map[tile.y + dy]?.[tile.x + dx];
          if (neighbor && neighbor.type !== 'floor' && neighbor.type !== 'chest') {
            return false;
          }
        }
      }
      return true;
    });

    const numChests = Math.floor(Math.random() * 4) + 2;
    for (let i = 0; i < numChests; i++) {
      const chestTile = validChestTiles[Math.floor(Math.random() * validChestTiles.length)];
      if (!chestTile) break;
      chestTile.type = 'chest';
      const levelForLoot = Math.max(1, levelIndex);
      const minGold = 5 + ((levelForLoot - 1) * ((300 - 5) / 23));
      const maxGold = 20 + ((levelForLoot - 1) * ((1000 - 20) / 23));
      const goldAmount = Math.floor(Math.random() * (maxGold - minGold + 1)) + minGold;
      chests.push({ x: chestTile.x, y: chestTile.y, gold: goldAmount });
    }

    return { level: levelIndex, map, stairsUp, stairsDown, chests };
  });
};

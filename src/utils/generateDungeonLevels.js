import { createDungeon } from './createDungeon';
import { placeObjects } from './placeObjects';

export const generateDungeonLevels = (width = 50, height = 37) => {
  return Array.from({ length: 25 }, (_, levelIndex) => {
    const {
      map,
      rooms,
      visitedRooms,
      visitedTiles,
      floorChar,
      floorColor,
      monsters
    } = createDungeon(width, height);

    const floorTiles = map.flat().filter(tile => tile.type === 'floor' && tile.roomId !== undefined);
    const getRandomFloorTile = () => floorTiles[Math.floor(Math.random() * floorTiles.length)];

    let stairsUp = null, stairsDown = null;
    if (levelIndex === 0) {
      stairsUp = getRandomFloorTile();
      stairsDown = getRandomFloorTile();
    } else if (levelIndex === 24) {
      stairsUp = getRandomFloorTile();
    } else {
      stairsUp = getRandomFloorTile();
      stairsDown = getRandomFloorTile();
    }

    if (stairsUp) stairsUp.type = 'stairsUp';
    if (stairsDown) stairsDown.type = 'stairsDown';

    // const placed = placeObjects(map, levelIndex, [
    //   { type: 'chest', count: Math.floor(Math.random() * 4) + 2 },
    //   { type: 'fountain', count: 1, chance: 0.3 },
    //   { type: 'food', count: 3 },
    //   { type: 'armor', count: 3, chance: 1.0 },
    // ]);

    const objects = [...monsters];

    return {
      levelIndex,
      map,
      rooms,
      stairsUp,
      stairsDown,
      objects,
      floorChar,
      floorColor,
      visitedRooms,
      visitedTiles,
    };
  });
};

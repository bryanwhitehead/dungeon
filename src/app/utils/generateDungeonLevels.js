import { createDungeon } from './createDungeon';
import { createFloor } from './createFloor';
import { createChests } from './createObject';
import { placeObjects } from './placeObjects';

export const generateDungeonLevels = (width = 50, height = 37) => {
  return Array.from({ length: 25 }, (_, levelIndex) => {
    const { map, rooms } = createDungeon(width, height);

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

// Place chests, food, fountains
const objects = placeObjects(map, levelIndex, [
  { type: 'chest', count: Math.floor(Math.random() * 4) + 2 },
  { type: 'fountain', count: 1, chance: 0.3 },
  { type: 'food', count: 3 },
]);

// THEN add stairs manually
if (stairsUp) {
  objects.push({
    x: stairsUp.x,
    y: stairsUp.y,
    type: 'stairsUp',
    pickupable: false,
    blocking: false
  });
}
if (stairsDown) {
  objects.push({
    x: stairsDown.x,
    y: stairsDown.y,
    type: 'stairsDown',
    pickupable: false,
    blocking: false
  });
}

const { char: floorChar, color: floorColor } = createFloor();

return { level: levelIndex, map, rooms, stairsUp, stairsDown, objects, floorChar, floorColor };
  });
};

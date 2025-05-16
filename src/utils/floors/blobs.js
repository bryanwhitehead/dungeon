// utils/floors/blobs.js

/**
 * Carve a kidney-shaped room by overlapping two circles.
 * @param {Array<Array<{x:number,y:number,type:string,roomId?:number}>>} map  - your dungeon map grid
 * @param {number} offsetX  - top-left X coordinate of the bounding box
 * @param {number} offsetY  - top-left Y coordinate of the bounding box
 * @param {number} roomW    - room width in tiles
 * @param {number} roomH    - room height in tiles
 * @param {number} roomId   - unique identifier for the room
 */
export function carveKidneyRoom(map, offsetX, offsetY, roomW, roomH, roomId) {
  // Base radius is half the smaller dimension
  const baseRadius = Math.min(roomW, roomH) / 2;

  // Define two circle centers along the horizontal axis
  const c1 = {
    x: offsetX + Math.floor(roomW * 0.3),
    y: offsetY + Math.floor(roomH * 0.5),
  };
  const c2 = {
    x: offsetX + Math.floor(roomW * 0.7),
    y: offsetY + Math.floor(roomH * 0.5),
  };

  // Randomize each radius a bit for organic variance
  const r1 = Math.floor(baseRadius * (0.8 + Math.random() * 0.4));
  const r2 = Math.floor(baseRadius * (0.8 + Math.random() * 0.4));

  // Compute carve bounds
  const minX = Math.min(c1.x - r1, c2.x - r2);
  const maxX = Math.max(c1.x + r1, c2.x + r2);
  const minY = Math.min(c1.y - r1, c2.y - r2);
  const maxY = Math.max(c1.y + r1, c2.y + r2);

  // Carve floor for any tile inside either circle
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      const inCircle1 = (x - c1.x) ** 2 + (y - c1.y) ** 2 <= r1 * r1;
      const inCircle2 = (x - c2.x) ** 2 + (y - c2.y) ** 2 <= r2 * r2;
      if ((inCircle1 || inCircle2) && map[y]?.[x]) {
        map[y][x] = { x, y, type: 'floor', roomId };
      }
    }
  }
}

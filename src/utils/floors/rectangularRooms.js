// utils/floors/rectangularRooms.js

/**
 * Carve a plain rectangle room into your map.
 * @param {Tile[][]} map
 * @param {number} x   – top-left X
 * @param {number} y   – top-left Y
 * @param {number} w   – width
 * @param {number} h   – height
 * @param {number} roomId
 */
export function carveRectangularRoom(map, x, y, w, h, roomId) {
  for (let ry = y; ry < y + h; ry++) {
    for (let rx = x; rx < x + w; rx++) {
      if (map[ry]?.[rx]) {
        map[ry][rx] = { x: rx, y: ry, type: 'floor', roomId };
      }
    }
  }
}

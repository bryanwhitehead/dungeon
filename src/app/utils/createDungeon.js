import { createFloor } from './createFloor';  // Import this at the top

export const createDungeon = (width, height) => {
  const padding = 2;
  const roomGridWidth = Math.floor(Math.random() * 3) + 3;  // 3–5
  const roomGridHeight = Math.floor(Math.random() * 1) + 3; // 3–4
  const tileWidth = width - padding * 2;
  const tileHeight = height - padding * 2;
  const sectionWidth = Math.floor(tileWidth / roomGridWidth);
  const sectionHeight = Math.floor(tileHeight / roomGridHeight);

  const map = Array.from({ length: height }, (_, y) =>
    Array.from({ length: width }, (_, x) => ({ x, y, type: 'wall' }))
  );

  const carveHorizontalTunnel = (x1, x2, y) => {
    for (let x = Math.min(x1, x2); x <= Math.max(x1, x2); x++) {
      if (map[y] && map[y][x]) map[y][x].type = 'floor';
    }
  };

  const carveVerticalTunnel = (y1, y2, x) => {
    for (let y = Math.min(y1, y2); y <= Math.max(y1, y2); y++) {
      if (map[y] && map[y][x]) map[y][x].type = 'floor';
    }
  };

  const rooms = [];
  let roomId = 0;

  for (let y = 0; y < roomGridHeight; y++) {
    for (let x = 0; x < roomGridWidth; x++) {
      if (Math.random() > 0.2) {
        const roomW = Math.floor(Math.random() * (sectionWidth - 4)) + 4;
        const roomH = Math.floor(Math.random() * (sectionHeight - 4)) + 4;
        const roomX = padding + x * sectionWidth + 1;
        const roomY = padding + y * sectionHeight + 1;

        if (roomX + roomW >= width - padding || roomY + roomH >= height - padding) continue;

        const room = { id: roomId++, x: roomX, y: roomY, width: roomW, height: roomH };
        rooms.push(room);

        for (let ry = roomY; ry < roomY + roomH; ry++) {
          for (let rx = roomX; rx < roomX + roomW; rx++) {
            map[ry][rx] = { x: rx, y: ry, type: 'floor', roomId: room.id };
          }
        }
      }
    }
  }

  for (let i = 1; i < rooms.length; i++) {
    const prev = rooms[i - 1];
    const curr = rooms[i];
    const prevCenter = { x: Math.floor(prev.x + prev.width / 2), y: Math.floor(prev.y + prev.height / 2) };
    const currCenter = { x: Math.floor(curr.x + curr.width / 2), y: Math.floor(curr.y + curr.height / 2) };

    if (Math.random() < 0.5) {
      carveHorizontalTunnel(prevCenter.x, currCenter.x, prevCenter.y);
      carveVerticalTunnel(prevCenter.y, currCenter.y, currCenter.x);
    } else {
      carveVerticalTunnel(prevCenter.y, currCenter.y, prevCenter.x);
      carveHorizontalTunnel(prevCenter.x, currCenter.x, currCenter.y);
    }
  }

  // Generate consistent floorChar and floorColor for the level
  const { char: floorChar, color: floorColor } = createFloor();

  return { map, rooms, floorChar, floorColor };
};

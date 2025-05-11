import { tileStyles } from './tileStyles';
import { armorDatabase } from '../items/armorDatabase';
import { weaponDatabase } from '../items/weaponDatabase';

let fountainFrame = 0;

const fountainFrames = [
  // Frame 0 - Bubble starts in the middle, rises a bit
  [
    { char: '·', dx: 0, dy: -3 },
    { char: 'u', dx: 0, dy: 3 },
    { char: '_', dx: 0, dy: 1 }
  ],
  // Frame 1 - Bubble rises higher and starts to drift left
  [
    { char: '°', dx: -2, dy: -4 },
    { char: 'u', dx: 0, dy: 3 },
    { char: '_', dx: 0, dy: 1 }
  ],
  // Frame 2 - Bubble reaches the top and moves further left
  [
    { char: '·', dx: -4, dy: -5 },
    { char: 'u', dx: 0, dy: 3 },
    { char: '_', dx: 0, dy: 1 }
  ],
  // Frame 3 - Bubble resets, no bubble this frame
  [
    { char: ' ', dx: 0, dy: -3 },
    { char: 'u', dx: 0, dy: 3 },
    { char: '_', dx: 0, dy: 1 }
  ],
  // Frame 4 - Bubble starts in the middle again, this time drifting right
  [
    { char: '·', dx: 0, dy: -3 },
    { char: 'u', dx: 0, dy: 3 },
    { char: '_', dx: 0, dy: 1 }
  ],
  // Frame 5 - Bubble rises higher and starts to drift right
  [
    { char: '°', dx: 2, dy: -4 },
    { char: 'u', dx: 0, dy: 3 },
    { char: '_', dx: 0, dy: 1 }
  ],
  // Frame 6 - Bubble reaches the top and moves further right
  [
    { char: '·', dx: 4, dy: -5 },
    { char: 'u', dx: 0, dy: 3 },
    { char: '_', dx: 0, dy: 1 }
  ],
  // Frame 7 - Bubble resets, no bubble this frame
  [
    { char: ' ', dx: 0, dy: -3 },
    { char: 'u', dx: 0, dy: 3 },
    { char: '_', dx: 0, dy: 1 }
  ],
];

const revealAdjacentRooms = (level, player) => {
  const { map, visitedRooms } = level;
  const radius = 1;

  map.forEach(row => {
      row.forEach(tile => {
          if (tile.roomId !== undefined && !visitedRooms.has(tile.roomId)) {
              const dx = Math.abs(tile.x - player.x);
              const dy = Math.abs(tile.y - player.y);
              
              // Reveal the whole room if the player is within 1 tile
              if (dx <= radius + 1 && dy <= radius + 1) {
                  visitedRooms.add(tile.roomId);
              }
          }
      });
  });
};

export const renderDungeon = (ctx, level, player, objects = []) => {
  const { map, floorChar, floorColor, visitedRooms } = level;
  if (!ctx || !map || !player) return;

  const tileSize = 16;
  ctx.font = `${tileSize - 2}px monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.fillStyle = 'black';
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

  revealAdjacentRooms(level, player);
  
  const checkAdjacentRooms = (level, tile) => {
    const x = tile.x;
    const y = tile.y;
    const map = level.map;
    const visitedRooms = level.visitedRooms;
  
    const neighbors = [
      map[y]?.[x - 1],
      map[y]?.[x + 1],
      map[y - 1]?.[x],
      map[y + 1]?.[x],
      map[y - 1]?.[x - 1],
      map[y - 1]?.[x + 1],
      map[y + 1]?.[x - 1],
      map[y + 1]?.[x + 1],
    ];
  
    return neighbors.some(n => n?.roomId !== undefined && visitedRooms.has(n.roomId));
  };

  const isWithinPlayerRadius = (tile, player, radius = 2) => {
    const dx = Math.abs(tile.x - player.x);
    const dy = Math.abs(tile.y - player.y);
    return dx <= radius && dy <= radius;
  };

  fountainFrame = (fountainFrame + 1) % fountainFrames.length;

  const isNearVisitedRoom = (tile, level) => {
    const { visitedRooms, map } = level;

    // Check all 8 possible neighbor directions
    const directions = [
        [0, -1], [0, 1], [-1, 0], [1, 0], // Cardinal directions
        [-1, -1], [1, -1], [-1, 1], [1, 1] // Diagonals
    ];

    // Check if any neighboring tile is part of a visited room
    return directions.some(([dx, dy]) => {
        const neighbor = map[tile.y + dy]?.[tile.x + dx];
        return neighbor?.roomId !== undefined && visitedRooms.has(neighbor.roomId);
    });
};
  
  map.forEach(row => {
    row.forEach(tile => {
      const x = tile.x * tileSize + tileSize / 2;
      const y = tile.y * tileSize + tileSize / 2;
  
      
      const isRoomTile = tile.roomId !== undefined;
      const isVisitedRoom = isRoomTile ? level.visitedRooms.has(tile.roomId) : false;
      const isNearRoomTile = isRoomTile && isNearVisitedRoom(tile, level);
      const isHallwayVisible = !isRoomTile && (
        isWithinPlayerRadius(tile, player, 2) || level.visitedTiles.has(`${tile.x},${tile.y}`) || isNearRoomTile
      );

      // 🧱 Optional: show wall if adjacent to a visited room
      const isAdjacentToVisitedRoom = checkAdjacentRooms(level, tile);
  
      const isEdgeWall = tile.x === 0 || tile.y === 0 || tile.x === map[0].length - 1 || tile.y === map.length - 1;
  
      // 👻 HIDE everything unless it's part of or next to a visited room
      if (!isVisitedRoom && !isAdjacentToVisitedRoom && !isHallwayVisible) {
        ctx.fillStyle = '#111';
        ctx.fillRect(x - tileSize / 2, y - tileSize / 2, tileSize, tileSize);
        return;
      }
  
      if (tile.type === 'wall') {
        const hasFloorNeighbor = checkFloorNeighbors(map, tile); // ✅ ADD THIS
const char = getWallChar(map, tile);

ctx.fillStyle = hasFloorNeighbor ? 'lightgray' : '#333';

        if (char === '═') {
          // ✨ Stretch horizontal wall wider by drawing it twice
          ctx.fillText(char, x - tileSize / 4, y); // left half
          ctx.fillText(char, x + tileSize / 4, y); // right half
        } else {
          // Normal for all other walls
          ctx.fillText(char, x, y);
        }
  
      } else if (tile.type === 'floor') {
        ctx.fillStyle = floorColor;
        ctx.fillText(floorChar, x, y);
  
      } else if (tile.type === 'stairsUp') {
        ctx.fillStyle = tileStyles.stairsUp.color;
        ctx.fillText('┌─┐', x, y - 8);
        ctx.fillText('│^│', x, y);
        ctx.fillText('└─┘', x, y + 8);
  
      } else if (tile.type === 'stairsDown') {
        ctx.fillStyle = tileStyles.stairsDown.color;
        ctx.fillText('┌─┐', x, y - 8);
        ctx.fillText('│v│', x, y);
        ctx.fillText('└─┘', x, y + 8);
      }
    });
  });
  
  // Draw objects
  objects.forEach(obj => {
    const x = obj.x * tileSize;
    const y = obj.y * tileSize;
    const tile = map[obj.y][obj.x];

    // Determine if the object is in a visible area
    const isRoomTile = tile.roomId !== undefined;
    const isVisitedRoom = isRoomTile && level.visitedRooms.has(tile.roomId);
    const isNearRoomTile = isRoomTile && isNearVisitedRoom(tile, level);
    const isHallwayVisible = !isRoomTile && (
      isWithinPlayerRadius(tile, player, 2) || level.visitedTiles.has(`${tile.x},${tile.y}`) || isNearRoomTile
    );

    // Skip if the object is not in a visible area
    if (!isVisitedRoom && !isNearRoomTile && !isHallwayVisible) return;

    let color = 'white';
    let char = '?';

    // Handle specific object types
    if (obj.type === 'armor') {
        const armorData = armorDatabase[obj.itemId];
        color = armorData?.color || tileStyles.armor.color || 'gray';
        char = armorData?.char || tileStyles.armor.char || ']';

    } else if (obj.type === 'fountain') {
        const frame = fountainFrames[fountainFrame];
        const centerX = x + tileSize / 2;
        const centerY = y + tileSize / 2;

        frame.forEach(part => {
            ctx.fillStyle = (part.char === 'u' || part.char === '_') ? 'gray' : 'deepskyblue';
            ctx.fillText(part.char, centerX + part.dx, centerY + part.dy);
        });
        return;

    } else if (obj.type === 'weapon') {
        const weaponData = weaponDatabase[obj.itemId];
        color = weaponData?.color || tileStyles.weapon?.color || 'white';
        char = weaponData?.char || tileStyles.weapon?.char || '/';

    } else if (tileStyles[obj.type]) {
        color = tileStyles[obj.type].color;
        char = tileStyles[obj.type].char;

    } else if (obj.hostile || obj.type === 'monster') {
        color = obj.color && CSS.supports('color', obj.color) ? obj.color : 'red';
        char = obj.char || obj.name?.[0] || 'M';
    }

    // Draw the object
    ctx.fillStyle = color;
    ctx.fillText(char, x + tileSize / 2, y + tileSize / 2);
});

  // Draw player
  const playerStyle = tileStyles.player;
  ctx.fillStyle = playerStyle.color;
  ctx.fillText(playerStyle.char, player.x * tileSize + tileSize / 2, player.y * tileSize + tileSize / 2);
};

// Wall character selection
const getWallChar = (map, tile) => {
  const x = tile.x;
  const y = tile.y;

  const isFloor = (tile) => tile?.type !== 'wall';

  const left = isFloor(map[y]?.[x - 1]);
  const right = isFloor(map[y]?.[x + 1]);
  const up = isFloor(map[y - 1]?.[x]);
  const down = isFloor(map[y + 1]?.[x]);

  if (down && right && !up && !left) return '╝';
  if (down && left && !up && !right) return '╚';
  if (up && right && !down && !left) return '╗';
  if (up && left && !down && !right) return '╔';
  if ((left || right) && !(up || down)) return '║';
  if ((up || down) && !(left || right)) return '═';
  return '#';
};

// Floor neighbor check (with diagonals)
const checkFloorNeighbors = (map, tile) => {
  const x = tile.x;
  const y = tile.y;

  const isFloor = (tile) => tile?.type === 'floor' || tile?.type?.startsWith('stairs');

  return (
    isFloor(map[y]?.[x - 1]) || isFloor(map[y]?.[x + 1]) ||
    isFloor(map[y - 1]?.[x]) || isFloor(map[y + 1]?.[x]) ||
    isFloor(map[y - 1]?.[x - 1]) || isFloor(map[y - 1]?.[x + 1]) ||
    isFloor(map[y + 1]?.[x - 1]) || isFloor(map[y + 1]?.[x + 1])
  );
};

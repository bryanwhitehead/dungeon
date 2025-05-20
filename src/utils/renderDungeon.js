import { tileStyles } from './tileStyles';
import { armorDatabase } from '../items/armorDatabase';
import { weaponDatabase } from '../items/weaponDatabase';
import { fountainFrames } from './animations/fountainFrames';
import { amuletFrames } from './animations/amuletFrames';

let fountainFrame = 0;
let amuletFrame   = 0;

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
  const { map, floorChar, floorColor, visitedRooms, levelIndex } = level;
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
  const hasFloorNeighbor = checkFloorNeighbors(map, tile);
  const char = getWallChar(map, tile);

  // pick your two tones based on level ranges
  let primary, secondary;
  if (levelIndex < 16) {
    primary   = 'lightgray';
    secondary = '#333';
  } else if (levelIndex <= 22) {
    primary   = 'tan';
    secondary = '#b5651d';
  } else {
    primary   = 'darkred';
    secondary = '#800000';
  }

  // use primary *or* secondary here
  ctx.fillStyle = hasFloorNeighbor ? primary : secondary;

  // x and y are already in pixel coords (center of tile)
  if (char === '═') {
    ctx.fillText(char, x - tileSize/4, y);
    ctx.fillText(char, x + tileSize/4, y);
  } else {
    ctx.fillText(char, x, y);
  }

  return;  // skip the floor-drawing logic below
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

  // —— visibility logic ——
  const isRoomTile      = tile.roomId !== undefined;
  const isVisitedRoom   = isRoomTile && level.visitedRooms.has(tile.roomId);
  const isNearRoomTile  = isRoomTile && isNearVisitedRoom(tile, level);
  const isHallwayVisible = !isRoomTile && (
    isWithinPlayerRadius(tile, player, 2)
    || level.visitedTiles.has(`${tile.x},${tile.y}`)
    || isNearRoomTile
  );
  if (!isVisitedRoom && !isNearRoomTile && !isHallwayVisible) return;

  // —— figure out char + baseColor ——
  let char, baseColor;

  if (obj.type === 'armor') {
    const armorData = armorDatabase[obj.itemId];
    char      = armorData?.char    || tileStyles.armor.char    || ']';
    baseColor = armorData?.color   || tileStyles.armor.color   || 'gray';

  } else if (obj.type === 'fountain') {
    // draw fountain frames and bail
    const frame   = fountainFrames[fountainFrame];
    const cx      = x + tileSize / 2;
    const cy      = y + tileSize / 2;
    frame.forEach(p => {
      ctx.fillStyle = (p.char === 'u' || p.char === '_') ? 'gray' : 'deepskyblue';
      ctx.fillText(p.char, cx + p.dx, cy + p.dy);
    });
    return;

  } else if (obj.type === 'amulet') {
  const cx = x + tileSize/2;
  const cy = y + tileSize/2;

  // ◉ circle parameters (you can adjust offsetY to move it up/down)
  const circleScale = 0.15;
  const radius      = tileSize * circleScale;
  const offsetX     = -1;  
  const offsetY     =  5; 

  // ◉ blink every 2s
  const blinkColors = [ obj.color1, obj.color2, obj.color3 ];
  const intervalMs  = 500;
  const idx         = Math.floor(Date.now() / intervalMs) % blinkColors.length;
  const glowColor   = blinkColors[idx] || obj.color;

  // draw the small glowing circle
  ctx.beginPath();
  ctx.arc(cx + offsetX, cy + offsetY, radius, 0, Math.PI * 2);
  ctx.fillStyle = glowColor;
  ctx.fill();

  // ◉ draw the rotated glyph
  const glyphScale = 1.0;               // 50% of tile size
  const angle      = 190 * Math.PI/180; // rotate 190°
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.textAlign    = 'center';
  ctx.textBaseline = 'middle';
  ctx.font         = `${tileSize * glyphScale}px sans-serif`;
  ctx.fillStyle    = obj.color || 'white';
  ctx.fillText(obj.char, 0, 0);
  ctx.restore();

  return;
} else if (obj.type === 'ring') {
  const cx = x + tileSize / 2;
  const cy = y + tileSize / 2;

  console.log('obj', obj)
  // draw the '*' glow behind the ring, using color1
  ctx.save();
  ctx.textAlign    = 'center';
  ctx.textBaseline = 'middle';
  ctx.font         = `${tileSize * 0.8}px sans-serif`;
  ctx.fillStyle    = obj.color1 || 'white';
  ctx.fillText('*', cx, cy);
  ctx.restore();

  // draw the ring glyph ('o') on top in its base color
  ctx.save();
  ctx.textAlign    = 'center';
  ctx.textBaseline = 'middle';
  ctx.font         = `${tileSize * 0.8}px sans-serif`;
  ctx.fillStyle    = obj.color || 'white';
  ctx.fillText(obj.char, cx, cy);
  ctx.restore();

  return;
}  else if (obj.type === 'weapon') {
    const wData   = weaponDatabase[obj.itemId];
    char      = wData?.char    || tileStyles.weapon.char    || '/';
    baseColor = wData?.color   || tileStyles.weapon.color   || 'white';

  } else if (tileStyles[obj.type]) {
    char      = tileStyles[obj.type].char;
    baseColor = tileStyles[obj.type].color;

  } else if (obj.type === 'monster') {
    char      = obj.char;
    baseColor = obj.color || 'white';

  } else if (obj.type === 'scroll') {
    const cx = x + tileSize / 2;        // center of tile
    const cy = y + tileSize / 2;
    const scale    = 0.7;               // 70% size
    const fontSize = (tileSize - 2) * scale;
    const dx       = (tileSize / 4) * scale;

    ctx.fillStyle = '#D2B48C';          // tan
    ctx.font      = `${fontSize}px monospace`;

    // left bracket at (centerX – dx)
    ctx.fillText(']', cx - dx, cy);
    // right bracket at (centerX + dx)
    ctx.fillText('[', cx + dx, cy);

  return;  // skip the normal single-char draw
} else {
    // fallback for pick-ups etc.
    char      = obj.char || obj.type?.[0] || '?';
    baseColor = obj.color || 'white';
  }

  // —— override for hostile+agro monsters ——
  let drawColor = baseColor;
  let drawFont  = `${tileSize - 2}px monospace`;

  if (obj.type === 'monster' && obj.agro) {
    drawColor = 'red';
    drawFont  = `bold ${tileSize - 2}px monospace`;
  }

  // —— final draw ——
  ctx.fillStyle = drawColor;
  ctx.font      = drawFont;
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

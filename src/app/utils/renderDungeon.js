import { tileStyles } from './tileStyles';

export const renderDungeon = (ctx, map, player, floorChar, floorColor, objects = []) => {
  if (!ctx || !map || !player) return;

  const tileSize = 16;
  ctx.font = `${tileSize - 2}px monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.fillStyle = 'black';
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

  map.forEach(row => {
    row.forEach(tile => {
      const x = tile.x * tileSize + tileSize / 2;
      const y = tile.y * tileSize + tileSize / 2;

      const isEdgeWall = tile.x === 0 || tile.y === 0 || tile.x === map[0].length - 1 || tile.y === map.length - 1;

      if (tile.type === 'wall' && !isEdgeWall) {
        const char = getWallChar(map, tile);
        const hasFloorNeighbor = checkFloorNeighbors(map, tile);
        ctx.fillStyle = hasFloorNeighbor ? 'lightgray' : '#333';
        ctx.fillText(char, x, y);

      } else if (tile.type === 'wall' && isEdgeWall) {
        // Draw edge walls simply
        ctx.fillStyle = '#333';
        ctx.fillText('#', x, y);

      } else if (tile.type === 'floor') {
        ctx.fillStyle = floorColor;
        ctx.fillText(floorChar, x, y);

      } else if (tile.type === 'stairsUp') {
        ctx.fillStyle = tileStyles.stairsUp.color;
        ctx.fillText('┌─┐', x - 0, y - 8);
        ctx.fillText(`│^│`, x - 0, y);
        ctx.fillText('└─┘', x - 0, y + 8);
      
      } else if (tile.type === 'stairsDown') {
        ctx.fillStyle = tileStyles.stairsDown.color;
        
        // Draw box (simple ASCII)
        ctx.fillText('┌─┐', x - 0, y - 8);
        ctx.fillText(`│v│`, x - 0, y);
        ctx.fillText('└─┘', x - 0, y + 8);
      } else {
        // Only warn for truly unknown tile types
        if (tile.type !== undefined && tile.type !== null) {
          console.warn(`Unknown tile type at (${tile.x},${tile.y}):`, tile.type);
        }
      }
    });
  });

  // Draw objects
  objects.forEach(obj => {
    const objStyle = tileStyles[obj.type] || { color: 'white', char: '?' };
    ctx.fillStyle = objStyle.color;
    ctx.fillText(objStyle.char, obj.x * tileSize + tileSize / 2, obj.y * tileSize + tileSize / 2);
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

export const updateVisibility = (player, map, visitedRooms, visitedTiles) => {
  const currentTile = map[player.y][player.x];
  
  // Mark the current room as visited
  if (currentTile?.roomId !== undefined) {
    visitedRooms.add(currentTile.roomId);
  }

  // Mark the current tile as visited
  visitedTiles.add(`${player.x},${player.y}`);

  // Update nearby tiles for fog of war effect
  for (let dx = -2; dx <= 2; dx++) {
    for (let dy = -2; dy <= 2; dy++) {
      const x = player.x + dx;
      const y = player.y + dy;
      const nearbyTile = map[y]?.[x];
      if (nearbyTile && nearbyTile.roomId === undefined) {
        visitedTiles.add(`${x},${y}`);
      }
    }
  }
};

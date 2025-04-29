export const createChests = (map, count) => {
    const floorTiles = map.flat().filter(tile => tile.type === 'floor');
    const chests = [];
  
    for (let i = 0; i < count; i++) {
      const tile = floorTiles.splice(Math.floor(Math.random() * floorTiles.length), 1)[0];
      if (tile) {
        // Don't modify tile.type!
        chests.push({
          x: tile.x,
          y: tile.y,
          type: 'chest',
          gold: Math.floor(Math.random() * 100) + 10,  // Example gold value
          pickupable: true
        });
      }
    }
  
    return chests;
  };
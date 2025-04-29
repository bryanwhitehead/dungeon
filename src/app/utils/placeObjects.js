export const placeObjects = (map, levelIndex, placements = []) => {
    const floorTiles = map.flat().filter(tile => tile.type === 'floor' && tile.roomId !== undefined);
  
    const getRandomFloorTile = () => {
      const availableTiles = floorTiles.filter(tile => tile.type === 'floor'); // Exclude stairs
      if (availableTiles.length === 0) return null;
      return availableTiles[Math.floor(Math.random() * availableTiles.length)];
    };
  
    const objects = [];
  
    placements.forEach(placement => {
      const { type, count = 1, chance = 1.0, config = {} } = placement;
  
      if (Math.random() > chance) return; // Skip placement based on chance
  
      for (let i = 0; i < count; i++) {
        const tile = getRandomFloorTile();
        if (!tile) break;
  
        const object = { x: tile.x, y: tile.y, type };
  
        // Add custom properties and pickupable flag
        if (type === 'chest') {
          const minGold = Math.floor(5 + (levelIndex * ((300 - 5) / 23)));
          const maxGold = Math.floor(20 + (levelIndex * ((1000 - 20) / 23)));
          object.gold = Math.floor(Math.random() * (maxGold - minGold + 1)) + minGold;
          object.pickupable = true;
        }
  
        if (type === 'food') {
          object.nutrition = config.nutrition || 10;
          object.pickupable = true;
        }
  
        if (type === 'fountain') {
          object.pickupable = false; // Static, non-pickupable
        }
  
        // Add other object types here...
  
        objects.push(object);
      }
    });
  
    return objects;
  };
  
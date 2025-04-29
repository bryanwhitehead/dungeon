export const handleInteraction = (player, objects, updateObjects, setMessage, map, currentLevelIndex, setCurrentLevelIndex, dungeonLevels) => {
  const objIndex = objects.findIndex(obj => obj.x === player.x && obj.y === player.y);
  const tile = map[player.y][player.x];  // Grab current tile

  // Handle stairs first
  if (tile.type === 'stairsDown') {
    if (currentLevelIndex < dungeonLevels.length - 1) {
      setCurrentLevelIndex(currentLevelIndex + 1);  // Go deeper
      const nextLevel = dungeonLevels[currentLevelIndex + 1];
      const stairsUpTile = nextLevel.stairsUp;
      player.x = stairsUpTile.x;
      player.y = stairsUpTile.y;
      setMessage('You descend to the next floor.');
    } else {
      setMessage('The stairs lead nowhere.');
    }
    return;  // Stop here if stairs
  }

  if (tile.type === 'stairsUp') {
    if (currentLevelIndex > 0) {
      setCurrentLevelIndex(currentLevelIndex - 1);  // Go up
      const prevLevel = dungeonLevels[currentLevelIndex - 1];
      const stairsDownTile = prevLevel.stairsDown;
      player.x = stairsDownTile.x;
      player.y = stairsDownTile.y;
      setMessage('You ascend to the previous floor.');
    } else {
      setMessage('You are at the surface.');
    }
    return;  // Stop here if stairs
  }

  // Chest / object logic (keep your original)
  if (objIndex === -1) return;

  const obj = objects[objIndex];
  if (obj.pickupable) {
    if (obj.type === 'chest') {
      player.gold += obj.gold;
      setMessage(`You picked up ${obj.gold} gold.`);
    }
    const newObjects = [...objects];
    newObjects.splice(objIndex, 1);
    updateObjects(newObjects);
  } else {
    setMessage(`There is a ${obj.type} here.`);
  }
};

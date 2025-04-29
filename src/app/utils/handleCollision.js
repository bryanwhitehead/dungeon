export const handleCollision = (player, objects, setObjects, setGold, setMessage, setInteractionImage) => {
  const objIndex = objects.findIndex(obj => obj.x === player.x && obj.y === player.y);
  if (objIndex === -1) return;

  const obj = objects[objIndex];
  if (obj.pickupable) {
    if (obj.type === 'chest') {
      player.gold = (player.gold || 0) + obj.gold;
      setGold(player.gold);
      setMessage(`You collected ${obj.gold} gold! Total gold: ${player.gold}`);
      setInteractionImage('/images/chest.png');
    }

    if (obj.type === 'food') {
      setMessage('You picked up food.');
      setInteractionImage('/images/food.png');
    }

    
    // Remove the object from the map after pickup
    const newObjects = [...objects];
    newObjects.splice(objIndex, 1);
    setObjects(newObjects);

  } else {
    // Non-pickupable interactions (fountain, stairs)
    if (obj.type === 'fountain') {
      setMessage('You see a bubbling fountain.');
      setInteractionImage('/images/fountain.png');
    }

    if (obj.type === 'stairsUp') {
      setMessage('You see stairs leading up.');
      setInteractionImage('/images/stairsUp.png');
    }

    if (obj.type === 'stairsDown') {
      setMessage('You see stairs leading down.');
      setInteractionImage('/images/stairsDown.png');
    }
  }
};

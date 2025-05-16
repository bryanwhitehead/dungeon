export const handleMonsterMovement = (
  player,
  objects,
  map,
  handleCollision,
  setObjects,
  setGold,
  setMessage,
  setInteractionImage,
  setPlayer
) => {
  objects.forEach(monster => {
    if (monster.type !== 'monster' || !monster.agro) return;

    const dx = Math.sign(player.x - monster.x);
    const dy = Math.sign(player.y - monster.y);
    const targetX = monster.x + dx;
    const targetY = monster.y + dy;

    // 🗡️ If moving _would_ land on the player (even diagonally), attack instead
    if (targetX === player.x && targetY === player.y) {
      handleCollision(
        player,
        0,
        0,
        objects,
        setObjects,
        setGold,
        setMessage,
        setInteractionImage,
        setPlayer
      );
      return;
    }

    // 🛑 Otherwise only step into an empty floor tile
    const isFloor = map[targetY]?.[targetX]?.type === 'floor';
    const occupied = objects.some(
      o => o.x === targetX && o.y === targetY && o.type === 'monster'
    );
    if (isFloor && !occupied) {
      monster.x = targetX;
      monster.y = targetY;
    }
  });

  // trigger React to re-render
  setObjects([...objects]);
};

export const handleMonsterMovement = (player, objects, map) => {
  objects.forEach(monster => {
    if (monster.type === 'monster' && monster.agro) {
      const dx = Math.sign(player.x - monster.x);
      const dy = Math.sign(player.y - monster.y);
      const newX = monster.x + dx;
      const newY = monster.y + dy;

      // Make sure the monster isn't moving into a wall or another monster
      const isFloor = map[newY]?.[newX]?.type === 'floor';
      const isOccupied = objects.some(obj => obj.x === newX && obj.y === newY && obj.type === 'monster');

      if (isFloor && !isOccupied) {
        monster.x = newX;
        monster.y = newY;
      }
    }
  });
};
export const handleRoomAgro = (objects, map, player, currentRoomId) => {
  objects.forEach(monster => {
    if (monster.type === 'monster' && !monster.agro) {
      // Skip non-hostile monsters
      if (!monster.hostile) {
        console.log(`🚫 Ignoring non-hostile monster: ${monster.name}`);
        return;
      }

      const monsterTile = map[monster.y][monster.x];

      // Only consider monsters in the same room
      if (monsterTile.roomId === currentRoomId) {
        // 40% chance for hostile monsters to go agro
        if (Math.random() < 0.4) {
          console.log(`💥 ${monster.name} goes agro!`);
          monster.agro = true;
        } else {
          console.log(`😴 ${monster.name} stays passive.`);
        }
      }
    }
  });
};

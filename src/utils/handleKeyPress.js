export const handleKeyPress = (
  e,
  player,
  objects,
  levels,
  currentLevelIndex,
  setPlayer,
  setObjects,
  setMessage,
  setCurrentLevelIndex,
  setShowInventory,
  handleCollision,
  setGold,
  setInteractionImage
) => {
  let dx = 0, dy = 0;

  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
    e.preventDefault();
  }

  switch (e.key) {
    case 'ArrowUp':
    case 'w':
      dy = -1;
      break;
    case 'ArrowDown':
    case 's':
      dy = 1;
      break;
    case 'ArrowLeft':
    case 'a':
      dx = -1;
      break;
    case 'ArrowRight':
    case 'd':
      dx = 1;
      break;
    case '.': {
      const objectsAtPlayerTile = objects.filter(obj => obj.x === player.x && obj.y === player.y);
      const fountain = objectsAtPlayerTile.find(obj => obj.type === 'fountain');
      if (fountain) {
        const maxHp = player.stats?.hp || 100;
        const healAmount = Math.max(Math.floor(maxHp * 0.03), 1);
        const newHp = Math.min(player.hp + healAmount, maxHp);
        const healedAmount = newHp - player.hp;

        if (healedAmount > 0) {
          player.hp = newHp;
          setMessage(`You rest at the fountain and heal for ${healedAmount} HP. Current HP: ${player.hp}`);
          setPlayer({ ...player }); // Force player update
          console.log(`Healing ${healedAmount} HP (3% of ${maxHp})`);
        } else {
          setMessage('You are already at full health.');
        }
      } else {
        setMessage('You rest for a moment.');
      }
      return { dx: 0, dy: 0 };
    }
    case 'i':
      setShowInventory(true);
      return { dx: 0, dy: 0 };
    case 'Enter': {
      const level = levels[currentLevelIndex];
      const tile = level.map[player.y][player.x];

      if (tile.type === 'stairsDown') {
        if (currentLevelIndex < levels.length - 1) {
          const nextLevelIndex = currentLevelIndex + 1;
          const nextLevel = levels[nextLevelIndex];
          const spawnTile = nextLevel.stairsUp;

          if (!spawnTile) {
            setMessage('No stairsUp on the next level!');
            return { dx: 0, dy: 0 };
          }

          setCurrentLevelIndex(nextLevelIndex);
          setPlayer(prev => ({ ...prev, x: spawnTile.x, y: spawnTile.y }));
          setMessage(`You descend to floor ${nextLevelIndex + 1}.`);
          if (spawnTile.roomId !== undefined) {
            nextLevel.visitedRooms.add(spawnTile.roomId);
          }
          return { dx: 0, dy: 0 };
        } else {
          setMessage('The stairs lead nowhere.');
        }
      }

      if (tile.type === 'stairsUp') {
        if (currentLevelIndex > 0) {
          const prevLevelIndex = currentLevelIndex - 1;
          const prevLevel = levels[prevLevelIndex];
          const spawnTile = prevLevel.stairsDown;

          if (!spawnTile) {
            setMessage('No stairsDown on the previous level!');
            return { dx: 0, dy: 0 };
          }

          setCurrentLevelIndex(prevLevelIndex);
          setPlayer(prev => ({ ...prev, x: spawnTile.x, y: spawnTile.y }));
          setMessage(`You ascend to floor ${prevLevelIndex + 1}.`);
          return { dx: 0, dy: 0 };
        } else {
          setMessage('You are at the surface.');
        }
      }
      return { dx: 0, dy: 0 };
    }
    default:
      // Attempt to move the player, but don't apply the movement here
      const targetX = player.x + dx;
      const targetY = player.y + dy;
      const targetObj = objects.find(obj => obj.x === targetX && obj.y === targetY);

      // Prevent the player from moving into a monster without resolving combat
      if (targetObj && targetObj.type === 'monster') {
        handleCollision(player, dx, dy, objects, setObjects, setGold, setMessage, setInteractionImage, setPlayer);
        return { dx: 0, dy: 0 };
      }

      // Allow the player to move if the tile is clear
      return { dx, dy };
  }

  return { dx, dy };
};
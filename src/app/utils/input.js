import { handleCollision } from './handleCollision';  // Assuming this exists

export const setupInput = (
  player, map, objects, updatePlayer, updateObjects, setMessage, setGold,
  currentLevelIndex, setCurrentLevelIndex, dungeonLevels, setInteractionImage
) => {
  const handleKeyDown = (e) => {
    let dx = 0, dy = 0;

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
      case 'Enter': {
        const tile = map[player.y][player.x];
        if (tile.type === 'stairsDown') {
          if (currentLevelIndex < dungeonLevels.length - 1) {
            const nextLevelIndex = currentLevelIndex + 1;
            const nextLevel = dungeonLevels[nextLevelIndex];
            const spawnTile = nextLevel.stairsUp;
            updatePlayer({ ...player, x: spawnTile.x, y: spawnTile.y });
            setCurrentLevelIndex(nextLevelIndex);
            setMessage(`You descend to floor ${nextLevelIndex + 1}.`);
          } else {
            setMessage('The stairs lead nowhere.');
          }
        } else if (tile.type === 'stairsUp') {
          if (currentLevelIndex > 0) {
            const prevLevelIndex = currentLevelIndex - 1;
            const prevLevel = dungeonLevels[prevLevelIndex];
            const spawnTile = prevLevel.stairsDown;
            updatePlayer({ ...player, x: spawnTile.x, y: spawnTile.y });
            setCurrentLevelIndex(prevLevelIndex);
            setMessage(`You ascend to floor ${prevLevelIndex + 1}.`);
          } else {
            setMessage('You are at the surface.');
          }
        }
        return; // Stop here after handling stairs
      }
      default:
        return; // Ignore other keys
    }

    const newX = player.x + dx;
    const newY = player.y + dy;

    const tile = map[newY]?.[newX];
    if (!tile) return; // out of bounds

    const blockingObject = objects.find(obj => obj.x === newX && obj.y === newY && !obj.pickupable);

    // 🛑 DO NOT MOVE YET!
    if (tile.type === 'floor' || tile.type?.startsWith('stairs')) {
      if (blockingObject) {
        setMessage(`There is a ${blockingObject.type} here.`);
        return; // Can't walk into blocking objects
      }

      // ✅ Safe to move now
      const newPlayer = { ...player, x: newX, y: newY };
      updatePlayer(newPlayer);

      handleCollision(newPlayer, objects, updateObjects, setGold, setMessage, setInteractionImage);

      const tileAfterMove = map[newPlayer.y]?.[newPlayer.x];
      if (tileAfterMove?.type === 'stairsUp') {
        setInteractionImage('/images/stairsUp.png');
        setMessage('You see stairs leading up.');
      } else if (tileAfterMove?.type === 'stairsDown') {
        setInteractionImage('/images/stairsDown.png');
        setMessage('You see stairs leading down.');
      }
    }
  };

  window.addEventListener('keydown', handleKeyDown);
  return () => {
    window.removeEventListener('keydown', handleKeyDown);
  };
};

import { handleCollision } from './handleCollision';
import { getAbsoluteImagePath } from './setInteractionImage';
import { handleKeyPress } from './handleKeyPress';
import { handleRoomAgro } from './handleRoomAgro';
import { updateVisibility } from './updateVisibility';
import { handleMonsterMovement } from './handleMonsterMovement';

export const setupInput = (
  player,
  level,
  objects,
  setPlayer,
  setObjects,
  setMessage,
  setGold,
  currentLevelIndex,
  setCurrentLevelIndex,
  levels,
  setInteractionImage,
  setShowInventory
) => {
  const { map, visitedRooms, visitedTiles } = level;

  const handleKeyDown = (e) => {
    const { dx, dy } = handleKeyPress(
      e,
      player,
      objects,
      levels,
      currentLevelIndex,
      setPlayer,
      setObjects,
      setMessage,
      setCurrentLevelIndex,
      setShowInventory
    );

    if (dx === 0 && dy === 0) return; // No movement, early exit

    const newX = player.x + dx;
    const newY = player.y + dy;
    const tile = map[newY]?.[newX];
    if (!tile) return;

    const currentRoomId = tile?.roomId;

    // 🔹 Room-Based Agro Check
    if (currentRoomId !== undefined) {
      handleRoomAgro(objects, map, player, currentRoomId);
    }

    const blockingObject = objects.find(
      (obj) => obj.x === newX && obj.y === newY && !obj.pickupable
    );

    if (tile.type === 'floor' || tile.type?.startsWith('stairs')) {
      if (blockingObject) {
        if (blockingObject.type === 'monster') {
          handleCollision(
            player,
            dx,
            dy,
            objects,
            setObjects,
            setGold,
            setMessage,
            setInteractionImage,
            setPlayer
          );

          if (blockingObject.hostile && !blockingObject.agro) {
            console.log(`💥 ${blockingObject.name} goes agro after being attacked!`);
            blockingObject.agro = true;
          }
        } else {
          setMessage(`There is a ${blockingObject.type || 'unknown object'} here.`);
        }
        return;
      }

      // ✅ Move the player
      // ✅ Move the player
      const newPlayer = { ...player, x: newX, y: newY };
      setPlayer(newPlayer);
      updateVisibility(newPlayer, map, visitedRooms, visitedTiles);

      // 🧭 Monsters now move _towards_ the **new** player position
      handleMonsterMovement(
        newPlayer,         // ← pass the updated player
        objects,
        map,
        handleCollision,
        setObjects,
        setGold,
        setMessage,
        setInteractionImage,
        setPlayer
      );

      // 🗡️ Only now do a final collision check if a monster landed on the player
      const monsterOnPlayer = objects.find(m =>
        m.x === newPlayer.x && m.y === newPlayer.y && m.agro
      );
      if (monsterOnPlayer) {
        handleCollision(
          newPlayer,
          0,
          0,
          objects,
          setObjects,
          setGold,
          setMessage,
          setInteractionImage,
          setPlayer
        );
      }

      setPlayer(newPlayer);
      handleCollision(
        newPlayer,
        0,
        0,
        objects,
        setObjects,
        setGold,
        setMessage,
        setInteractionImage,
        setPlayer
      );

      
      // 🔄 Update stair interactions
      const tileAfterMove = map[newPlayer.y]?.[newPlayer.x];
      if (tileAfterMove?.type === 'stairsUp') {
        setInteractionImage(getAbsoluteImagePath('dungeon/images/stairsUp.png'));
        setMessage('You see stairs leading up.');
      } else if (tileAfterMove?.type === 'stairsDown') {
        setInteractionImage(getAbsoluteImagePath('dungeon/images/stairsDown.png'));
        setMessage('You see stairs leading down.');
      }
    }
  };

  window.addEventListener('keydown', handleKeyDown);

  return () => {
    window.removeEventListener('keydown', handleKeyDown);
  };
};

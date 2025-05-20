import { armorDatabase } from '../items/armorDatabase';
import { weaponDatabase } from '../items/weaponDatabase';
import { handleAttack } from '../combat/handleAttack';
import { getAbsoluteImagePath } from './setInteractionImage';
import { monsterAttack } from '../combat/monsterAttack';
import { addXp } from '../combat/addXp';
import { scrollDatabase } from '../items/scrollDatabase';
import { ringDatabase   } from '../items/ringDatabase';
import { amuletDatabase } from '../items/amuletDatabase';

let interactionImageTimeout = null;

export const handleCollision = (player, dx, dy, objects, setObjects, setGold, setMessage, setInteractionImage, setPlayer) => {
  const targetX = player.x + dx;
  const targetY = player.y + dy;

  // Find the object the player is moving into
  const objIndex = objects.findIndex(obj => obj.x === targetX && obj.y === targetY);
  const targetObj = objIndex !== -1 ? objects[objIndex] : null;

  console.error('targetObj', targetObj, 'targetObj.type', targetObj?.type || 'null or undefined');

  const showTemporaryImage = (url, duration = 2500) => {
    setInteractionImage(getAbsoluteImagePath(url));
  
    if (interactionImageTimeout) {
      clearTimeout(interactionImageTimeout);
    }
  
    interactionImageTimeout = setTimeout(() => {
      setInteractionImage(getAbsoluteImagePath('dungeon/images/dungGen1.png'));
      interactionImageTimeout = null;
    }, duration);
  };

  if (!Array.isArray(objects)) {
    console.error('❌ objects is not an array!', objects);
    return;
  }

  // 🔹 Handle Pickupable Objects (but not fountains)
  if (targetObj?.pickupable && targetObj.type !== 'fountain') {
    switch (targetObj.type) {
      case 'chest':
        player.gold = (player.gold || 0) + targetObj.gold;
        setGold(player.gold);
        setMessage(`You collected ${targetObj.gold} gold! Total gold: ${player.gold}`);
        showTemporaryImage('dungeon/images/chest.png');
        break;
      
      case 'food':
        setMessage('You picked up food.');
        showTemporaryImage('dungeon/images/food.png');
        break;

      case 'weapon':
        const weaponData = weaponDatabase[targetObj.itemId];
        if (weaponData) {
          player.inventory = player.inventory || [];
          const existing = player.inventory.find(i => i.itemId === targetObj.itemId);
          if (existing) {
            existing.count = (existing.count || 1) + 1;
            setMessage(`You picked up another ${weaponData.name}! You now have x${existing.count}.`);
          } else {
            player.inventory.push({
              ...weaponData,
              itemId: targetObj.itemId,
              slot: 'weapon',
              count: 1
            });
            setMessage(`You picked up ${weaponData.name}! Damage: ${weaponData.damage}`);
          }
          showTemporaryImage(weaponData.image);
        }
        break;

        case 'ring': {
      const ringData = ringDatabase[targetObj.itemId];
      if (ringData) {
        player.inventory = player.inventory || [];
        const existing = player.inventory.find(i => i.itemId === targetObj.itemId);
        if (existing) {
          existing.count = (existing.count || 1) + 1;
          setMessage(`You picked up another ${ringData.name}! You now have x${existing.count}.`);
        } else {
          player.inventory.push({
            ...ringData,
            itemId: targetObj.itemId,
            slot: 'ring',
            count: 1
          });
          setMessage(`You picked up ${ringData.name}!`);
        }
        showTemporaryImage(ringData.image);
      }
      break;
    }

    case 'amulet': {
      const amuletData = amuletDatabase[targetObj.itemId];
      if (amuletData) {
        player.inventory = player.inventory || [];
        const existing = player.inventory.find(i => i.itemId === targetObj.itemId);
        if (existing) {
          existing.count = (existing.count || 1) + 1;
          setMessage(`You picked up another ${amuletData.name}! You now have x${existing.count}.`);
        } else {
          player.inventory.push({
            ...amuletData,
            itemId: targetObj.itemId,
            slot: 'amulet',
            count: 1
          });
          setMessage(`You picked up ${amuletData.name}!`);
        }
        showTemporaryImage(amuletData.image);
      }
      break;
    }

      case 'armor':
        const armorData = armorDatabase[targetObj.itemId];
        if (armorData) {
          player.inventory = player.inventory || [];
          const existing = player.inventory.find(i => i.itemId === targetObj.itemId);
          if (existing) {
            existing.count = (existing.count || 1) + 1;
            setMessage(`You picked up another ${armorData.name}! You now have x${existing.count}.`);
          } else {
            player.inventory.push({
              itemId: targetObj.itemId,
              name: armorData.name,
              slot: 'armor',
              count: 1
            });
            setMessage(`You picked up ${armorData.name}! Armor Class: ${armorData.armorClass}`);
          }
          showTemporaryImage(armorData.image);
        }
        break;
        
        case 'scroll': {
          const scrollData = scrollDatabase[targetObj.itemId];
          if (scrollData) {
            // ensure inventory array
            player.inventory = player.inventory || [];
            // add one to existing or push new
            const existing = player.inventory.find(i => i.itemId === targetObj.itemId);
            if (existing) {
              existing.count = (existing.count || 1) + 1;
              setMessage(
                `You picked up another Scroll of ${scrollData.name}! You now have x${existing.count}.`
              );
            } else {
              player.inventory.push({
                itemId: scrollData.effectId,   // or use targetObj.itemId if you prefer
                name: scrollData.name,
                slot: 'scroll',
                count: 1,
                effectId: scrollData.effectId
              });
              setMessage(`You picked up a Scroll of ${scrollData.name}!`);
            }
            showTemporaryImage(scrollData.image);
          }
          break;
        }
    }

    

    // ✅ Remove the pickupable object (but not fountains)
    const newObjects = objects.filter((_, index) => index !== objIndex);
    setObjects(newObjects);

  // 🔹 Handle Hostile Objects (Monsters)
  } else if (targetObj?.type === 'monster') {
    // Player attacks first
    const { hit, damage, message } = handleAttack(player, targetObj);
    setMessage(message);
    showTemporaryImage(targetObj.image || 'dungeon/images/hit.png');
  
    if (hit) {
    // Player successfully hits the monster
    const newObjects = [...objects];
    const updatedObj = { ...newObjects[objIndex] };
    updatedObj.hp -= damage;
    
    // Mark the monster as agro immediately upon being attacked
    if (!updatedObj.agro) {
        console.log(`💥 ${updatedObj.name} goes agro after being attacked!`);
        updatedObj.agro = true;
    }

    newObjects[objIndex] = updatedObj;
    setObjects(newObjects);

    if (updatedObj.hp <= 0) {
        // Monster dies
        const filtered = newObjects.filter((_, i) => i !== objIndex);
        setObjects(filtered);
        addXp(player, setPlayer, updatedObj.xp || 100);
        setMessage((prev) => `${prev}\nYou have slain the ${updatedObj.name || 'monster'}!`);
        showTemporaryImage(getAbsoluteImagePath('dungeon/images/niceFight.jpg'));
    } else {
        // Monster still alive, it attacks back
        const { message: monsterMessage, damage: monsterDamage } = monsterAttack(updatedObj, player);

        // Check if the player will die from this attack
        const newHp = Math.max(player.hp - monsterDamage, 0);
        const isDead = newHp <= 0;
        
        if (isDead) {
            const deathMessage = `${player.name} is struck down by the ${updatedObj.name}!`;
            setMessage((prev) => `${prev}\n${monsterMessage}\n${deathMessage}`);
            showTemporaryImage(getAbsoluteImagePath('dungeon/images/death.png'));
        } else {
            setMessage((prev) => `${String(prev)}\n${String(monsterMessage)}`);
        }

        // Apply the final HP update
        setPlayer((prev) => ({
            ...prev,
            hp: newHp
        }));
    }
} else {
    // Player misses, monster still gets a turn
    const newObjects = [...objects];
    const updatedObj = { ...newObjects[objIndex] };

    // Mark the monster as agro if not already agro
    if (!updatedObj.agro) {
        console.log(`💥 ${updatedObj.name} goes agro after being attacked!`);
        updatedObj.agro = true;
        setObjects(newObjects);  // ✅ Ensure the agro state is updated immediately
    }

    const { message: monsterMessage, damage: monsterDamage } = monsterAttack(updatedObj, player);

    // Check if the player will die from this attack
    const newHp = Math.max(player.hp - monsterDamage, 0);
    const isDead = newHp <= 0;

    if (isDead) {
        const deathMessage = `${player.name} is struck down by the ${updatedObj.name}!`;
        setMessage((prev) => `${prev}\n${monsterMessage}\n${deathMessage}`);
        showTemporaryImage(getAbsoluteImagePath('dungeon/images/death.png'));
    } else {
        setMessage((prev) => `${String(prev)}\n${String(monsterMessage)}`);
    }

    // Apply the final HP update
    setPlayer((prev) => ({
        ...prev,
        hp: newHp
    }));
}

    // Mark the monster as agro if it was attacked
    if (!targetObj.agro) {
        console.log(`💥 ${targetObj.name} goes agro after being attacked!`);
        targetObj.agro = true;
    }

    setPlayer(prev => ({ ...prev })); // Force player re-render

  // 🔹 Handle Non-Pickupable, Non-Hostile Objects (e.g., Stairs, Fountains)
  } else if (targetObj) {
    switch (targetObj.type) {
      case 'fountain':
        setInteractionImage(getAbsoluteImagePath('dungeon/images/fountain.png'));
        setMessage('You see a bubbling fountain.');
        break;

      default:
        console.warn('Unhandled non-pickupable, non-hostile object type:', targetObj.type);
    }
  } else {
    // Reset to default background when moving off interactive objects
    setInteractionImage(getAbsoluteImagePath('dungeon/images/dungGen1.png'));
  }
};

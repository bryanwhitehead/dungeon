import { createFloor } from './createFloor';
import { monsterDatabase } from '../utils/monsterDatabase';
import { armorDatabase } from '../items/armorDatabase';
import { weaponDatabase } from '../items/weaponDatabase';
import { scrollDatabase } from '../items/scrollDatabase';
import { amuletDatabase } from '../items/amuletDatabase';
import { ringDatabase } from '../items/ringDatabase';
import { carveKidneyRoom } from './floors/blobs';
import { carveRectangularRoom }        from './floors/rectangularRooms';

export const createDungeon = (width, height, levelIndex = 0) => {
  const padding = 2;
  const roomGridWidth = Math.floor(Math.random() * 3) + 3;
  const roomGridHeight = Math.floor(Math.random() * 1) + 3;
  const tileWidth = width - padding * 2;
  const tileHeight = height - padding * 2;
  const sectionWidth = Math.floor(tileWidth / roomGridWidth);
  const sectionHeight = Math.floor(tileHeight / roomGridHeight);

  const map = Array.from({ length: height }, (_, y) =>
    Array.from({ length: width }, (_, x) => ({ x, y, type: 'wall' }))
  );

  const carveHorizontalTunnel = (x1, x2, y) => {
    for (let x = Math.min(x1, x2); x <= Math.max(x1, x2); x++) {
      if (map[y] && map[y][x]) map[y][x].type = 'floor';
    }
  };

  const carveVerticalTunnel = (y1, y2, x) => {
    for (let y = Math.min(y1, y2); y <= Math.max(y1, y2); y++) {
      if (map[y] && map[y][x]) map[y][x].type = 'floor';
    }
  };

  const rooms = [];
  let roomId = 0;

  for (let gy = 0; gy < roomGridHeight; gy++) {
    for (let gx = 0; gx < roomGridWidth; gx++) {
      if (Math.random() > 0.2) {
        const baseX = padding + gx * sectionWidth + 1;
        const baseY = padding + gy * sectionHeight + 1;

        if (levelIndex > 21) {
          const roomW = Math.floor(Math.random() * (sectionWidth - 4)) + 4;
          const roomH = Math.floor(Math.random() * (sectionHeight - 4)) + 4;
          if (baseX + roomW < width - padding &&
              baseY + roomH < height - padding) {
            carveKidneyRoom(map, baseX, baseY, roomW, roomH, roomId);
            rooms.push({
              id: roomId,
              x: baseX, y: baseY,
              width: roomW, height: roomH
            });
            roomId++;
          }
        } else {
          // your old rectangular rooms
          const roomW = Math.floor(Math.random() * (sectionWidth - 4)) + 4;
          const roomH = Math.floor(Math.random() * (sectionHeight - 4)) + 4;
          if (baseX + roomW < width - padding && baseY + roomH < height - padding) {
            carveRectangularRoom(map, baseX, baseY, roomW, roomH, roomId);
            rooms.push({ id: roomId, x: baseX, y: baseY, width: roomW, height: roomH });
            roomId++;
          }
        }
      }
    }
  }

  for (let i = 1; i < rooms.length; i++) {
    const prev = rooms[i - 1];
    const curr = rooms[i];
    const prevCenter = { x: Math.floor(prev.x + prev.width / 2), y: Math.floor(prev.y + prev.height / 2) };
    const currCenter = { x: Math.floor(curr.x + curr.width / 2), y: Math.floor(curr.y + curr.height / 2) };

    if (Math.random() < 0.5) {
      carveHorizontalTunnel(prevCenter.x, currCenter.x, prevCenter.y);
      carveVerticalTunnel(prevCenter.y, currCenter.y, currCenter.x);
    } else {
      carveVerticalTunnel(prevCenter.y, currCenter.y, prevCenter.x);
      carveHorizontalTunnel(prevCenter.x, currCenter.x, currCenter.y);
    }
  }

  // 🔹 SUPPORT FUNCTIONS FOR OBJECTS
  const createStairs = (rooms) => {
    if (rooms.length < 2) return [];
  
    const up = rooms[0];
    const down = rooms[rooms.length - 1];
  
    const stairsUp = {
      type: 'stairsUp',
      x: Math.floor(up.x + up.width / 2),
      y: Math.floor(up.y + up.height / 2),
      pickupable: true // ✅ Allow player to share tile
    };
  
    const stairsDown = {
      type: 'stairsDown',
      x: Math.floor(down.x + down.width / 2),
      y: Math.floor(down.y + down.height / 2),
      pickupable: true // ✅ Same here
    };
  
    return [stairsUp, stairsDown];
  };

  const createChests = (map, rooms, count = 3) => {
    const chests = [];
    for (let i = 0; i < count; i++) {
      const room = rooms[Math.floor(Math.random() * rooms.length)];
      const x = room.x + Math.floor(Math.random() * room.width);
      const y = room.y + Math.floor(Math.random() * room.height);
      if (map[y][x].type === 'floor') {
        chests.push({
          type: 'chest',
          x,
          y,
          gold: Math.floor(Math.random() * 100) + 20,
          pickupable: true
        });
      }
    }
    return chests;
  };

  

  const createFood = (map, rooms, count = 2) => {
    const food = [];
    for (let i = 0; i < count; i++) {
      const room = rooms[Math.floor(Math.random() * rooms.length)];
      const x = room.x + Math.floor(Math.random() * room.width);
      const y = room.y + Math.floor(Math.random() * room.height);
      if (map[y][x].type === 'floor') {
        food.push({
          type: 'food',
          x,
          y,
          pickupable: true
        });
      }
    }
    return food;
  };

  const createFountains = (map, rooms, count = 0.1) => {
    const fountains = [];
  
    for (let i = 0; i < count; i++) {
      const room = rooms[Math.floor(Math.random() * rooms.length)];
      const x = room.x + Math.floor(Math.random() * room.width);
      const y = room.y + Math.floor(Math.random() * room.height);
  
      if (map[y][x].type === 'floor') {
        fountains.push({
          type: 'fountain',
          x,
          y,
          pickupable: true, // ✅ Allow player to share the tile
          healingAmount: 5  // ✅ You can adjust this as needed
        });
      }
    }
  
    return fountains;
};

  const createWeapons = (map, rooms, count = 2) => {
      const weapons = [];
      const weaponKeys = Object.keys(weaponDatabase);
    
      for (let i = 0; i < count; i++) {
        const room = rooms[Math.floor(Math.random() * rooms.length)];
        const x = room.x + Math.floor(Math.random() * room.width);
        const y = room.y + Math.floor(Math.random() * room.height);
    
        if (map[y][x].type === 'floor') {
          const randomWeaponKey = weaponKeys[Math.floor(Math.random() * weaponKeys.length)];
          const weaponData = weaponDatabase[randomWeaponKey];
    
          weapons.push({
            type: 'weapon',
            x,
            y,
            itemId: randomWeaponKey,
            name: weaponData.name,
            slot: 'weapon',
            pickupable: true,
            char: weaponData.char,
            color: weaponData.color,
            image: weaponData.image,
          });
        }
      }
    
      return weapons;
    };

    const createRings = (map, rooms, count = 1) => {
    const rings    = [];
    const ringKeys = Object.keys(ringDatabase);

    for (let i = 0; i < count; i++) {
      const room = rooms[Math.floor(Math.random() * rooms.length)];
      const x    = room.x + Math.floor(Math.random() * room.width);
      const y    = room.y + Math.floor(Math.random() * room.height);

      if (map[y][x].type === 'floor') {
        const key   = ringKeys[Math.floor(Math.random() * ringKeys.length)];
        const data  = ringDatabase[key];

        rings.push({
          type:       'ring',
          x, y,
          itemId:     key,
          name:       data.name,
          effectId:   data.effectId,
          pickupable: true,
          char:       data.char,
          color:      data.color,
          color1:     data.color1,
          image:      data.image,
          statsDiff:  data.statsDiff,    // carry over any stat bonuses
        });
      }
    }

    return rings;
  };

  
const createAmulets = (map, rooms, count = 1) => {
  const amulets    = [];
  const amuletKeys = Object.keys(amuletDatabase);

  for (let i = 0; i < count; i++) {
    const room = rooms[Math.floor(Math.random() * rooms.length)];
    const x    = room.x + Math.floor(Math.random() * room.width);
    const y    = room.y + Math.floor(Math.random() * room.height);

    if (map[y][x].type === 'floor') {
      const key  = amuletKeys[Math.floor(Math.random() * amuletKeys.length)];
      const data = amuletDatabase[key];

      amulets.push({
        type:        'amulet',
        slot:        'amulet',
        x, y,
        itemId:      key,
        name:        data.name,
        effectId:    data.effectId,
        pickupable:  true,
        char:        data.char,
        color:       data.color,    // base glyph color
        color1:      data.color1,   // blink #1
        color2:      data.color2,   // blink #2
        color3:      data.color3,   // blink #3
        image:       data.image,
        statsDiff:   data.statsDiff,
      });
    }
  }

  return amulets;
};

  const createScrolls = (map, rooms, count = 2) => {
    const scrolls = [];
    const scrollKeys = Object.keys(scrollDatabase);

    for (let i = 0; i < count; i++) {
      const room = rooms[Math.floor(Math.random() * rooms.length)];
      const x    = room.x + Math.floor(Math.random() * room.width);
      const y    = room.y + Math.floor(Math.random() * room.height);

      if (map[y][x].type === 'floor') {
        const randomScrollKey = scrollKeys[Math.floor(Math.random() * scrollKeys.length)];
        const scrollData      = scrollDatabase[randomScrollKey];

        scrolls.push({
          type:      'scroll',
          x,
          y,
          itemId:    randomScrollKey,
          name:      scrollData.name,
          effectId:  scrollData.effectId,
          pickupable:true,
          char:      scrollData.char,
          color:     scrollData.color,
          image:     scrollData.image
        });
      }
    }

    return scrolls;
  };

  const createArmor = (map, rooms, count = 1) => {
    const armor = [];
    const armorKeys = Object.keys(armorDatabase); // Get list of valid armor keys
  
    for (let i = 0; i < count; i++) {
      const room = rooms[Math.floor(Math.random() * rooms.length)];
      const x = room.x + Math.floor(Math.random() * room.width);
      const y = room.y + Math.floor(Math.random() * room.height);
  
      if (map[y][x].type === 'floor') {
        const randomArmorKey = armorKeys[Math.floor(Math.random() * armorKeys.length)];
        armor.push({
          type: 'armor',
          x,
          y,
          itemId: randomArmorKey, // ✅ randomly selected valid armor ID
          pickupable: true
        });
      }
    }
  
    return armor;
  };

  // 🔹 MONSTER SPAWN FUNCTION
  const spawnMonsters = (map, rooms, count = 3, levelIndex = 0) => {
    const monsters = [];
    const allowedMonsters = Object.entries(monsterDatabase)
        .filter(([_, data]) => {
            const [min, max] = data.levels || [1, 25];
            return levelIndex + 1 >= min && levelIndex + 1 <= max;
        });

    for (let i = 0; i < count; i++) {
        const [type, template] = allowedMonsters[Math.floor(Math.random() * allowedMonsters.length)];
        const room = rooms[Math.floor(Math.random() * rooms.length)];
        const x = room.x + Math.floor(Math.random() * room.width);
        const y = room.y + Math.floor(Math.random() * room.height);

        if (map[y][x].type === 'floor') {
            // 🛑 Set initial agro based on hostile flag
            const isInitiallyAgro = template.hostile && Math.random() < 0.4;

           monsters.push({
              char: template.char,
              hp: template.hp,
              atk: template.atk,
              def: template.def,
              xp: template.xp,
              image: template.image,
              color: template.color,
              attackMessages: template.attackMessages,
              special: template.special,
              behavior: template.behavior,
              agro: isInitiallyAgro,
              hostile: template.hostile,
              type: 'monster',
              name: type,
              x,
              y,
              currentHp: template.hp
          });

            // console.log(`🔍 Spawned ${type} - Hostile: ${template.hostile}, Agro: ${isInitiallyAgro}`);
        }
    }

    return monsters;
};

  // 🔹 COMBINE OBJECTS
  const monsters = spawnMonsters(map, rooms, 4, levelIndex);
  const stairs = createStairs(rooms);

// ✅ Ensure map tiles reflect stairs for rendering and Enter key logic
stairs.forEach(stair => {
  const tile = map[stair.y][stair.x];
  
  // Fully reset the tile
  Object.keys(tile).forEach(key => delete tile[key]);

  // Now set it as a proper stair tile
  tile.x = stair.x;
  tile.y = stair.y;
  tile.type = stair.type;
  tile.pickupable = stair.pickupable;
});

stairs.forEach(stair => {
  const tile = map[stair.y][stair.x];
  // console.log(`🛠️ Tile at (${stair.x}, ${stair.y}):`, tile);
});


  const chests = createChests(map, rooms);
  const food = createFood(map, rooms);
  const fountains = createFountains(map, rooms, 0.2);
  const armor = createArmor(map, rooms);
  const weapons = createWeapons(map, rooms);
  const scrolls   = createScrolls(map, rooms, 2);
  const rings   = createRings(map, rooms, 2);
  const amulets = createAmulets(map, rooms, 2);
  const [stairsUp, stairsDown] = stairs;
  const objects = [...monsters, ...chests, ...food, ...armor, ...weapons, ...fountains, ...scrolls, ...rings, ...amulets];
  const { char: floorChar, color: floorColor } = createFloor();

  // 🔍 Check for overlapping objects on stairs
// console.log('🔎 All Objects on Stairs Up:', objects.filter(obj => obj.x === stairsUp.x && obj.y === stairsUp.y));
// console.log('🔎 All Objects on Stairs Down:', objects.filter(obj => obj.x === stairsDown.x && obj.y === stairsDown.y));


  return {
    map,
    rooms,
    floorChar,
    floorColor,
    visitedRooms: new Set(),
    visitedTiles: new Set(),
    objects,
    stairsUp,     // ✅ Add this
    stairsDown,
    levelIndex
  };
};

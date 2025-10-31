export const createPlayer = (name, stats) => {
  // compute derived maxHp once
  const startingHp = stats.sta;

  return {
    name,

    // original “base” values
    baseStats: {
      ...stats,
      maxHp: startingHp,
    },

    // live stats (maxHp will grow on level‐up)
    stats: {
      ...stats,
      maxHp: startingHp,
    },

    // current HP = CON
    hp: startingHp,
    xp: 0,
    level: 1,
    gold: 5,

    // starting equipment
    equipment: {
      weapon: { name: 'Dagger',    itemId: 'dagger',     slot: 'weapon', damage: 3 },
      armor:  { name: 'Leather',   itemId: 'leather',    slot: 'armor',  armorClass: 2 },
      ring:   null,
      amulet: null,
    },

    // initial inventory
    inventory: [
      // Weapons
      { name: 'Dagger',         itemId: 'dagger',       slot: 'weapon', damage: 3 },
      { name: 'Short Sword',    itemId: 'short-sword',  slot: 'weapon', damage: 5 },
      { name: "Bocote's Bane",  itemId: 'bocotes-bane', slot: 'weapon', damage: 12 },

      // Armor
      { name: 'Leather',        itemId: 'leather',      slot: 'armor',  armorClass: 2 },
      { name: 'Banded',         itemId: 'banded',       slot: 'armor',  armorClass: 8 },

      // Scrolls
      { name: 'Scroll of Healing', itemId: 'scroll-heal', slot: 'scroll', effectId: 'heal-20', count: 3 },
      { name: 'Scroll of Fireball', itemId: 'scroll-fb',   slot: 'scroll', effectId: 'fireball', count: 1 },

      // Rings (equip to apply statsDiff)
      { name: 'Ring of Strength',   itemId: 'ring-str', slot: 'ring',   statsDiff: { str: 2 } },
      { name: 'Ring of Dexterity',  itemId: 'ring-dex', slot: 'ring',   statsDiff: { dex: 1 } },

      // Amulets
      { name: 'Amulet of Vigor',    itemId: 'amulet-vig', slot: 'amulet', statsDiff: { maxHp: +10 } },
      { name: 'Amulet of Guarding', itemId: 'amulet-gua', slot: 'amulet', statsDiff: { armorClass: +1 } },
    ]
  };
};

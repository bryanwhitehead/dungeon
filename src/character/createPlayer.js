export const createPlayer = (name, stats) => ({
  name,
  stats: {
      ...stats,
      maxHp: stats.sta * 2 + 20,
  },
  hp: stats.sta * 2 + 20,
  gold: 100,
  equipment: {
      weapon: { name: 'Dagger', itemId: 'dagger', slot: 'weapon', damage: 3 },
      armor: { name: 'Leather', itemId: 'leather', slot: 'armor', armorClass: 2 },
      ring:   null,
      amulet: null,
  },
  inventory: [
    // Weapons (IDs must match the weaponDatabase exactly)
    { name: 'Dagger', itemId: 'dagger', slot: 'weapon', damage: 3 },
    { name: 'Short Sword', itemId: 'short-sword', slot: 'weapon', damage: 5 },
    { name: 'Long Sword', itemId: 'long-sword', slot: 'weapon', damage: 7 },
    { name: 'Greatsword', itemId: 'greatsword', slot: 'weapon', damage: 10 },
    { name: 'Mace', itemId: 'mace', slot: 'weapon', damage: 6 },
    { name: 'Warhammer', itemId: 'warhammer', slot: 'weapon', damage: 9 },
    { name: 'Axe', itemId: 'axe', slot: 'weapon', damage: 8 },
    { name: 'Battle Axe', itemId: 'battle-axe', slot: 'weapon', damage: 11 },
    { name: 'Spear', itemId: 'spear', slot: 'weapon', damage: 6 },
    { name: 'Halberd', itemId: 'halberd', slot: 'weapon', damage: 9 },
    { name: 'Elven Blade', itemId: 'elven-blade', slot: 'weapon', damage: 7 },
    { name: "Bocote's Bane", itemId: 'bocotes-bane', slot: 'weapon', damage: 12 },

    // Armor (if you have an armor database as well)
    { name: 'Leather', itemId: 'leather', slot: 'armor', armorClass: 2 },
    { name: 'Chain', itemId: 'chain', slot: 'armor', armorClass: 4 },
    { name: 'Plate', itemId: 'plate', slot: 'armor', armorClass: 6 },
    { name: 'Banded', itemId: 'banded', slot: 'armor', armorClass: 8 },
    
    // Scrolls
    { name: 'Scroll of Healing', itemId: 'scroll-heal', slot: 'scroll', effectId: 'heal-20', count: 3 },
    { name: 'Scroll of Fireball', itemId: 'scroll-fb',   slot: 'scroll', effectId: 'fireball', count: 1 },

    // Rings (statsDiff will be applied when equipped)
    { name: 'Ring of Strength',  itemId: 'ring-str', slot: 'ring',  statsDiff: { str: +1 } },
    { name: 'Ring of Dexterity', itemId: 'ring-dex', slot: 'ring',  statsDiff: { dex: +1 } },

    // Amulets
    { name: 'Amulet of Vigor',   itemId: 'amulet-vig', slot: 'amulet', statsDiff: { maxHp: +10 } },
    { name: 'Amulet of Guarding',itemId: 'amulet-gua', slot: 'amulet', statsDiff: { armorClass: +1 } },
]
});
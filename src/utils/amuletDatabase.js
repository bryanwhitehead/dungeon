// amuletDatabase.js
export const amuletDatabase = {
  lifeStealing: {
    name: 'Amulet of Life Stealing',
    effectId: 'lifeStealing',
    description: '50% of damage you deal is returned as HP.',
    char: '!',
    color: 'rgb(255,230,230)',    // pale rose
    image: 'dungeon/images/amulets/amulet_life_stealing.png'
  },
  regeneration: {
    name: 'Amulet of Regeneration',
    effectId: 'regeneration',
    description: 'Restores 1 HP every 2 turns.',
    char: '!',
    color: 'rgb(240,255,240)',    // pale green
    image: 'dungeon/images/amulets/amulet_regeneration.png'
  },
  yendor: {
    name: 'Amulet of Yendor',
    effectId: 'yendorBlessing',
    description: '+2 to all stats while worn.',
    char: '!',
    color: 'rgb(255,255,230)',    // pale yellow
    image: 'dungeon/images/amulets/amulet_yendor.png'
  },
  protection: {
    name: 'Amulet of Protection',
    effectId: 'amuletProtection',
    description: '+2 bonus to armor class.',
    char: '!',
    color: 'rgb(230,230,255)',    // pale blue
    image: 'dungeon/images/amulets/amulet_protection.png'
  },
  magicResist: {
    name: 'Amulet of Magic Resistance',
    effectId: 'magicResistance',
    description: 'Halves damage from hostile spells.',
    char: '!',
    color: 'rgb(245,240,255)',    // pale lavender
    image: 'dungeon/images/amulets/amulet_magic_resist.png'
  },
  trueSight: {
    name: 'Amulet of True Sight',
    effectId: 'trueSight',
    description: 'Reveals hidden doors and invisible creatures.',
    char: '!',
    color: 'rgb(255,245,240)',    // pale peach
    image: 'dungeon/images/amulets/amulet_true_sight.png'
  }
};

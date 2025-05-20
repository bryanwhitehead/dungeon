// ringDatabase.js
export const ringDatabase = {
  slowDigestion: {
    name: 'Ring of Slow Digestion',
    effectId: 'slowDigestion',
    description: 'You digest food at half the normal rate.',
    char: 'o',
    color: 'rgb(180, 147, 16)',    // pale gold
    image: 'dungeon/images/rings/ring_slow_digestion.png',
    statsDiff: {
      foodTurnMultiplier: 0.5
    },
    color1: 'rgb(132, 217, 228)',
    color2: 'blue',
    color3: 'yellow'
  },
  attack: {
    name: 'Ring of Attack',
    effectId: 'attackBonus',
    description: 'Grants an additional attack at 1/2 damage.',
    char: 'o',
    color: 'rgb(180, 147, 16)',    // pale red
    image: 'dungeon/images/rings/ring_attack.png',
    statsDiff: {
      dualWield: true
    },
    color1: 'rgb(247, 209, 58)',
    color2: 'blue',
    color3: 'yellow'
  },
  protection: {
    name: 'Ring of Protection',
    effectId: 'protectionBonus',
    description: 'Grants +1 bonus to armor class.',
    char: 'o',
    color: 'rgb(180, 147, 16)',    // pale blue
    image: 'dungeon/images/rings/ring_protection.png',
    statsDiff: {
      damageTaken: 10
    },
    color1: 'rgb(35, 105, 255)',
    color2: 'blue',
    color3: 'yellow'
  },
  stealth: {
    name: 'Ring of Stealth',
    effectId: 'stealthBonus',
    description: 'Grants +2 bonus to stealth checks.',
    char: 'o',
    color: 'rgb(180, 147, 16)',    // near-white gray
    image: 'dungeon/images/rings/ring_stealth.png',
    statsDiff: {
      stealth: +3
    },
    effect: 'reduceAgroRadius',
    color1: 'rgb(197, 8, 255)',
    color2: 'blue',
    color3: 'yellow'
  },
  dexterity: {
    name: 'Ring of Dexterity',
    effectId: 'dexterityBoost',
    description: '+1 to Dexterity (increases accuracy).',
    char: 'o',
    color: 'rgb(91, 109, 114)',    // pale cyan
    image: 'dungeon/images/rings/ring_dexterity.png',
    statsDiff: {
      toHit: 10
    },
    color1: 'rgb(125, 218, 102)',
    color2: 'blue',
    color3: 'yellow'
  },
  strength: {
    name: 'Ring of Strength',
    effectId: 'strengthBoost',
    description: '+1 to Strength (increases melee damage).',
    char: 'o',
    color: 'rgb(160, 158, 156)',    // pale orange
    image: 'dungeon/images/rings/ring_strength.png',
    statsDiff: {
      damage: +3
    },
    color1: 'rgb(204, 85, 6)',
    color2: 'blue',
    color3: 'yellow'
  },
  fireResist: {
    name: 'Ring of Fire Resistance',
    effectId: 'fireResistance',
    description: 'Halves fire damage taken.',
    char: 'o',
    color: 'rgb(99, 3, 3)',    // pale orange‐yellow
    image: 'dungeon/images/rings/ring_fire_resist.png',
    statsDiff: {
      damageFire: -50
    },
    color1: 'rgb(255, 0, 0)',
    color2: 'blue',
    color3: 'yellow'
  },
  regeneration: {
    name: 'Ring of Regeneration',
    effectId: 'regeneration',
    description: 'Restores 1 HP per turn while worn.',
    char: 'o',
    color: 'rgb(3, 54, 3)',    // pale green
    image: 'dungeon/images/rings/ring_regeneration.png',
    statsDiff: {
      regeneration: +1
    },
    color1: 'rgb(0, 255, 0)',
    color2: 'blue',
    color3: 'yellow'
  },
  spellFocus: {
    name: 'Spell Focus',
    effectId: 'spellFocus',
    description: 'Causes spells to do more damage.',
    char: 'o',
    color: 'rgb(63, 41, 158)',    // pale lavender
    image: 'dungeon/images/rings/ring_spell_reflection.png',
    statsDiff: {
      magicDamage: +25
    },
    color1: 'rgb(96, 60, 255)',
    color2: 'blue',
    color3: 'yellow'
  }
};

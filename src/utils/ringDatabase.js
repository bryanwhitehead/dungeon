// ringDatabase.js
export const ringDatabase = {
  slowDigestion: {
    name: 'Ring of Slow Digestion',
    effectId: 'slowDigestion',
    description: 'You digest food at half the normal rate.',
    char: 'o',
    color: 'rgb(255,250,230)',    // pale gold
    image: 'dungeon/images/rings/ring_slow_digestion.png'
  },
  attack: {
    name: 'Ring of Attack',
    effectId: 'attackBonus',
    description: 'Grants +1 bonus to attack rolls.',
    char: 'o',
    color: 'rgb(255,230,230)',    // pale red
    image: 'dungeon/images/rings/ring_attack.png'
  },
  protection: {
    name: 'Ring of Protection',
    effectId: 'protectionBonus',
    description: 'Grants +1 bonus to armor class.',
    char: 'o',
    color: 'rgb(230,230,255)',    // pale blue
    image: 'dungeon/images/rings/ring_protection.png'
  },
  stealth: {
    name: 'Ring of Stealth',
    effectId: 'stealthBonus',
    description: 'Grants +2 bonus to stealth checks.',
    char: 'o',
    color: 'rgb(240,240,240)',    // near-white gray
    image: 'dungeon/images/rings/ring_stealth.png'
  },
  dexterity: {
    name: 'Ring of Dexterity',
    effectId: 'dexterityBoost',
    description: '+1 to Dexterity (increases movement & accuracy).',
    char: 'o',
    color: 'rgb(230,250,255)',    // pale cyan
    image: 'dungeon/images/rings/ring_dexterity.png'
  },
  strength: {
    name: 'Ring of Strength',
    effectId: 'strengthBoost',
    description: '+1 to Strength (increases melee damage).',
    char: 'o',
    color: 'rgb(255,245,230)',    // pale orange
    image: 'dungeon/images/rings/ring_strength.png'
  },
  invisibility: {
    name: 'Ring of Invisibility',
    effectId: 'invisibility',
    description: 'Grants invisibility for 10 turns.',
    char: 'o',
    color: 'rgb(245,245,245)',    // almost white
    image: 'dungeon/images/rings/ring_invisibility.png'
  },
  fireResist: {
    name: 'Ring of Fire Resistance',
    effectId: 'fireResistance',
    description: 'Halves fire damage taken.',
    char: 'o',
    color: 'rgb(255,235,200)',    // pale orange‐yellow
    image: 'dungeon/images/rings/ring_fire_resist.png'
  },
  regeneration: {
    name: 'Ring of Regeneration',
    effectId: 'regeneration',
    description: 'Restores 1 HP per turn while worn.',
    char: 'o',
    color: 'rgb(240,255,240)',    // pale green
    image: 'dungeon/images/rings/ring_regeneration.png'
  },
  spellReflection: {
    name: 'Spell Focus',
    effectId: 'spellFocus',
    description: 'Causes spells to do more damage.',
    char: 'o',
    color: 'rgb(230,240,255)',    // pale lavender
    image: 'dungeon/images/rings/ring_spell_reflection.png'
  }
};

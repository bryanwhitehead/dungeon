/**
 * Performs one attack from attacker → defender.
 * @returns {{
 *   hit: boolean,
 *   damage: number,
 *   message: string,
 *   isCrit?: boolean
 * }}
 */
export const handleAttack = (attacker, defender) => {
  //–– Stats with sane defaults
  const {
    str = 10,
    dex = 10,
    level = 1,
    attackMessages = [`You hit the ${defender.name} for {points} damage!`],
    critMessages   = [`💥 Critical hit! The ${defender.name} takes {points} damage!`],
  } = attacker.stats || {};

  const {
    dex: defDex   = 10,
    level: defLv  = 1,
  } = defender.stats || {};

  const def     = defender.def || 0;
  const weapon  = attacker.equipment?.weapon || {};
  // allow weapons to specify minDamage/maxDamage, or just damage
  const minW = weapon.minDamage ?? weapon.damage ?? 1;
  const maxW = weapon.maxDamage ?? weapon.damage ?? minW;

  //–– 1) Hit chance: base 50% + DEX diff + level diff
  let hitChance = 0.5
    + (dex - defDex) * 0.02     // 2% per point DEX over defender
    + (level - defLv) * 0.01;   // 1% per level above defender
  hitChance = Math.max(0.1, Math.min(0.95, hitChance)); // clamp 10–95%

  // **define** didHit once
  const didHit = Math.random() <= hitChance;

  //–– MISS branch
  if (!didHit) {
    const normalMisses = [
      `You swing at the ${defender.name}, but miss.`,
      `You failed to hit the ${defender.name}.`,
      `Your attack doesn't connect with the ${defender.name}.`,
      `You lash out, but the ${defender.name} moves too fast.`,
      `You miss the ${defender.name} by inches (3-11cm).`,
      `Your strike falls short of the ${defender.name}.`
    ];
  
    const funnyMisses = [
      `You trip over your own feet trying to hit the ${defender.name}.`,
      `You swing wildly... and nearly dislocate your shoulder.`,
      `Your weapon hits the ground with a disappointing *thunk*.`,
      `The ${defender.name} blinks — and you take a drink of ale and forget to attack.`,
      `You shout a battle cry — and then miss entirely, but no teenagers saw this feet.`
    ];
  
    const pool = Math.random() < 0.05 ? funnyMisses : normalMisses;
    const message = pool[Math.floor(Math.random() * pool.length)];

    return {
      hit:     false,
      damage:  0,
      message
    };
  }

  //–– 2) Roll base damage: weapon + STR bonus + level bonus
  const strBonus   = Math.floor((str - 10) / 2);
  const levelBonus = Math.floor(level * 0.5);

  const baseRoll = Math.floor(Math.random() * (maxW - minW + 1)) + minW;
  let rawDamage  = baseRoll + strBonus + levelBonus;

  //–– 3) Critical hit? small chance based on DEX
  let critChance = 0.05 + (dex - 10) * 0.005;  // +0.5% per DEX above 10
  critChance     = Math.max(0, Math.min(0.25, critChance)); // cap at 25%
  const isCrit   = Math.random() < critChance;
  if (isCrit) rawDamage *= 2;

  //–– 4) Subtract half of defender’s DEF, floor to at least 1
  const damage = Math.max(1, rawDamage - Math.floor(def / 2));

  //–– 5) Pick a fitting message
  const pool    = isCrit ? critMessages : attackMessages;
  const tpl     = pool[Math.floor(Math.random() * pool.length)];
  const message = tpl.replace('{points}', damage);

  return {
    hit:     true,
    damage,
    message,
    isCrit  // you can use this flag for extra UI flair
  };
};

export const handleAttack = (attacker, defender) => {
  const dex = attacker.stats?.dex || 10;
  const str = attacker.stats?.str || 10;
  const def = defender.def || 0;

  // Hit chance: base 50% + (DEX - 10) * 2%
  let hitChance = 0.5 + ((dex - 10) * 0.02);
  hitChance = Math.max(0.1, Math.min(0.95, hitChance)); // clamp to 10–95%

  const didHit = Math.random() < hitChance;
  // console.log(`🎯 Hit chance: ${Math.round(hitChance * 100)}% → ${didHit ? 'HIT' : 'MISS'}`)

  if (!didHit) {
    const normalMisses = [
      `You swing at the ${defender.name}, but miss.`,
      `You failed to hit the ${defender.name}.`,
      `Your attack doesn't connect with the ${defender.name}.`,
      `You lash out, but the ${defender.name} moves too fast.`,
      `You miss the ${defender.name} by inches.`,
      `Your strike falls short of the ${defender.name}.`
    ];
  
    const funnyMisses = [
      `You trip over your own feet trying to hit the ${defender.name}.`,
      `You swing wildly... and nearly dislocate your shoulder.`,
      `Your weapon hits the ground with a disappointing *thunk*.`,
      `The ${defender.name} blinks — and you take a drink of ale and forget to attack.`,
      `You shout a battle cry — and then miss entirely.`
    ];
  
    const useFunny = Math.random() < 0.05;
    const pool = useFunny ? funnyMisses : normalMisses;
    const message = pool[Math.floor(Math.random() * pool.length)];

    return {
      hit: false,
      damage: 0,
      message
    };
  }

  // --- DAMAGE ---
  const weaponDamage = attacker.equipment?.weapon?.damage || 1;
  const strBonus = Math.floor((str - 10) / 2);
  const base = Math.floor(Math.random() * weaponDamage) + 1;
  const rawDamage = base + strBonus;
  const damage = Math.max(1, rawDamage - Math.floor(def / 2));

  const messages = attacker.attackMessages || [
    `You hit the ${defender.name} for {points} damage!`
  ];
  const template = messages[Math.floor(Math.random() * messages.length)];
  const message = template.replace('{points}', damage);

  return {
    hit: true,
    damage,
    message
  };
};
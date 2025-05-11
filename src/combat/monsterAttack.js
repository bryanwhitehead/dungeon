// combat/monsterAttack.js
export const monsterAttack = (monster, player) => {
    const attackRoll = Math.random();
    const hitChance = 0.75; // 75% chance to hit, adjust as needed

    if (attackRoll < hitChance) {
        // Calculate damage
        const baseDamage = monster.atk;
        const playerArmor = player.armor?.armorClass || 0;
        const damage = Math.max(baseDamage - playerArmor, 1); // Minimum 1 damage

        // Generate attack message
        const attackMessage = `${monster.name} hits you for ${damage} damage!`;
        
        // Return the damage without applying it
        return { message: attackMessage, damage };
    } else {
        return { message: `${monster.name} misses you!`, damage: 0 };
    }
};
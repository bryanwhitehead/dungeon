'use client';
import React from 'react';
import styles from './InventoryModal.module.css';

export default function InventoryModal({ player, onClose, setPlayer }) {
  const inventory = player.inventory || [];
  const equipped  = player.equipment || {};

  const handleEquip = (item) => {
    setPlayer(prev => {
      // 1) Build new equipment object
      const newEq = { ...prev.equipment, [item.slot]
        
        : item };

      // 2) Pull stat diffs off ring & amulet (or {} if none)
      const ringDiff   = newEq.ring   ?.statsDiff || {};
      const amuletDiff = newEq.amulet ?.statsDiff || {};

      // 3) Rebuild stats from baseStats + bonuses
      const newStats = { ...prev.baseStats };
      for (const [stat, bonus] of Object.entries(ringDiff)) {
        newStats[stat] = (newStats[stat] || 0) + bonus;
      }
      for (const [stat, bonus] of Object.entries(amuletDiff)) {
        newStats[stat] = (newStats[stat] || 0) + bonus;
      }

      // 4) Clamp current HP to the new maxHp if it changed
      const newHp = Math.min(prev.hp, newStats.maxHp);

      return {
        ...prev,
        equipment: newEq,
        stats:     newStats,
        hp:        newHp,
      };
    });
  };

  const handleUseScroll = (scroll) => {
    // TODO: trigger effect(scroll.effectId)
    setPlayer(prev => {
      const inv = prev.inventory
        .map(i =>
          i.itemId === scroll.itemId
            ? { ...i, count: i.count - 1 }
            : i
        )
        .filter(i => i.count > 0);
      return { ...prev, inventory: inv };
    });
  };

  // group by slot
  const grouped = {
    weapons: inventory.filter(i => i.slot === 'weapon'),
    armor:   inventory.filter(i => i.slot === 'armor'),
    scrolls: inventory.filter(i => i.slot === 'scroll'),
    rings:   inventory.filter(i => i.slot === 'ring'),
    amulets: inventory.filter(i => i.slot === 'amulet'),
  };

  return (
    <div className={styles.modal}>
      <div className={styles.header}>
        <h2>Inventory</h2>
        <button className={styles.closeButton} onClick={onClose}>&times;</button>
      </div>

      {/* ----------------------- */}
      {/* Equipped section */}
      <div className={styles.equipped}>
        <div>
          <strong>Weapon:</strong> {equipped.weapon?.name || 'None'}
        </div>
        <div>
          <strong>Armor:</strong> {equipped.armor?.name || 'None'}
        </div>
        <div>
          <strong>Ring:</strong> {equipped.ring?.name || 'None'}
        </div>
        <div>
          <strong>Amulet:</strong> {equipped.amulet?.name || 'None'}
        </div>
      </div>
      {/* ----------------------- */}

      <div className={styles.groups}>
        {Object.entries(grouped).map(([group, items]) => (
          <div key={group} className={styles.group}>
            <strong className={styles.groupTitle}>
              {group.charAt(0).toUpperCase() + group.slice(1)}
            </strong>

            {items.length > 0 ? (
              <div className={styles.itemList}>
                {items.map((item, idx) => {
                  const isScroll = group === 'scrolls';
                  const label = `${item.name}${item.count > 1 ? ` x${item.count}` : ''}`;

                  return (
                    <button
                      key={`${item.itemId}-${idx}`}
                      className={styles.itemButton}
                      onClick={() =>
                        isScroll
                          ? handleUseScroll(item)
                          : handleEquip(item)
                      }
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className={styles.empty}>—</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

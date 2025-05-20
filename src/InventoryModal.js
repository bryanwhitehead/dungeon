'use client';
import React from 'react';
import styles from './InventoryModal.module.css';

export default function InventoryModal({ player, onClose, setPlayer }) {
  const inventory = player.inventory || [];
  const equipped  = player.equipment || {};

  const handleEquip = (item) => {
    setPlayer(prev => ({
      ...prev,
      equipment: {
        ...prev.equipment,
        [item.slot]: item,
      }
    }));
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

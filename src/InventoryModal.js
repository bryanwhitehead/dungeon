'use client';
import React from 'react';
import styles from './InventoryModal.module.css';

export default function InventoryModal({ player, onClose, setPlayer }) {
  const inventory = player.inventory || [];
  const equipped = player.equipment || {};

  const handleEquip = (item) => {
    setPlayer(prev => ({
      ...prev,
      equipment: {
        ...prev.equipment,
        [item.slot]: item,
      }
    }));
  };

  const grouped = {
    weapons: inventory.filter(i => i.slot === 'weapon'),
    armor: inventory.filter(i => i.slot === 'armor'),
  };

  return (
    <div className={styles.modal}>
      <div className={styles.header}>
        <h2>Inventory</h2>
        <button className={styles.closeButton} onClick={onClose}>&times;</button>
      </div>

      <div className={styles.equipped}>
        <div><strong>Equipped Weapon:</strong> {equipped.weapon?.name || 'None'}</div>
        <div><strong>Equipped Armor:</strong> {equipped.armor?.name || 'None'}</div>
      </div>

      {Object.entries(grouped).map(([group, items]) => (
        <div key={group} className={styles.group}>
          <strong className={styles.groupTitle}>{group.charAt(0).toUpperCase() + group.slice(1)}</strong>
          {items.length > 0 ? (
            items.map((item, idx) => (
              <button
                key={idx}
                className={styles.itemButton}
                onClick={() => handleEquip(item)}
              >
                {item.name}
              </button>
            ))
          ) : (
            <div className={styles.empty}>—</div>
          )}
        </div>
      ))}
    </div>
  );
}

// utils/getEffectiveStats.js

export default function getEffectiveStats(player) {
  const base = player?.stats || {};
  const equipment = player?.equipment || {};

  // Initialize with base stats
  const effective = {
    str: base.str || 0,
    dex: base.dex || 0,
    wis: base.wis || 0,
    int: base.int || 0,
    sta: base.sta || 0,
    agi: base.agi || 0,
  };

  // Loop through each equipped item
  Object.values(equipment).forEach((item) => {
    if (item?.bonus) {
      for (const [key, value] of Object.entries(item.bonus)) {
        if (effective.hasOwnProperty(key)) {
          effective[key] += value;
        }
      }
    }
  });

  return effective;
}

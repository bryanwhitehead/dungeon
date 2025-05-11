'use client';
import { useState } from 'react';
import { createPlayer } from './character/createPlayer';
import styles from './StartScreen.module.css';
import { getAbsoluteImagePath } from './utils/setInteractionImage';
import { playOrganIntro } from './utils/OrganIntro';


export default function StartScreen({ onCharacterCreated }) {
  const [name, setName] = useState('');
  const [statOptions, setStatOptions] = useState([]);
  const [step, setStep] = useState('intro');

  const generateStatSet = () => ({
    str: rollStat(),
    int: rollStat(),
    wis: rollStat(),
    dex: rollStat(),
    agi: rollStat(),
    sta: rollStat(),
  });

  const handleStart = async () => {
    await playOrganIntro(); // 🔊 play music on interaction
    const options = Array.from({ length: 5 }, generateStatSet);
    setStatOptions(options);
    setStep('select');
  };

  
  
  const handleSelect = (stats) => {
    const player = createPlayer(name, stats);
    onCharacterCreated(player);
  };

  const handleCheatReroll = () => {
    const boostedOptions = Array.from({ length: 5 }, () => {
      const base = generateStatSet();
      return Object.fromEntries(
        Object.entries(base).map(([key, value]) => [key, Math.min(value + 3, 18)])
      );
    });
    setStatOptions(boostedOptions);
  };

  return (
    <div className={styles.container}>
      <img src={getAbsoluteImagePath('dungeon/images/startBG.png')} className={styles.background} alt="Background" />
      <div className={styles.overlay}>
        {step === 'intro' && (
          <div className={styles.intro}>
            <h1>Adventure into Stone Vein</h1>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />&nbsp;&nbsp;
            <button onClick={handleStart} disabled={!name}>Start Game</button>
          </div>
        )}

        {step === 'select' && (
          <div className={styles.cardsWrapper}>
            <h2 className={styles.h2Shadow}>Select Your Stats</h2>
            <div className={styles.cards}>
              {statOptions.map((s, i) => (
                <div key={i} className={styles.card} onClick={() => handleSelect(s)}>
                  STR: {s.str}<br />
                  WIS: {s.wis}<br />
                  DEX: {s.dex}<br />
                  STA: {s.sta}<br />
                  AGI: {s.agi}<br />
                  INT: {s.int}
                </div>
              ))}
            </div>

            <div className={styles.actions}>
            <div className={styles.actions}>
              <button onClick={handleCheatReroll}>Cheat</button>
            </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Utility
const rollStat = () =>
  Math.floor(Math.random() * 6 + 1) +
  Math.floor(Math.random() * 6 + 1) +
  Math.floor(Math.random() * 6 + 1);

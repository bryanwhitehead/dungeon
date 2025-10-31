'use client';

import { useEffect, useRef, useState } from 'react';
import { getRankByXp } from './combat/xpUtils';
// import { generateDungeonLevels } from './utils/generateDungeonLevels';
// import { createPlayer } from './character/createPlayer';
import { createDungeon } from './utils/createDungeon';
import StartScreen from './StartScreen';
import { getAbsoluteImagePath } from './utils/setInteractionImage';
import { renderDungeon } from './utils/renderDungeon';
import { setupInput } from './utils/input';
import InventoryModal from './InventoryModal';
import styles from './page.module.css';

export default function Home() {
  const canvasRef = useRef(null);
  const loadedFromFile = useRef(false);
  const [levels, setLevels] = useState([]);
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [player, setPlayer] = useState(null);
  const [message, setMessage] = useState('');
  const [interactionImage, setInteractionImage] = useState('dungeon/images/dungGen1.png');
  const [characterProfile, setCharacterProfile] = useState(null);
  const [showInventory, setShowInventory] = useState(false);
  const [gold, setGold] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const canvas = canvasRef.current;
      if (!canvas || levels.length === 0 || !player) return;
  
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
  
      const currentLevel = levels[currentLevelIndex];
      renderDungeon(ctx, currentLevel, player, currentLevel.objects);
    }, 120); // 10 FPS
  
    return () => clearInterval(interval);
  }, [levels, currentLevelIndex, player]);

  const getGameState = () => ({
    player,
    levels: levels.map((level) => ({
      ...level,
      visitedRooms: Array.from(level.visitedRooms ?? []),
      visitedTiles: Array.from(level.visitedTiles ?? []),
    })),
    currentLevelIndex,
    message,
    gold,
  });

  const loadGameState = (state) => {
    const rehydratedLevels = state.levels.map((level) => ({
      ...level,
      visitedRooms: new Set(Array.isArray(level.visitedRooms) ? level.visitedRooms : []),
      visitedTiles: new Set(Array.isArray(level.visitedTiles) ? level.visitedTiles : []),
    }));

    loadedFromFile.current = true;
    setLevels(rehydratedLevels);
    setPlayer(state.player);
    setCurrentLevelIndex(state.currentLevelIndex);
    setMessage(state.message);
    setGold(state.gold);

    setCharacterProfile({
      name: state.player.name,
      stats: state.player.stats,
    });
  };

  const saveToFile = () => {
    const state = getGameState();
    const blob = new Blob([JSON.stringify(state)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'stone-vein-save.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const loadFromFile = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        loadGameState(parsed);
      } catch (err) {
        console.error('Failed to load save file', err);
      }
    };

    reader.readAsText(file);
  };

  useEffect(() => {
    if (!characterProfile || loadedFromFile.current) return;
  
    // Generate 25 dungeon levels, passing level index into createDungeon
    const dungeonLevels = Array.from({ length: 25 }, (_, i) => createDungeon(50, 37, i));
    const firstLevel = dungeonLevels[0];
  
    const spawnTile = firstLevel.rooms.length > 0
      ? {
          x: Math.floor(firstLevel.rooms[0].x + firstLevel.rooms[0].width / 2),
          y: Math.floor(firstLevel.rooms[0].y + firstLevel.rooms[0].height / 2),
        }
      : firstLevel.map.flat().find(tile => tile.type === 'floor') || { x: 1, y: 1 };
  
    const newPlayer = {
      ...characterProfile,
      x: spawnTile.x,
      y: spawnTile.y,
    };
  
    const spawnTileData = firstLevel.map[spawnTile.y]?.[spawnTile.x];
    if (spawnTileData?.roomId !== undefined) {
      firstLevel.visitedRooms.add(spawnTileData.roomId);
    }
  
    setLevels(dungeonLevels);
    setPlayer(newPlayer);
  }, [characterProfile]);

  useEffect(() => {
    if (!player || levels.length === 0) return;

    const currentLevel = levels[currentLevelIndex];
    const objects = currentLevel.objects;

    const cleanup = setupInput(
      player,
      currentLevel,
      objects,
      (newPlayer) => {
        setPlayer(newPlayer);
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (ctx) renderDungeon(ctx, currentLevel, newPlayer, currentLevel.objects);
      },
      (newObjects) => {
        setLevels(prev => {
          const updated = [...prev];
          updated[currentLevelIndex] = {
            ...updated[currentLevelIndex],
            objects: newObjects,
          };
          return updated;
        });
      },
      setMessage,
      setGold,
      currentLevelIndex,
      setCurrentLevelIndex,
      levels,
      setInteractionImage,
      setShowInventory
    );

    return cleanup;
  }, [player, levels, currentLevelIndex]);

  useEffect(() => {
    if (!player || levels.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const currentLevel = levels[currentLevelIndex];
    renderDungeon(ctx, currentLevel, player, currentLevel.objects);
  }, [player, levels, currentLevelIndex]);

  if (!characterProfile) {
    return <StartScreen onCharacterCreated={setCharacterProfile} />;
  }



  return (
    <div className={styles.container}>
      {/* Save / Load UI */}
      <div className={styles.saveLoadButtons}>
        <button onClick={saveToFile}>Save Game</button>
        <label>
          Load Game
          <input type="file" accept=".json" onChange={loadFromFile} style={{ display: 'none' }} />
        </label>
      </div>

      {/* Grid Container */}
      <div className={styles.grid}>
        {/* Top Row */}
        <div className={styles.topRow}></div>

        {/* Character Info Column */}
        <div className={styles.leftColumn}>
        {player && (
            <table>
              <thead>
                <tr>
                <td>
                  <span className={styles.name}>{player.name}</span><br />
                  Rank: {getRankByXp(player.xp)} (XP: {player.xp || 0})<br />
                  HP: {player.hp}<br />
                  AC: <br />
                  <br />
                  On Level: {currentLevelIndex + 1}<br />
                  Gold: {gold}<br />
                  Wielding: {player.equipment?.weapon?.name || 'None'}<br />
                  Wearing: {player.equipment?.armor?.name || 'None'}<br />
                  Ring: {player.equipment?.ring?.name || 'None'}<br />
                  Amulet:<br />
                </td>
                <td>
                  <div>STR: {player.stats.str}</div>
                  <div>DEX: {player.stats.dex}</div>
                  <div>WIS: {player.stats.wis}</div>
                  <div>INT: {player.stats.int}</div>
                  <div>CON: {player.stats.sta}</div>
                  <div>AGI: {player.stats.agi}</div>
                </td>
              </tr>
              </thead>
            </table>
              
        )}

        <div>
        {message && (
          <div className={styles.message}>
            {message.split('\n').map((line, i) => (
              <div key={i}>{line}</div>
            ))}
          </div>
        )}
        </div>
          <div className={styles.viewport}>
          {interactionImage ? (
            <img
              src={getAbsoluteImagePath(interactionImage)}
              alt="Interaction"
              style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
            />
          ) : (
            <span style={{ color: 'gray' }}>No interaction</span>
          )}
          </div>
        </div>

        {/* Canvas */}
        <div className={styles.rightColumn}>
          <canvas
            ref={canvasRef}
            width={800}
            height={592}
            className={styles.canvas}
          />
        </div>

        {showInventory && (
          <InventoryModal
            player={player}
            onClose={() => setShowInventory(false)}
            setPlayer={setPlayer}
          />
        )}

        {/* Bottom Row */}
        <div className={styles.bottomRow}>
          {/* Level Navigation */}
          <button onClick={() => setCurrentLevelIndex((prev) => Math.max(prev - 1, 0))}>
            ⬆ Prev Level
          </button>
          <button onClick={() => setCurrentLevelIndex((prev) => Math.min(prev + 1, levels.length - 1))}>
            ⬇ Next Level
          </button>

          {/* HP Adjustment */}
          <button
            onClick={() =>
              setPlayer(prev => {
                const maxHp = prev.stats?.maxHp ?? 0;
                return { ...prev, hp: maxHp };
              })
            }
          >
            Full Heal
          </button>
          <button
            onClick={() =>
              setPlayer(prev => {
                const newHp = Math.max((prev.hp || 0) - 5, 0);
                return { ...prev, hp: newHp };
              })
            }
          >
            -5 HP
          </button>
        </div>

      </div>
    </div>
  );
}

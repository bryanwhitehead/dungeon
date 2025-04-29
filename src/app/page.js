'use client';

import { useEffect, useRef, useState } from 'react';
import { generateDungeonLevels } from './utils/generateDungeonLevels';
import { createPlayer } from './utils/createPlayer';
import { placeObjects } from './utils/placeObjects';
import { renderDungeon } from './utils/renderDungeon';
import { setupInput } from './utils/input'; // add this!

export default function Home() {
  const canvasRef = useRef(null);
  const [levels, setLevels] = useState([]);
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [player, setPlayer] = useState(null);
  const [objects, setObjects] = useState([]);   // <-- Add this
  const [message, setMessage] = useState('');   // <-- Optional: For UI messages
  const [interactionImage, setInteractionImage] = useState(null);
  const [gold, setGold] = useState(0);

  // Setup dungeon and player
  useEffect(() => {
    const dungeonLevels = generateDungeonLevels(50, 37).map((level, index) => {
      const objects = placeObjects(level.map, index, [
        { type: 'chest', count: Math.floor(Math.random() * 4) + 2 },
        { type: 'fountain', count: 1, chance: 0.3 },
        { type: 'food', count: 3 },
      ]);
      return { ...level, objects };  // Store objects in each level
    });
  
    const firstLevel = dungeonLevels[0];
    const spawnTile = firstLevel.rooms.length > 0
      ? {
          x: Math.floor(firstLevel.rooms[0].x + firstLevel.rooms[0].width / 2),
          y: Math.floor(firstLevel.rooms[0].y + firstLevel.rooms[0].height / 2)
        }
      : firstLevel.map.flat().find(tile => tile.type === 'floor') || { x: 1, y: 1 };
  
    setLevels(dungeonLevels);
    setPlayer(createPlayer(spawnTile.x, spawnTile.y));
    setObjects(firstLevel.objects);  // Initialize objects for the first level
  }, []);

  useEffect(() => {
    if (!levels.length) return;
    setObjects(levels[currentLevelIndex].objects);
  }, [currentLevelIndex, levels]);

  useEffect(() => {
    if (!levels.length) return;
  
    setLevels(prevLevels => {
      const updatedLevels = [...prevLevels];
      updatedLevels[currentLevelIndex] = {
        ...updatedLevels[currentLevelIndex],
        objects,
      };
      return updatedLevels;
    });
  }, [objects]);

  // Setup input
  useEffect(() => {
    if (!player || levels.length === 0) return;
  
    const currentLevel = levels[currentLevelIndex];
  
    const cleanup = setupInput(
      player,
      currentLevel.map,
      objects,
      setPlayer,
      setObjects,
      setMessage,
      setGold,
      currentLevelIndex,
      setCurrentLevelIndex,
      levels,
      setInteractionImage // <<< ADD THIS
    );
  
    return cleanup;
  }, [player, levels, currentLevelIndex, objects]); // <-- Also add objects here for updates


  // Render dungeon
  useEffect(() => {
    if (!player || levels.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const currentLevel = levels[currentLevelIndex];
    renderDungeon(ctx, currentLevel.map, player, currentLevel.floorChar, currentLevel.floorColor, objects);

  }, [player, levels, currentLevelIndex]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: '#330000' }}>
      <div style={{ display: 'flex', flex: 1 }}>
        
        {/* Left stats panel */}
        <div style={{ width: '250px', color: 'white', fontFamily: 'monospace', padding: '16px', display: 'flex', flexDirection: 'column' }}>
          <div>Dungeon Level: {currentLevelIndex}</div>
          <div>Gold: {player?.gold || 0}</div>
  
          {/* Image box INSIDE stats panel */}
          <div style={{
            width: '100%',
            height: '250px',
            border: '1px solid #b8860b',
            marginTop: '12px',
            backgroundColor: '#111',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {interactionImage ? (
              <img
                src={interactionImage}
                alt="Interaction"
                style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
              />
            ) : (
              <span style={{ color: 'gray', fontFamily: 'monospace' }}>No interaction</span>
            )}
          </div>
        </div>
  
        {/* Right canvas area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', backgroundColor: '#330000' }}>
          <canvas ref={canvasRef} width={800} height={592} style={{ border: '2px solid #b8860b' }} />
  
          {/* Message bar */}
          <div style={{ 
            width: '800px', 
            height: '24px', 
            color: 'white', 
            fontFamily: 'monospace', 
            textAlign: 'left', 
            padding: '4px 0' 
          }}>
            {message || '\u00A0' /* non-breaking space to avoid collapse */}
          </div>
        </div>
  
      </div>
    </div>
  );
  
}

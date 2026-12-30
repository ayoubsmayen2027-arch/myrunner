import { useEffect, useRef } from 'react';
import { createGame } from '../game/engine';

export default function GameCanvas({ onScore, onCoins, onGameOver, skin, gameRef }) {
  const canvasRef = useRef(null);
  useEffect(() => {
    const game = createGame(canvasRef.current, { onScore, onCoins, onGameOver }, skin);
    gameRef.current = game;
    const onKey = (e) => {
      if (['Space', 'ArrowUp', 'KeyW'].includes(e.code)) { e.preventDefault(); game.jump(); }
    };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); game.destroy(); };
  }, [skin]);
  return <canvas ref={canvasRef} className="game-canvas" onPointerDown={() => gameRef.current?.jump()} aria-label="Cyber Runner game area" />;
}
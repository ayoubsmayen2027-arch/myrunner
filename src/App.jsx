import { useRef, useState } from 'react';
import { Gamepad2, Trophy, Coins, Play, RotateCcw, ShoppingBag, Zap, ExternalLink } from 'lucide-react';
import GameCanvas from './components/GameCanvas';

const skins = [
  { id: 'cyan', name: 'Neon Cyan', color: '#5cf2ff', price: 0, description: 'The classic runner.' },
  { id: 'pink', name: 'Hot Pink', color: '#ff5ca8', price: 100, description: 'A bright arcade look.' },
  { id: 'gold', name: 'Solar Gold', color: '#ffd166', price: 250, description: 'Shine through the night.' }
];

export default function App() {
  const gameRef = useRef(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => Number(localStorage.getItem('cyber-best') || 0));
  const [coins, setCoins] = useState(0);
  const [wallet, setWallet] = useState(() => Number(localStorage.getItem('cyber-wallet') || 0));
  const [owned, setOwned] = useState(() => JSON.parse(localStorage.getItem('cyber-owned') || '["cyan"]'));
  const [skinId, setSkinId] = useState(() => localStorage.getItem('cyber-skin') || 'cyan');
  const [status, setStatus] = useState('ready');
  const [showShop, setShowShop] = useState(false);
  const [lastCoins, setLastCoins] = useState(0);
  const skin = skins.find(s => s.id === skinId) || skins[0];

  const updateCoins = (n) => setCoins(n);
  const gameOver = (finalScore, earned) => {
    setStatus('over'); setLastCoins(earned);
    const newBest = Math.max(best, finalScore); setBest(newBest);
    localStorage.setItem('cyber-best', String(newBest));
    const newWallet = wallet + earned; setWallet(newWallet);
    localStorage.setItem('cyber-wallet', String(newWallet));
  };
  const start = () => { setScore(0); setCoins(0); setStatus('playing'); gameRef.current?.start(); };
  const buySkin = (s) => {
    if (owned.includes(s.id)) { setSkinId(s.id); localStorage.setItem('cyber-skin', s.id); return; }
    if (wallet < s.price) return;
    const nextWallet = wallet - s.price, nextOwned = [...owned, s.id];
    setWallet(nextWallet); setOwned(nextOwned); setSkinId(s.id);
    localStorage.setItem('cyber-wallet', String(nextWallet));
    localStorage.setItem('cyber-owned', JSON.stringify(nextOwned));
    localStorage.setItem('cyber-skin', s.id);
  };

  return <main className="shell">
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-mark"><Zap size={20}/></span> CYBER<span>RUNNER</span></a>
      <nav><a href="#how">How to play</a><a href="#sell">Publish & sell</a></nav>
      <button className="shop-button" onClick={() => setShowShop(!showShop)}><ShoppingBag size={17}/> Skin shop</button>
    </header>

    <section className="hero">
      <div className="eyebrow"><span className="pulse"/> HTML5 ARCADE · PLAY IN YOUR BROWSER</div>
      <h1>RUN THE <em>NEON</em><br/>FRONTIER.</h1>
      <p className="subtitle">Jump, dodge, survive. How far can you run?</p>
      <div className="stats">
        <div className="stat"><Trophy size={18}/><span>BEST SCORE</span><b>{best.toLocaleString()}</b></div>
        <div className="stat"><Coins size={18}/><span>YOUR COINS</span><b>{wallet.toLocaleString()}</b></div>
        <div className="stat"><Gamepad2 size={18}/><span>THIS RUN</span><b>{score.toLocaleString()}</b></div>
      </div>
    </section>

    <section className="game-layout">
      <div className="game-card">
        <div className="game-head"><div><span className="live-dot"/> ARCADE SESSION</div><span className="session">{status === 'playing' ? 'IN PROGRESS' : status === 'over' ? 'RUN ENDED' : 'READY'}</span></div>
        <div className="canvas-wrap">
          <GameCanvas skin={skin.color} gameRef={gameRef} onScore={setScore} onCoins={updateCoins} onGameOver={gameOver}/>
          {status !== 'playing' && <div className="overlay">
            <div className="overlay-icon">{status === 'over' ? '✦' : '▶'}</div>
            <h2>{status === 'over' ? 'RUN COMPLETE' : 'READY, RUNNER?'}</h2>
            <p>{status === 'over' ? `Score ${score} · ${lastCoins} coins earned` : 'Press start, then jump over the obstacles.'}</p>
            <button className="primary-button" onClick={start}><Play size={17} fill="currentColor"/> {status === 'over' ? 'RUN AGAIN' : 'START GAME'}</button>
          </div>}
        </div>
        <div className="game-foot"><span>◀ SPACE / ↑ / W TO JUMP</span><span>TOUCH THE GAME TO JUMP</span></div>
      </div>
      <aside className="side-panel">
        <div className="panel-title">RUN DATA <span>LIVE</span></div>
        <div className="metric"><small>CURRENT SCORE</small><strong>{score.toLocaleString()}</strong></div>
        <div className="metric"><small>COINS THIS RUN</small><strong className="gold">{coins}</strong></div>
        <div className="metric"><small>ACTIVE RUNNER</small><strong className="skin-name"><i style={{background:skin.color}}/>{skin.name}</strong></div>
        <div className="tip"><b>RUNNER TIP</b><p>Watch the obstacle height. A well-timed jump is the key to a new high score.</p></div>
        <button className="secondary-button" onClick={start}><RotateCcw size={15}/> Restart run</button>
      </aside>
    </section>

    {showShop && <section className="shop" id="shop"><div className="section-heading"><div><div className="eyebrow">CUSTOMIZE YOUR RUNNER</div><h2>NEON SKIN SHOP</h2></div><button className="close-button" onClick={() => setShowShop(false)}>Close ×</button></div>
      <div className="skin-grid">{skins.map(s => <article className={`skin-card ${skinId === s.id ? 'selected' : ''}`} key={s.id}>
        <div className="skin-preview" style={{'--skin':s.color}}><div className="mini-runner"/></div><h3>{s.name}</h3><p>{s.description}</p>
        <button className="skin-buy" disabled={!owned.includes(s.id) && wallet < s.price} onClick={() => buySkin(s)}>{owned.includes(s.id) ? (skinId === s.id ? 'EQUIPPED' : 'EQUIP') : `UNLOCK · ${s.price} COINS`}</button>
      </article>)}</div>
      <p className="demo-note">Demo shop: coins and unlocks are stored locally in this browser. They are not real-money purchases.</p>
    </section>}

    <section className="how" id="how"><div className="eyebrow">THE CONTROLS</div><h2>THREE STEPS. ONE MORE RUN.</h2><div className="steps">
      <div><b>01</b><h3>Start running</h3><p>Press Start Game to begin your arcade session.</p></div>
      <div><b>02</b><h3>Time your jump</h3><p>Use Space, W, ↑, or tap the game area.</p></div>
      <div><b>03</b><h3>Collect and unlock</h3><p>Earn coins as you run and unlock new runner colors.</p></div>
    </div></section>

    
    <footer>CYBER RUNNER <span>·</span> BUILT WITH REACT + VITE + HTML5 CANVAS <span>·</span> YOUR NEXT HIGH SCORE STARTS NOW</footer>
  </main>;
}
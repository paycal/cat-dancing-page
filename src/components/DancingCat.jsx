import { useState } from 'react';
import catSvg from '../assets/images/cat.svg';
import '../styles/animations.css';

function DancingCat() {
  const [isPlaying, setIsPlaying] = useState(true);

  const toggleAnimation = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="dancing-cat-container">
      <div className="stage">
        <img
          src={catSvg}
          alt="Dancing Cat"
          className={`dancing-cat ${isPlaying ? 'dancing' : 'paused'}`}
        />
      </div>

      <div className="controls">
        <button
          className="control-button"
          onClick={toggleAnimation}
          aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
        >
          {isPlaying ? '⏸️ Pause' : '▶️ Play'}
        </button>
        <p className="control-text">
          {isPlaying ? '🎵 Dancing in progress!' : '💤 Paused'}
        </p>
      </div>

      <div className="title">
        <h1>Dancing Cat</h1>
        <p>Watch the cat dance!</p>
      </div>
    </div>
  );
}

export default DancingCat;

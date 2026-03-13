import React, { useState, useEffect } from 'react';
import './Game.css';
import { useNavigate } from 'react-router-dom';

function Game() {
  const [gamePhase, setGamePhase] = useState('initial');
  const [timeLeft, setTimeLeft] = useState(5);
  const [isViewer, setIsViewer] = useState(() => Math.random() < 0.5);
  const [boxes, setBoxes] = useState(() => {
    const hasPrizeFirst = Math.random() < 0.5;
    return [
      { hasPrice: hasPrizeFirst, icon: '👁️' },    // Caja del observador
      { hasPrice: !hasPrizeFirst, icon: '🤝' }     // Caja del negociador
    ];
  });
  const [winner, setWinner] = useState(null);
  const [finishRequested, setFinishRequested] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (gamePhase === 'initial' && timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);

      if (timeLeft === 1) {
        setTimeout(() => {
          setGamePhase('playing');
        }, 1000);
      }

      return () => clearTimeout(timer);
    }
  }, [timeLeft, gamePhase]);

  const handleSwapBoxes = () => {
    const contents = document.querySelectorAll('.box-content');
    contents.forEach(content => content.classList.add('hiding'));

    setTimeout(() => {
      setBoxes(prev => prev.reverse());
      setTimeout(() => {
        contents.forEach(content => content.classList.remove('hiding'));
      }, 50);
    }, 300);
  };

  const handleRequestFinish = () => {
    setFinishRequested(true);
  };

  const handleAcceptFinish = () => {
    setGamePhase('finished');
    setWinner(boxes[0].hasPrice ? 'player1' : 'player2');
  };

  return (
    <div className={`game-container ${isViewer ? 'viewer-view' : 'negotiator-view'}`}>
      <button 
        className="test-role-button"
        onClick={() => setIsViewer(prev => !prev)}
        style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          padding: '5px 10px',
          background: '#e74c3c',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          zIndex: 1000
        }}
      >
        Cambiar Rol (Test)
      </button>

      <div className="role-announcement">
        {isViewer ? (
          <>
            <div className="role-badge observer">👁️ Observador</div>
            {gamePhase === 'initial' && (
              <>
                <p className="role-instruction">Memoriza la posición del premio</p>
                <div className="countdown">{timeLeft}s</div>
              </>
            )}
          </>
        ) : (
          <>
            <div className="role-badge negotiator">🤝 Negociador</div>
            {gamePhase === 'initial' && (
              <>
                <p className="role-instruction">Espera mientras el observador mira las cajas</p>
                <div className="countdown">{timeLeft}s</div>
              </>
            )}
          </>
        )}
      </div>

      <div className="game-table">
        <div className="opponent-section">
          <div className="player-avatar">
            <img src="/path/to/avatar.png" alt="Oponente" />
            <span>{isViewer ? 'Negociador' : 'Observador'}</span>
          </div>
          
          <div className="cube-container opponent">
            <div className="cube">
              <div className="cube-face front"></div>
              <div className="cube-face back"></div>
              <div className="cube-face right"></div>
              <div className="cube-face left"></div>
              <div className="cube-face top"></div>
              <div className="cube-face bottom"></div>
            </div>
            <div className="cube-content">?</div>
          </div>
        </div>

        <div className="player-section">
          <div className="cube-container player">
            <div className="cube">
              <div className="cube-face front"></div>
              <div className="cube-face back"></div>
              <div className="cube-face right"></div>
              <div className="cube-face left"></div>
              <div className="cube-face top"></div>
              <div className="cube-face bottom"></div>
            </div>
            <div className="cube-content">?</div>
          </div>

          <div className="player-avatar">
            <img src="/path/to/avatar.png" alt="Tú" />
            <span>Tú ({isViewer ? 'Observador' : 'Negociador'})</span>
          </div>
        </div>

        {gamePhase === 'playing' && !isViewer && (
          <div className="controls">
            <button onClick={handleSwapBoxes} className="swap-button">
              <span className="swap-icon">🔄</span>
              Intercambiar Cajas
            </button>
            
            {isViewer ? (
              <button 
                onClick={handleRequestFinish} 
                className={`finish-button ${finishRequested ? 'requested' : ''}`}
                disabled={finishRequested}
              >
                {finishRequested ? 'Petición Enviada' : 'Solicitar Finalizar Partida'}
              </button>
            ) : (
              finishRequested && (
                <button 
                  onClick={handleAcceptFinish} 
                  className="finish-button accept"
                >
                  Aceptar Finalizar Partida
                </button>
              )
            )}
          </div>
        )}
      </div>

      {gamePhase === 'finished' && (
        <div className="results-overlay">
          <h2>¡Partida Finalizada!</h2>
          <p>Ganador: {winner === 'player1' ? 'Observador' : 'Negociador'}</p>
          <p>Premio: 400 monedas</p>
          <button onClick={() => navigate('/')}>Volver al Inicio</button>
        </div>
      )}
    </div>
  );
}

export default Game;

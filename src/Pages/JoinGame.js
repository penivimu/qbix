import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './GameForms.css';

function JoinGame() {
  const navigate = useNavigate();
  const [code, setCode] = useState('');

  const handleJoinGame = () => {
    // Aquí iría la lógica para unirse a la sala
    navigate('/partida');
  };

  return (
    <div className="game-form-container">
      <button className="back-button" onClick={() => navigate('/play')}>
        Volver
      </button>

      <h1 className="game-title">Unirse a Partida</h1>
      
      <div className="form-card">
        <div className="code-input-section">
          <h2>Introduce el Código</h2>
          <input 
            type="text" 
            className="code-input"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="XXXX-XXXX"
            maxLength="9"
          />
        </div>

        <button 
          className="join-button"
          onClick={handleJoinGame}
          disabled={code.length < 8}
        >
          Unirse a la Partida
        </button>
      </div>
    </div>
  );
}

export default JoinGame;

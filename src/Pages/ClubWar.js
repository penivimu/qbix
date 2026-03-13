import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ClubWar.css';

function ClubWar() {
  const navigate = useNavigate();

  return (
    <div className="club-war-container">
      <button className="back-button" onClick={() => navigate('/club')}>
        Volver
      </button>

      <div className="war-content">
        <h1 className="glow-text">Guerra de Clubs</h1>
        <div className="war-status">
          <p>Próximamente disponible</p>
          <p>¡Prepara tu club para competir contra otros!</p>
        </div>
      </div>
    </div>
  );
}

export default ClubWar; 
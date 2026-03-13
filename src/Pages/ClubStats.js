import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ClubStats.css';

function ClubStats() {
  const navigate = useNavigate();

  return (
    <div className="club-stats-container">
      <button className="back-button" onClick={() => navigate('/club')}>
        Volver
      </button>

      <div className="stats-content">
        <h1 className="glow-text">Estadísticas del Club</h1>
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Victorias Totales</h3>
            <p className="stat-value">0</p>
          </div>
          <div className="stat-card">
            <h3>Miembros Activos</h3>
            <p className="stat-value">0/30</p>
          </div>
          <div className="stat-card">
            <h3>Trofeos del Club</h3>
            <p className="stat-value">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ClubStats; 
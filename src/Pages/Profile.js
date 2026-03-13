import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

function Profile() {
  const navigate = useNavigate();

  return (
    <div className="profile-page-container">
      <button className="back-button" onClick={() => navigate('/')}>
        Volver
      </button>

      <div className="profile-content">
        <h1 className="main-title">Tu Perfil</h1>
        
        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar">
              <img src="/default-avatar.png" alt="Avatar" />
              <button className="change-avatar">Cambiar</button>
            </div>
            <div className="profile-info">
              <h2 className="section-title">Nombre_Usuario</h2>
              <p className="profile-level">Nivel 10</p>
              <div className="profile-stats">
                <div className="stat">
                  <span className="stat-value">1500</span>
                  <span className="stat-label">Trofeos</span>
                </div>
                <div className="stat">
                  <span className="stat-value">45</span>
                  <span className="stat-label">Victorias</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="stats-section">
          <h2 className="section-title">Estadísticas</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Partidas Jugadas</h3>
              <p>100</p>
            </div>
            <div className="stat-card">
              <h3>Victorias</h3>
              <p>45</p>
            </div>
            <div className="stat-card">
              <h3>Ratio Victoria</h3>
              <p>45%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile; 
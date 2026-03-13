import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Club.css';
import ClubChat from '../components/ClubChat';
import searchBg from '../images/club/search-bg.jpg';
import warBg from '../images/club/war-bg.jpg';
import statsBg from '../images/club/stats-bg.jpg';
import profileBg from '../images/club/profile-bg.jpg';

// Añade este objeto con los estilos
const buttonStyles = {
  search: { 
    '--bg-image': `url(${searchBg})`
  },
  war: { 
    '--bg-image': `url(${warBg})`
  },
  stats: { 
    '--bg-image': `url(${statsBg})`
  },
  profile: { 
    '--bg-image': `url(${profileBg})`
  }
};

function Club() {
  const navigate = useNavigate();
  const [activeSection] = useState('info');

  return (
    <div className="club-container">
      <button className="back-button" onClick={() => navigate('/')}>
        Volver
      </button>

      <div className="club-layout">
        {/* Panel izquierdo con botones */}
        <div className="club-sidebar">
          <div className="club-nav">
            <button 
              className={`nav-button ${activeSection === 'search' ? 'active' : ''}`}
              onClick={() => navigate('/club/search')}
              data-section="search"
              style={buttonStyles.search}
            >
              <span className="glow-text">Buscar Clubs</span>
            </button>

            <button 
              className={`nav-button ${activeSection === 'war' ? 'active' : ''}`}
              onClick={() => navigate('/club/war')}
              data-section="war"
              style={buttonStyles.war}
            >
              <span className="glow-text">Guerra de Clubs</span>
            </button>

            <button 
              className={`nav-button ${activeSection === 'stats' ? 'active' : ''}`}
              onClick={() => navigate('/club/stats')}
              data-section="stats"
              style={buttonStyles.stats}
            >
              <span className="glow-text">Estadísticas</span>
            </button>

            <button 
              className={`nav-button ${activeSection === 'profile' ? 'active' : ''}`}
              onClick={() => navigate('/club/profile')}
              data-section="profile"
              style={buttonStyles.profile}
            >
              <span className="glow-text">Gestión del Club</span>
            </button>
          </div>
        </div>

        {/* Panel derecho con el chat */}
        <div className="club-chat-panel">
          <ClubChat />
        </div>
      </div>
    </div>
  );
}

export default Club; 
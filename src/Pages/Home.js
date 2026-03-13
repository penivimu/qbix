import './Home.css';
import React, { useState } from 'react';
import DesafiosPopup from '../components/DesafiosPopup';
import { useNavigate } from 'react-router-dom';
import playBg from '../images/home/play-bg.jpg';
import teamBg from '../images/home/team-bg.jpg';
import clubBg from '../images/home/club-bg.jpg';
import challengesBg from '../images/home/challenges-bg.jpg';

const buttonStyles = {
  play: { '--bg-image': `url(${playBg})` },
  team: { '--bg-image': `url(${teamBg})` },
  club: { '--bg-image': `url(${clubBg})` },
  challenges: { '--bg-image': `url(${challengesBg})` }
};

function Home() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const navigate = useNavigate();

  const handleIconClick = (route) => {
    navigate(route);
  };

  return (
    <div className="home-container">
      <div className="stats-container">
        <div className="stats-box">
          <img src="/icons/bronze-coin.svg" alt="Monedas de Bronce" />
          <span>1,234</span>
        </div>
        <div className="stats-box">
          <img src="/icons/silver-coin.svg" alt="Monedas de Plata" />
          <span>156</span>
        </div>
        <div className="stats-box">
          <img src="/icons/gold-coin.svg" alt="Monedas de Oro" />
          <span>25</span>
        </div>
      </div>

      <div className="icon-container">
        <div 
          className="icon" 
          title="Tu Perfil" 
          onClick={() => handleIconClick('/profile')}
        >
          <img src="/icons/profile.png" alt="Perfil" />
        </div>
        <div 
          className="icon" 
          title="Añadir Amigos" 
          onClick={() => handleIconClick('/friends')}
        >
          <img src="/icons/friends.png" alt="Amigos" />
        </div>
        <div 
          className="icon" 
          title="Tienda" 
          onClick={() => handleIconClick('/shop')}
        >
          <img src="/icons/shop.png" alt="Tienda" />
        </div>
        <div 
          className="icon" 
          title="Intercambiar Monedas" 
          onClick={() => handleIconClick('/exchange')}
        >
          <img src="/icons/coins.png" alt="Monedas" />
        </div>
      </div>

      <div className="main-button-container">
        <div className="horizontal-buttons">
          <div 
            className="button-box neon-box" 
            onClick={() => navigate('/play')}
            style={buttonStyles.play}
            data-section="play"
          >
            <h2 className="glow-text">JUGAR</h2>
          </div>
          
          <div 
            className="button-box neon-box"
            style={buttonStyles.team}
            data-section="team"
          >
            <h2 className="glow-text">EQUIPO</h2>
          </div>
        </div>

        <div className="vertical-buttons">
          <div 
            className="button-box neon-box" 
            onClick={() => navigate('/club')}
            style={buttonStyles.club}
            data-section="club"
          >
            <h2 className="glow-text">CLUB</h2>
          </div>
          <div 
            className="button-box neon-box" 
            onClick={() => setIsPopupOpen(true)}
            style={buttonStyles.challenges}
            data-section="challenges"
          >
            <h2 className="glow-text">DESAFÍOS</h2>
          </div>
        </div>
      </div>

      <DesafiosPopup 
        isOpen={isPopupOpen} 
        onClose={() => setIsPopupOpen(false)} 
      />
    </div>
  );
}

export default Home;


import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Customize.css';

function Customize() {
  const navigate = useNavigate();
  const [mainCategory, setMainCategory] = useState('cube');
  const [subCategory, setSubCategory] = useState('skins');
  const [selectedItem, setSelectedItem] = useState(null);

  const categories = {
    cube: [
      { id: 'skins', name: 'Skins', icon: <i className="fas fa-paint-brush"></i> },
      { id: 'effects', name: 'Efectos', icon: <i className="fas fa-magic"></i> },
      { id: 'animations', name: 'Animaciones', icon: <i className="fas fa-compact-disc"></i> }
    ],
    emotes: [
      { id: 'player', name: 'Jugador', icon: <i className="fas fa-user"></i> },
      { id: 'game', name: 'Juego', icon: <i className="fas fa-gamepad"></i> },
      { id: 'social', name: 'Social', icon: <i className="fas fa-comments"></i> }
    ]
  };

  const items = {
    skins: [
      { 
        id: 1, 
        name: 'Neón Azul', 
        equipped: true,
        style: {
          front: { background: '#00f7ff', borderColor: '#00f7ff', boxShadow: '0 0 15px rgba(0, 247, 255, 0.5)' },
          back: { background: '#0066ff', borderColor: '#00f7ff', boxShadow: '0 0 15px rgba(0, 247, 255, 0.5)' },
          right: { background: '#00ccff', borderColor: '#00f7ff', boxShadow: '0 0 15px rgba(0, 247, 255, 0.5)' },
          left: { background: '#0099ff', borderColor: '#00f7ff', boxShadow: '0 0 15px rgba(0, 247, 255, 0.5)' },
          top: { background: '#00ddff', borderColor: '#00f7ff', boxShadow: '0 0 15px rgba(0, 247, 255, 0.5)' },
          bottom: { background: '#0088ff', borderColor: '#00f7ff', boxShadow: '0 0 15px rgba(0, 247, 255, 0.5)' }
        }
      },
      { 
        id: 2, 
        name: 'Galaxia',
        style: {
          front: { background: '#663399', borderColor: '#ff00ff', boxShadow: '0 0 15px rgba(255, 0, 255, 0.5)' },
          back: { background: '#9933cc', borderColor: '#ff00ff', boxShadow: '0 0 15px rgba(255, 0, 255, 0.5)' },
          right: { background: '#cc33ff', borderColor: '#ff00ff', boxShadow: '0 0 15px rgba(255, 0, 255, 0.5)' },
          left: { background: '#9966cc', borderColor: '#ff00ff', boxShadow: '0 0 15px rgba(255, 0, 255, 0.5)' },
          top: { background: '#cc66ff', borderColor: '#ff00ff', boxShadow: '0 0 15px rgba(255, 0, 255, 0.5)' },
          bottom: { background: '#993399', borderColor: '#ff00ff', boxShadow: '0 0 15px rgba(255, 0, 255, 0.5)' }
        }
      },
      {
        id: 3,
        name: 'Oro Real',
        style: {
          front: { background: '#ffd700', borderColor: '#ffd700', boxShadow: '0 0 15px rgba(255, 215, 0, 0.5)' },
          back: { background: '#daa520', borderColor: '#ffd700', boxShadow: '0 0 15px rgba(255, 215, 0, 0.5)' },
          right: { background: '#ffcc00', borderColor: '#ffd700', boxShadow: '0 0 15px rgba(255, 215, 0, 0.5)' },
          left: { background: '#ffb700', borderColor: '#ffd700', boxShadow: '0 0 15px rgba(255, 215, 0, 0.5)' },
          top: { background: '#ffc800', borderColor: '#ffd700', boxShadow: '0 0 15px rgba(255, 215, 0, 0.5)' },
          bottom: { background: '#b8860b', borderColor: '#ffd700', boxShadow: '0 0 15px rgba(255, 215, 0, 0.5)' }
        }
      },
      {
        id: 4,
        name: 'Cristal',
        style: {
          background: 'rgba(255, 255, 255, 0.1)',
          borderColor: 'rgba(255, 255, 255, 0.5)',
          boxShadow: '0 0 15px rgba(255, 255, 255, 0.3)',
          backdropFilter: 'blur(5px)'
        }
      },
      {
        id: 5,
        name: 'Lava',
        style: {
          background: 'linear-gradient(45deg, #ff4500, #ff8c00)',
          borderColor: '#ff4500',
          boxShadow: '0 0 15px rgba(255, 69, 0, 0.5)',
          animation: 'lavaFlow 2s infinite alternate'
        }
      },
      {
        id: 6,
        name: 'Matrix',
        locked: true,
        style: {
          background: '#000',
          borderColor: '#00ff00',
          boxShadow: '0 0 15px rgba(0, 255, 0, 0.5)',
          backgroundImage: 'linear-gradient(0deg, rgba(0, 255, 0, 0.2) 50%, transparent 50%)',
          backgroundSize: '10px 10px',
          animation: 'matrixFlow 1s linear infinite'
        }
      },
      {
        id: 7,
        name: 'Hielo',
        style: {
          background: 'linear-gradient(135deg, #ffffff, #a5f2f3)',
          borderColor: '#a5f2f3',
          boxShadow: '0 0 15px rgba(165, 242, 243, 0.5)',
          opacity: 0.8
        }
      },
      {
        id: 8,
        name: 'Arcoíris',
        locked: true,
        style: {
          background: 'linear-gradient(45deg, red, orange, yellow, green, blue, indigo, violet)',
          borderColor: '#fff',
          boxShadow: '0 0 15px rgba(255, 255, 255, 0.5)',
          animation: 'rainbow 3s linear infinite'
        }
      }
    ],
    effects: [
      { id: 1, name: 'Estela', equipped: true },
      { id: 2, name: 'Explosión' },
      { id: 3, name: 'Brillos', locked: true }
    ],
    // ... otros items para las demás categorías
  };

  const handleSelectItem = (item) => {
    if (item.locked) return;
    setSelectedItem(item);
    // Aquí actualizarías el estilo del cubo central
  };

  return (
    <div className="customize-container">
      <div className="dots-background"></div>
      
      <div className="customize-header">
        <button className="back-button" onClick={() => navigate('/play')}>
          <i className="fas fa-arrow-left"></i>
        </button>
        <h1>Personalización</h1>
      </div>

      <div className="customize-content">
        <div className="main-categories">
          <button 
            className={`main-category ${mainCategory === 'cube' ? 'active' : ''}`}
            onClick={() => {
              setMainCategory('cube');
              setSubCategory('skins');
            }}
          >
            <i className="fas fa-cube"></i>
            <span>Cubo</span>
          </button>
          <button 
            className={`main-category ${mainCategory === 'emotes' ? 'active' : ''}`}
            onClick={() => {
              setMainCategory('emotes');
              setSubCategory('player');
            }}
          >
            <i className="fas fa-icons"></i>
            <span>Emotes e Iconos</span>
          </button>
        </div>

        <div className="preview-section">
          <div className="cube-preview">
            <div className="cube">
              <div className="cube-face front" style={selectedItem?.style.front}></div>
              <div className="cube-face back" style={selectedItem?.style.back}></div>
              <div className="cube-face right" style={selectedItem?.style.right}></div>
              <div className="cube-face left" style={selectedItem?.style.left}></div>
              <div className="cube-face top" style={selectedItem?.style.top}></div>
              <div className="cube-face bottom" style={selectedItem?.style.bottom}></div>
            </div>
          </div>
        </div>

        <div className="categories-section">
          {categories[mainCategory].map(category => (
            <button
              key={category.id}
              className={`category-button ${subCategory === category.id ? 'active' : ''}`}
              onClick={() => setSubCategory(category.id)}
            >
              <span className="category-icon">{category.icon}</span>
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        <div className="items-grid">
          {items[subCategory]?.map(item => (
            <div
              key={item.id}
              className={`customize-item ${item.equipped ? 'equipped' : ''} ${item.locked ? 'locked' : ''}`}
              onClick={() => handleSelectItem(item)}
            >
              {mainCategory === 'cube' && subCategory === 'skins' ? (
                <div className="cube-preview small">
                  <div className="cube">
                    <div className="cube-face front" style={item.style.front}></div>
                    <div className="cube-face back" style={item.style.back}></div>
                    <div className="cube-face right" style={item.style.right}></div>
                    <div className="cube-face left" style={item.style.left}></div>
                    <div className="cube-face top" style={item.style.top}></div>
                    <div className="cube-face bottom" style={item.style.bottom}></div>
                  </div>
                </div>
              ) : (
                <div className="item-image">
                  <img src={item.image} alt={item.name} />
                </div>
              )}
              {item.locked && <div className="lock-overlay">🔒</div>}
              {item.equipped && <div className="equipped-badge">✓</div>}
              <h3>{item.name}</h3>
              {item.locked ? (
                <button className="unlock-button">Desbloquear</button>
              ) : !item.equipped && (
                <button className="equip-button">Equipar</button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Customize; 
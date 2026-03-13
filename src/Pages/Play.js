import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './Play.css';

function Play() {
  const navigate = useNavigate();
  const [rotation, setRotation] = useState({ x: -25, y: 35 });
  const [isDragging, setIsDragging] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const lastMousePos = useRef({ x: 0, y: 0 });
  const resetTimerRef = useRef(null);
  const [clickEffects, setClickEffects] = useState([]);

  const resetToInitialPosition = () => {
    setRotation({ x: -25, y: 35 });
    setAutoRotate(true);
  };

  const scheduleReset = () => {
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = setTimeout(resetToInitialPosition, 3000);
  };

  useEffect(() => {
    let animationFrame;

    const autoRotation = () => {
      if (autoRotate) {
        setRotation(prev => ({
          x: prev.x,
          y: prev.y + 0.2
        }));
        animationFrame = requestAnimationFrame(autoRotation);
      }
    };

    if (autoRotate) {
      animationFrame = requestAnimationFrame(autoRotation);
    }

    return () => {
      cancelAnimationFrame(animationFrame);
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, [autoRotate]);

  const handleMouseDown = (e) => {
    if (e.button === 0) {
      setIsDragging(true);
      setAutoRotate(false);
      lastMousePos.current = {
        x: e.clientX,
        y: e.clientY
      };
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      const deltaX = e.clientX - lastMousePos.current.x;
      const deltaY = e.clientY - lastMousePos.current.y;

      setRotation(prev => ({
        x: prev.x - deltaY * 0.5,
        y: prev.y + deltaX * 0.5
      }));

      lastMousePos.current = {
        x: e.clientX,
        y: e.clientY
      };
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    scheduleReset();
  };

  const handleMouseLeave = () => {
    if (isDragging) {
      setIsDragging(false);
      scheduleReset();
    }
  };

  const handleCubeClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newEffect = {
      id: Date.now(),
      x,
      y
    };
    
    setClickEffects(prev => [...prev, newEffect]);

    setTimeout(() => {
      setClickEffects(prev => prev.filter(effect => effect.id !== newEffect.id));
    }, 1000);
  };

  return (
    <div className="play-container">
      {/* Opciones del lado izquierdo */}
      <div className="game-options left-options">
        <button 
          className="game-option"
          onClick={() => navigate('/crear-partida')}
        >
          <i className="fas fa-plus"></i>
          <span>Crear Partida</span>
        </button>

        <button 
          className="game-option"
          onClick={() => navigate('/unirse-partida')}
        >
          <i className="fas fa-users"></i>
          <span>Unirse a Partida</span>
        </button>
      </div>

      {/* Cubo 3D central */}
      <div className="cube-wrapper">
        <div 
          className="cube-container"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          onClick={handleCubeClick}
        >
          <div 
            className="cube" 
            style={{
              transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`
            }}
          >
            <div className="cube-face front"></div>
            <div className="cube-face back"></div>
            <div className="cube-face right"></div>
            <div className="cube-face left"></div>
            <div className="cube-face top"></div>
            <div className="cube-face bottom"></div>
          </div>
          {/* Efectos de click */}
          {clickEffects.map(effect => (
            <div
              key={effect.id}
              className="click-effect"
              style={{
                left: effect.x + 'px',
                top: effect.y + 'px'
              }}
            />
          ))}
        </div>
        <h2 className="cube-title">Arrastra para girar</h2>
      </div>

      {/* Opciones del lado derecho */}
      <div className="game-options right-options">
        <button 
          className="game-option"
          onClick={() => navigate('/exchange')}
        >
          <div className="game-icon">
            <img src="/icons/coins.png" alt="Intercambio" />
          </div>
          <span>Intercambio</span>
        </button>

        <button 
          className="game-option"
          onClick={() => navigate('/customize')}
        >
          <i className="fas fa-palette"></i>
          <span>Aspectos</span>
        </button>
      </div>

      <button 
        className="back-button"
        onClick={() => navigate('/home')}
      >
        Volver
      </button>
    </div>
  );
}

export default Play; 
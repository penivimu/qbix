import React from 'react';
import './DesafiosPopup.css';

function DesafiosPopup({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <button className="close-button" onClick={onClose}>×</button>
        <h1 className="main-title">Desafíos</h1>

        <div className="challenges-grid">
          <div className="challenge-card">
            <div className="challenge-header">
              <h2 className="section-title">Desafío Diario</h2>
              <span className="challenge-time">23:45:12</span>
            </div>
            <div className="challenge-info">
              <p className="challenge-description">
                Gana 3 partidas consecutivas
              </p>
              <div className="challenge-progress">
                <div className="progress-bar">
                  <div className="progress" style={{ width: '66%' }}></div>
                </div>
                <span className="progress-text">2/3</span>
              </div>
            </div>
            <div className="challenge-rewards">
              <div className="reward">
                <img src="/icons/coins.svg" alt="monedas" />
                <span>500</span>
              </div>
              <div className="reward">
                <img src="/icons/gems.svg" alt="gemas" />
                <span>5</span>
              </div>
            </div>
          </div>

          <div className="challenge-card">
            <div className="challenge-header">
              <h2 className="section-title">Desafío Semanal</h2>
              <span className="challenge-time">4d 12:30:00</span>
            </div>
            <div className="challenge-info">
              <p className="challenge-description">
                Acumula 10000 puntos en total
              </p>
              <div className="challenge-progress">
                <div className="progress-bar">
                  <div className="progress" style={{ width: '45%' }}></div>
                </div>
                <span className="progress-text">4500/10000</span>
              </div>
            </div>
            <div className="challenge-rewards">
              <div className="reward">
                <img src="/icons/coins.svg" alt="monedas" />
                <span>2000</span>
              </div>
              <div className="reward">
                <img src="/icons/gems.svg" alt="gemas" />
                <span>20</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DesafiosPopup; 
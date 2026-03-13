import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './GameForms.css';

function CreateGame() {
  const navigate = useNavigate();
  const [roomCode] = useState('');

  const handleCreateGame = () => {
    // Aquí iría la lógica para crear la sala
    navigate('/partida');
  };

  return (
    <div className="game-form-container">
      <button className="back-button" onClick={() => navigate('/play')}>
        Volver
      </button>

      <h1 className="game-title">Crear Sala</h1>
      
      <div className="form-card">
        <div className="room-code">
          <h2>Código de Sala</h2>
          <div className="code-display">{roomCode}</div>
        </div>

        <div className="form-options">
          <div className="option-group">
            <h3>Opciones de Partida</h3>
            <div className="option-item">
              <label>Tiempo por ronda</label>
              <select>
                <option>30 segundos</option>
                <option>1 minuto</option>
                <option>2 minutos</option>
              </select>
            </div>
          </div>
        </div>

        <button className="create-button" onClick={handleCreateGame}>
          Comenzar Partida
        </button>
      </div>
    </div>
  );
}

export default CreateGame;

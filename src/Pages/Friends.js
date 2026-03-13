import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Friends.css';

function Friends() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const [friends] = useState([
    { id: 1, name: "Usuario1", status: "online", level: 15 },
    { id: 2, name: "Usuario2", status: "offline", level: 8 },
    // Más amigos...
  ]);

  return (
    <div className="friends-container">
      <button className="back-button" onClick={() => navigate('/')}>
        Volver
      </button>

      <div className="friends-content">
        <h1 className="main-title">Amigos</h1>

        <div className="friends-search">
          <input
            type="text"
            placeholder="Buscar amigos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="add-friend-button">Añadir Amigo</button>
        </div>

        <div className="friends-list">
          {friends.map(friend => (
            <div key={friend.id} className="friend-card">
              <div className="friend-info">
                <span className={`status-dot ${friend.status}`}></span>
                <span className="friend-name">{friend.name}</span>
                <span className="friend-level">Nivel {friend.level}</span>
              </div>
              <div className="friend-actions">
                <button className="action-button invite">Invitar</button>
                <button className="action-button remove">Eliminar</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Friends; 
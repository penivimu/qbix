import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ClubSearch.css';

function ClubSearch() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [clubs] = useState([
    {
      id: 1,
      name: "Los Invencibles",
      members: 23,
      trophies: 1500,
      requirements: "1000+ trofeos",
      status: "Abierto"
    },
    {
      id: 2,
      name: "Elite Gaming",
      members: 28,
      trophies: 2300,
      requirements: "1500+ trofeos",
      status: "Por invitación"
    },
    // Más clubs de ejemplo...
  ]);

  return (
    <div className="club-search-container">
      <button className="back-button" onClick={() => navigate('/club')}>
        Volver
      </button>

      <div className="search-section">
        <h1 className="glow-text">Buscar Clubs</h1>
        <div className="search-box">
          <input
            type="text"
            placeholder="Buscar por nombre..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="search-button">
            <span className="button-icon">🔍</span>
          </button>
        </div>

        <div className="filters">
          <select className="filter-select">
            <option value="">Trofeos mínimos</option>
            <option value="500">500+</option>
            <option value="1000">1000+</option>
            <option value="1500">1500+</option>
          </select>
          <select className="filter-select">
            <option value="">Estado</option>
            <option value="open">Abierto</option>
            <option value="invite">Por invitación</option>
            <option value="closed">Cerrado</option>
          </select>
        </div>
      </div>

      <div className="clubs-grid">
        {clubs.map(club => (
          <div key={club.id} className="club-card">
            <div className="club-header">
              <h2>{club.name}</h2>
              <span className={`status-badge ${club.status.toLowerCase()}`}>
                {club.status}
              </span>
            </div>
            
            <div className="club-info">
              <div className="info-item">
                <span className="icon">👥</span>
                <span>{club.members}/30 miembros</span>
              </div>
              <div className="info-item">
                <span className="icon">🏆</span>
                <span>{club.trophies} trofeos</span>
              </div>
              <div className="info-item">
                <span className="icon">📋</span>
                <span>{club.requirements}</span>
              </div>
            </div>

            <button className="join-button">
              Solicitar Ingreso
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ClubSearch; 
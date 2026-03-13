import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ClubProfile.css';

function ClubProfile() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('settings');

  // Datos de ejemplo de miembros
  const [members] = useState([
    {
      id: 1,
      name: "Usuario1",
      role: "Líder",
      trophies: 2500,
      lastActive: "Hoy",
      status: "online"
    },
    {
      id: 2,
      name: "Usuario2",
      role: "Co-líder",
      trophies: 2100,
      lastActive: "Hace 2h",
      status: "offline"
    },
    // Más miembros...
  ]);

  return (
    <div className="club-profile-container">
      <button className="back-button" onClick={() => navigate('/club')}>
        Volver
      </button>

      <div className="profile-content">
        <h1 className="glow-text main-title">Gestión del Club</h1>
        
        <div className="profile-tabs">
          <button 
            className={`tab-button ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            Configuración
          </button>
          <button 
            className={`tab-button ${activeTab === 'members' ? 'active' : ''}`}
            onClick={() => setActiveTab('members')}
          >
            Miembros
          </button>
        </div>

        {activeTab === 'settings' ? (
          <div className="profile-section">
            <h2 className="section-title">Configuración del Club</h2>
            <div className="settings-form">
              <div className="form-group">
                <label>Nombre del Club</label>
                <input type="text" placeholder="Nombre del club" />
              </div>
              <div className="form-group">
                <label>Descripción</label>
                <textarea placeholder="Describe tu club..."></textarea>
              </div>
              <div className="form-group">
                <label>Requisitos de Ingreso</label>
                <select>
                  <option value="open">Abierto</option>
                  <option value="invite">Por Invitación</option>
                  <option value="closed">Cerrado</option>
                </select>
              </div>
              <button className="save-button">Guardar Cambios</button>
            </div>
          </div>
        ) : (
          <div className="profile-section">
            <h2>Miembros del Club</h2>
            <div className="members-list">
              <div className="members-header">
                <span>Miembro</span>
                <span>Rol</span>
                <span>Trofeos</span>
                <span>Última actividad</span>
                <span>Acciones</span>
              </div>
              
              {members.map(member => (
                <div key={member.id} className="member-row">
                  <div className="member-info">
                    <span className={`status-dot ${member.status}`}></span>
                    <span className="member-name">{member.name}</span>
                  </div>
                  <span className="member-role">{member.role}</span>
                  <span className="member-trophies">
                    <span className="trophy-icon">🏆</span>
                    {member.trophies}
                  </span>
                  <span className="member-activity">{member.lastActive}</span>
                  <div className="member-actions">
                    <button className="action-button promote">Ascender</button>
                    <button className="action-button kick">Expulsar</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ClubProfile; 
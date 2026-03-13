import React, { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import './Exchange.css';

function Exchange() {
  const navigate = useNavigate();
  const audioContext = useRef(null);
  const directRef = useRef(null);
  const marketRef = useRef(null);
  const [activeSection, setActiveSection] = useState('direct'); // 'direct' o 'market'

  const scrollToSection = (ref, section) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
    setActiveSection(section);
  };

  // Añadimos un efecto para detectar el scroll y actualizar el estado activo
  useEffect(() => {
    const handleScroll = () => {
      const directRect = directRef.current?.getBoundingClientRect();
      const marketRect = marketRef.current?.getBoundingClientRect();
      
      if (directRect && marketRect) {
        if (Math.abs(directRect.top) < Math.abs(marketRect.top)) {
          setActiveSection('direct');
        } else {
          setActiveSection('market');
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Datos simulados para el gráfico
  const [marketData] = useState(() => {
    const data = [];
    let value = 10;
    for (let i = 0; i < 24; i++) {
      value = value + (Math.random() - 0.5) * 2;
      data.push({
        hora: `${i}:00`,
        valor: value.toFixed(2)
      });
    }
    return data;
  });

  useEffect(() => {
    // Inicializamos el contexto de audio
    audioContext.current = new (window.AudioContext || window.webkitAudioContext)();
  }, []);

  const playSuccessSound = () => {
    if (!audioContext.current) return;

    // Crear un oscilador para el sonido
    const oscillator = audioContext.current.createOscillator();
    const gainNode = audioContext.current.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.current.destination);
    
    // Configurar el sonido
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(800, audioContext.current.currentTime); // Frecuencia más alta
    gainNode.gain.setValueAtTime(0.3, audioContext.current.currentTime);
    
    // Programar el sonido
    oscillator.start();
    oscillator.stop(audioContext.current.currentTime + 0.1); // Sonido corto de 100ms
    
    // Fade out
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.current.currentTime + 0.1);
  };

  const handleExchange = (event) => {
    try {
      playSuccessSound();
      
      // Efecto visual
      const button = event.currentTarget;
      button.classList.add('exchange-success');
      setTimeout(() => button.classList.remove('exchange-success'), 1000);
    } catch (error) {
      console.error('Error en handleExchange:', error);
    }
  };

  return (
    <div 
      className="exchange-container"
    >
      <button className="back-button" onClick={() => navigate('/')}>
        Volver
      </button>

      <div className="stats-container">
        <div className="stats-box">
          <div className="currency-icon">
            <img src="/images/coins/bronze-coin.jpg" alt="Bronce" />
            <div className="glow-effect"></div>
          </div>
          <span>1,234</span>
        </div>
        <div className="stats-box">
          <div className="currency-icon">
            <img src="/images/coins/silver-coin.jpg" alt="Plata" />
            <div className="glow-effect"></div>
          </div>
          <span>156</span>
        </div>
        <div className="stats-box">
          <div className="currency-icon">
            <img src="/images/coins/gold-coin.jpg" alt="Oro" />
            <div className="glow-effect"></div>
          </div>
          <span>25</span>
        </div>
      </div>

      <div className="side-menu">
        <button 
          className={`menu-item ${activeSection === 'direct' ? 'active' : ''}`}
          onClick={() => scrollToSection(directRef, 'direct')}
        >
          <span className="menu-icon">💱</span>
          <span className="menu-text">Cambio Fijo</span>
        </button>
        <button 
          className={`menu-item ${activeSection === 'market' ? 'active' : ''}`}
          onClick={() => scrollToSection(marketRef, 'market')}
        >
          <span className="menu-icon">📈</span>
          <span className="menu-text">Mercado</span>
        </button>
      </div>

      <div className="exchange-content">
        <section ref={directRef} className="exchange-section">
          <h2 className="section-title">Cambio Fijo</h2>
          <div className="exchange-rows">
            <button className="exchange-row" onClick={handleExchange}>
              <div className="from-currency">
                <span className="amount">10</span>
                <img src="/images/coins/bronze-coin.jpg" alt="Bronce" />
              </div>
              <div className="exchange-arrow">→</div>
              <div className="to-currency">
                <span className="amount">1</span>
                <img src="/images/coins/silver-coin.jpg" alt="Plata" />
              </div>
            </button>

            <button className="exchange-row" onClick={handleExchange}>
              <div className="from-currency">
                <span className="amount">10</span>
                <img src="/images/coins/silver-coin.jpg" alt="Plata" />
              </div>
              <div className="exchange-arrow">→</div>
              <div className="to-currency">
                <span className="amount">1</span>
                <img src="/images/coins/gold-coin.jpg" alt="Oro" />
              </div>
            </button>
          </div>
        </section>

        <section ref={marketRef} className="exchange-section">
          <h2 className="section-title">Mercado Variable</h2>
          <div className="market-grid">
            {/* Gráfica Bronce-Plata */}
            <div className="market-view">
              <div className="market-info">
                <div className="market-header">
                  <h3>Bronce → Plata</h3>
                  <span className="rate-value">9.5:1</span>
                </div>
                <div className="chart-container">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={marketData} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
                      <XAxis 
                        dataKey="hora" 
                        stroke="#ffffff50"
                        tick={{ fontSize: 10 }}
                        tickFormatter={(value) => value.split(':')[0]}
                      />
                      <YAxis 
                        stroke="#ffffff50"
                        tick={{ fontSize: 10 }}
                        width={20}
                      />
                      <Tooltip 
                        contentStyle={{
                          background: 'rgba(0,0,0,0.8)',
                          border: '1px solid #00f7ff',
                          borderRadius: '8px',
                          fontSize: '12px'
                        }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="valor" 
                        stroke="#CD7F32" 
                        dot={false}
                        strokeWidth={1}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="market-exchange">
                  <input type="number" placeholder="Cantidad de Bronce" min="0" />
                  <button onClick={handleExchange}>Cambiar</button>
                </div>
              </div>
            </div>

            {/* Gráfica Plata-Oro */}
            <div className="market-view">
              <div className="market-info">
                <div className="market-header">
                  <h3>Plata → Oro</h3>
                  <span className="rate-value">11.2:1</span>
                </div>
                <div className="chart-container">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={marketData} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
                      <XAxis 
                        dataKey="hora" 
                        stroke="#ffffff50"
                        tick={{ fontSize: 10 }}
                        tickFormatter={(value) => value.split(':')[0]}
                      />
                      <YAxis 
                        stroke="#ffffff50"
                        tick={{ fontSize: 10 }}
                        width={20}
                      />
                      <Tooltip 
                        contentStyle={{
                          background: 'rgba(0,0,0,0.8)',
                          border: '1px solid #00f7ff',
                          borderRadius: '8px',
                          fontSize: '12px'
                        }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="valor" 
                        stroke="#C0C0C0" 
                        dot={false}
                        strokeWidth={1}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="market-exchange">
                  <input type="number" placeholder="Cantidad de Plata" min="0" />
                  <button onClick={handleExchange}>Cambiar</button>
                </div>
              </div>
            </div>

            {/* Gráfica Oro-Bronce */}
            <div className="market-view">
              <div className="market-info">
                <div className="market-header">
                  <h3>Oro → Bronce</h3>
                  <span className="rate-value">100:1</span>
                </div>
                <div className="chart-container">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={marketData} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
                      <XAxis 
                        dataKey="hora" 
                        stroke="#ffffff50"
                        tick={{ fontSize: 10 }}
                        tickFormatter={(value) => value.split(':')[0]}
                      />
                      <YAxis 
                        stroke="#ffffff50"
                        tick={{ fontSize: 10 }}
                        width={20}
                      />
                      <Tooltip 
                        contentStyle={{
                          background: 'rgba(0,0,0,0.8)',
                          border: '1px solid #00f7ff',
                          borderRadius: '8px',
                          fontSize: '12px'
                        }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="valor" 
                        stroke="#FFD700" 
                        dot={false}
                        strokeWidth={1}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="market-exchange">
                  <input type="number" placeholder="Cantidad de Oro" min="0" />
                  <button onClick={handleExchange}>Cambiar</button>
                </div>
              </div>
            </div>

            {/* Gráfica Oro-Plata */}
            <div className="market-view">
              <div className="market-info">
                <div className="market-header">
                  <h3>Oro → Plata</h3>
                  <span className="rate-value">10:1</span>
                </div>
                <div className="chart-container">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={marketData} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
                      <XAxis 
                        dataKey="hora" 
                        stroke="#ffffff50"
                        tick={{ fontSize: 10 }}
                        tickFormatter={(value) => value.split(':')[0]}
                      />
                      <YAxis 
                        stroke="#ffffff50"
                        tick={{ fontSize: 10 }}
                        width={20}
                      />
                      <Tooltip 
                        contentStyle={{
                          background: 'rgba(0,0,0,0.8)',
                          border: '1px solid #00f7ff',
                          borderRadius: '8px',
                          fontSize: '12px'
                        }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="valor" 
                        stroke="#FFD700" 
                        dot={false}
                        strokeWidth={1}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="market-exchange">
                  <input type="number" placeholder="Cantidad de Oro" min="0" />
                  <button onClick={handleExchange}>Cambiar</button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Exchange; 
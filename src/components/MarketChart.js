import React, { useState, useEffect } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import './MarketChart.css';

function MarketChart({ coinType }) {
  const [timeframe, setTimeframe] = useState('24h');
  const [data, setData] = useState([]);

  // Simular datos históricos
  useEffect(() => {
    const generateData = () => {
      const baseValue = coinType === 'silver' ? 10 : 100;
      const hours = 24;
      const data = [];
      
      for (let i = 0; i < hours; i++) {
        const variance = (Math.random() - 0.5) * 0.4; // Fluctuación de ±20%
        const value = baseValue * (1 + variance);
        
        data.push({
          time: `${i}:00`,
          value: parseFloat(value.toFixed(2)),
          timestamp: new Date(Date.now() - (hours - i) * 3600000).getTime()
        });
      }
      
      return data;
    };

    setData(generateData());
  }, [coinType, timeframe]);

  const formatTooltipValue = (value) => {
    return `${value.toFixed(2)} ${coinType === 'silver' ? 'Bronce' : 'Plata'}`;
  };

  const formatYAxis = (value) => {
    return value.toFixed(1);
  };

  return (
    <div className="market-chart-container">
      <div className="chart-header">
        <h3 className="chart-title">
          Precio de {coinType === 'silver' ? 'Plata' : 'Oro'}
        </h3>
        <div className="timeframe-buttons">
          <button 
            className={timeframe === '1h' ? 'active' : ''} 
            onClick={() => setTimeframe('1h')}
          >
            1H
          </button>
          <button 
            className={timeframe === '24h' ? 'active' : ''} 
            onClick={() => setTimeframe('24h')}
          >
            24H
          </button>
          <button 
            className={timeframe === '7d' ? 'active' : ''} 
            onClick={() => setTimeframe('7d')}
          >
            7D
          </button>
        </div>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00f7ff" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#00f7ff" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="rgba(255,255,255,0.1)"
            />
            <XAxis 
              dataKey="time" 
              stroke="rgba(255,255,255,0.5)"
            />
            <YAxis 
              stroke="rgba(255,255,255,0.5)"
              tickFormatter={formatYAxis}
            />
            <Tooltip 
              contentStyle={{
                background: 'rgba(0,0,0,0.8)',
                border: '1px solid #00f7ff',
                borderRadius: '8px'
              }}
              formatter={formatTooltipValue}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#00f7ff"
              fillOpacity={1}
              fill="url(#colorValue)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default MarketChart; 
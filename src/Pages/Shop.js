import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Shop.css';

function Shop() {
  const navigate = useNavigate();
  const [selectedItem, setSelectedItem] = useState(null);

  const handleItemClick = (itemId) => {
    setSelectedItem(itemId);
  };

  // Añadimos más items de ejemplo
  const shopItems = [
    {
      id: 1,
      name: "Espada de Luz",
      price: 500,
      originalPrice: 1000,
      discount: "-50%",
      image: "/shop/item1.png"
    },
    {
      id: 2,
      name: "Escudo Mágico",
      price: 300,
      originalPrice: 600,
      discount: "-50%",
      image: "/shop/item1.png"
    },
    {
      id: 3,
      name: "Poción de Poder",
      price: 200,
      originalPrice: 400,
      discount: "-50%",
      image: "/shop/item1.png"
    },
    {
      id: 4,
      name: "Amuleto Místico",
      price: 150,
      originalPrice: 300,
      discount: "-50%",
      image: "/shop/item1.png"
    }
  ];

  return (
    <div className="shop-container">
      <button className="back-button" onClick={() => navigate('/')}>
        Volver
      </button>

      <div className="shop-content">
        <h1 className="main-title">Tienda</h1>

        <div className="shop-categories">
          <button className="category-button active">Ofertas</button>
          <button className="category-button">Personajes</button>
          <button className="category-button">Objetos</button>
          <button className="category-button">Monedas</button>
        </div>

        <div className="items-grid">
          {shopItems.map((item) => (
            <div 
              key={item.id}
              className={`shop-item ${selectedItem === item.id ? 'selected' : ''}`}
              onClick={() => handleItemClick(item.id)}
              onMouseEnter={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                e.currentTarget.style.setProperty('--hover-x', `${x}px`);
                e.currentTarget.style.setProperty('--hover-y', `${y}px`);
              }}
            >
              <div className="item-image">
                <img src={item.image} alt={item.name} />
                <span className="item-discount">{item.discount}</span>
              </div>
              <h3>{item.name}</h3>
              <div className="item-price">
                <span className="original-price">{item.originalPrice}</span>
                <span className="current-price">{item.price}</span>
                <div className="currency-icon">
                  <img src="/coins/bronze-coin.jpg" alt="Moneda de bronce" />
                </div>
              </div>
              <button 
                className="buy-button"
                onClick={(e) => {
                  e.stopPropagation(); // Evita que se active el onClick del padre
                  // Lógica de compra aquí
                }}
              >
                <span className="button-text">Comprar</span>
                <div className="button-glow"></div>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Shop; 
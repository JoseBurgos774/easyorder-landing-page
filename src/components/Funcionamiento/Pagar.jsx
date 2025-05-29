// src/components/CheckoutSummary.jsx
import React, { useState } from 'react';
import PagoRealizado from './PagoRealizado'; // tu componente de éxito

export default function Pagar({ onBackToMenu }) {
  // estado para saber si ya se pulsó "Pagar Ahora"
  const [paid, setPaid] = useState(false);

  // si ya pagamos, mostramos la pantalla de éxito
  if (paid) {
    return <PagoRealizado onBackToMenu={onBackToMenu} />;
  }

  // datos completamente estáticos
  const products = [
    { id: 1, name: 'Arrachera asada', img: '/Menu/menuitem1.jpg', price: 135.0 },
    { id: 2, name: 'Flautas de pollo', img: '/Menu/menuitem2.jpg', price:  45.0 },
    { id: 3, name: 'Agua de jamaica',  img: '/Menu/menuitem3.jpg', price:  45.0 },
    { id: 4, name: 'Pastel de elote',  img: '/Menu/menuitem4.jpg', price: 105.0 }
  ];

  const paymentMethod = 'Efectivo';
  const tip           = 50.0;
  const subtotal      = products.reduce((sum, p) => sum + p.price, 0);
  const total         = subtotal + tip;

  return (
    <div className="container py-4" style={{ maxWidth: 400 }}>
      {/* Título */}
      <h4 className="fw-bold mb-3">Productos</h4>

      {/* Lista de productos */}
      <ul className="list-group list-group-flush mb-3">
        {products.map(p => (
          <li
            key={p.id}
            className="list-group-item d-flex align-items-center px-0"
            style={{ border: 'none', borderBottom: '1px solid #dee2e6' }}
          >
            <img
              src={p.img}
              alt={p.name}
              className="rounded-circle me-3"
              style={{ width: 48, height: 48, objectFit: 'cover' }}
            />
            <div className="flex-grow-1">
              <span>{p.name}</span>
            </div>
            <div>${p.price.toFixed(2)}</div>
          </li>
        ))}

        {/* Método de pago */}
        <li
          className="list-group-item d-flex justify-content-between align-items-center px-0"
          style={{ border: 'none', borderBottom: '1px solid #dee2e6' }}
        >
          <span>Método de pago</span>
          <span className="text-muted">{paymentMethod}</span>
        </li>

        {/* Propina */}
        <li
          className="list-group-item d-flex justify-content-between align-items-center px-0"
          style={{ border: 'none' }}
        >
          <span>Propina</span>
          <span>${tip.toFixed(2)}</span>
        </li>
      </ul>

      {/* Total */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <span className="h5 fw-bold mb-0">Total:</span>
        <span className="h5 fw-bold mb-0">${total.toFixed(2)}</span>
      </div>

      {/* Botón Pagar */}
      <button
        className="btn btn-success w-100 py-2"
        onClick={() => setPaid(true)}
      >
        Pagar Ahora
      </button>
    </div>
  );
}

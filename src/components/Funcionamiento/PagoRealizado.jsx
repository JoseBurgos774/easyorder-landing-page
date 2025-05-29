// src/components/OrderSuccessThumb.jsx
import React from 'react';

export default function PagoRealizado({ onBackToMenu }) {
  return (
    <div
      className="d-flex flex-column"
      style={{
        flex: 1,            // ocupa todo el espacio restante debajo de la topbar
        height: '100%',     // necesario para que flex funcione correctamente
        overflow: 'hidden',
        backgroundColor: '#fff'
      }}
    >
      {/* Contenido centrado */}
      <div
        className="flex-fill d-flex flex-column justify-content-center align-items-center text-center px-3"
      >
        <h2
          className="mb-2"
          style={{ fontSize: '1.5rem', fontWeight: 700 }}
        >
          Un mesero va a tu mesa
        </h2>
        <p
          className="mb-4 text-muted"
          style={{ fontSize: '1rem' }}
        >
          Muchas gracias por su visita
        </p>
        <i
          className="bi bi-hand-thumbs-up"
          style={{ fontSize: '6rem', color: '#000' }}
          aria-hidden="true"
        />
      </div>

      {/* Footer fijo con el botón */}
      <div
        className="p-3 border-top"
        style={{ flex: '0 0 auto', backgroundColor: '#fff' }}
      >
        <button
          className="btn btn-success w-100"
          style={{ fontSize: '1rem', padding: '0.75rem' }}
          onClick={onBackToMenu}
        >
          Volver al inicio
        </button>
      </div>
    </div>
  );
}

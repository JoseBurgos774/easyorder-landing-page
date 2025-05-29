// src/components/OrdenarPedido.jsx
import React, { useState } from 'react';
import Pagar from './Pagar'; // importa tu componente de pago

export default function OrdenarPedido( ){
  // ① estado local para alternar entre “preparando” y “checkout”
  const [showCheckout, setShowCheckout] = useState(false);

  // ② Si showCheckout===true, renderizamos el componente Pagar
  if (showCheckout) {
    return <Pagar />;
  }

  // ③ En otro caso, seguimos mostrando la pantalla de “orden preparando”
  return (
    <div
      className="d-flex flex-column"
      style={{
        flex: 1,           
        overflow: 'hidden',
        backgroundColor: '#fff'
      }}
    >
      {/* Cuerpo: mensaje + imagen */}
      <div
        className="d-flex flex-column align-items-center justify-content-center text-center px-3"
        style={{ flex: 1, overflowY: 'auto' }}
      >
        <h2
          className="mb-4"
          style={{ fontSize: '1.5rem', lineHeight: 1.2, fontWeight: 700 }}
        >
          ¡Tu <span className="text-danger">orden</span> se está preparando!
        </h2>
        <img
          src="/image.png"  /* Ajusta ruta según tu carpeta public */
          alt="Orden en preparación"
          className="img-fluid"
          style={{ maxWidth: '80%', height: 'auto' }}
        />
      </div>

      {/* Footer fijo: botón */}
      <div
        className="p-3 border-top"
        style={{ flex: '0 0 auto', backgroundColor: '#fff' }}
      >
        <button
          className="btn btn-success w-100"
          style={{ fontSize: '1rem', padding: '0.75rem' }}
          onClick={() => setShowCheckout(true)}  // ④ al pulsar, pasamos a “checkout”
        >
          Pagar mi orden
        </button>
      </div>
    </div>
  );
}

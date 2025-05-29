// src/components/SuccessRecommendations.jsx
import React, { useState } from 'react';
import MiOrden from './Carrito'; // importa tu componente de carrito aquí

export default function SuccessRecommendations() {
  const [showOrder, setShowOrder] = useState(false);

  const recs = [
    {
      id: 1,
      nombre: 'Item de Postres',
      descripcion: 'Item por defecto para la categoría Postres',
      image: '/Menu/menuitem1.jpg',
    },
    {
      id: 2,
      nombre: 'Item de Entradas',
      descripcion: 'Item por defecto para la categoría Entradas',
      image: '/Menu/menuitem2.jpg',
    },
    // …más si quieres
  ];

  if (showOrder) {
    // al pedir ver carrito, mostramos el resumen de orden
    return (
      <div className="overflow-auto" style={{ flex: 1, padding: 16 }}>
        <MiOrden />
      </div>
    );
  }

  // vista de recomendaciones
  return (
    <div
      className="d-flex flex-column"
      style={{
        flex: 1,
        background: '#fff',
        overflow: 'hidden',
      }}
    >
      {/* Contenido scrollable */}
      <div className="overflow-auto" style={{ padding: 16, flex: 1 }}>
        {/* Mensaje */}
        <div className="text-center mb-4">
          <h2 style={{ fontSize: '1.5rem', lineHeight: 1.2 }}>
            <span className="text-success">Producto</span>{' '}
            <span className="text-danger">añadido</span>{' '}
            <span className="text-success">con éxito!</span>
          </h2>
        </div>

        {/* Subtítulo */}
        <div className="text-center mb-3">
          <h4 className="h6 text-muted">Recomendaciones para ti</h4>
        </div>

        {/* Fila horizontal */}
        <div
          className="d-flex flex-row"
          style={{
            gap: 8,
            justifyContent: 'center',
            alignItems: 'flex-start',
          }}
        >
          {recs.map(item => (
            <div
              className="card flex-shrink-0"
              key={item.id}
              style={{ width: 150, borderRadius: 8 }}
            >
              <img
                src={item.image}
                className="card-img-top"
                alt={item.nombre}
                style={{
                  objectFit: 'cover',
                  height: 110,
                  borderTopLeftRadius: 8,
                  borderTopRightRadius: 8,
                }}
              />
              <div className="card-body d-flex flex-column p-2">
                <h5 className="card-title mb-1" style={{ fontSize: '0.9rem' }}>
                  {item.nombre}
                </h5>
                <p
                  className="card-text text-muted mb-2"
                  style={{ fontSize: '0.75rem', flexGrow: 1 }}
                >
                  {item.descripcion}
                </p>
                <button className="btn btn-outline-success btn-sm">
                  AGREGAR
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer fijo */}
      <div className="px-3 pb-3 pt-2 border-top" style={{ background: '#fff' }}>
        <button
          className="btn btn-outline-primary w-100"
          style={{ fontSize: '1rem', padding: '0.75rem' }}
          onClick={() => setShowOrder(true)} // mostrar carrito
        >
          REVISAR ORDEN
        </button>
      </div>
    </div>
  );
}

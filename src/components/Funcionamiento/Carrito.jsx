// src/components/OrderSummary.jsx
import React, { useState } from "react";
import OrdenarPedido from "./OrdenPreparacion";

// datos de ejemplo
const initialItems = [
  {
    id: 1,
    name: "Deditos de queso menonita",
    qty: 1,
    price: 144,
    img: "/Menu/menuitem1.jpg",
    note: "",
  },
  {
    id: 2,
    name: "Rebanada 3 leches",
    qty: 1,
    price: 76,
    img: "/Menu/menuitem1.jpg",
    note: "No le agreguen cereza",
  },
];

export default function MiOrden() {
  const [items] = useState(initialItems);
  const [orderSent, setOrderSent] = useState(false);

  const total = items.reduce((s, it) => s + it.qty * it.price, 0);

  if (orderSent) {
    return <OrdenarPedido />;
  }

  return (
    <div
      className="container py-2"
      style={{ maxWidth: 360, fontSize: "0.85rem" }}
    >
      {/* cabecera */}
      <div className="d-flex align-items-center mb-2">
        <button className="btn btn-link p-0 me-2" style={{ fontSize: "1rem" }}>
          <i className="bi bi-arrow-left" />
        </button>
        <h6 className="mb-0 fw-bold text-danger" style={{ fontSize: "1rem" }}>
          Mi Orden
        </h6>
      </div>

      {/* listado */}
      {items.map((it) => (
        <div
          key={it.id}
          className="card mb-2 shadow-sm"
          style={{ fontSize: "0.8rem" }}
        >
          <div className="row g-0 align-items-center">
            <div className="col-3">
              <img
                src={it.img}
                alt={it.name}
                className="img-fluid rounded-start"
                style={{ height: "100%", objectFit: "cover" }}
              />
            </div>
            <div className="col-9">
              <div className="card-body py-1">
                <h6 className="card-title mb-1" style={{ fontSize: "0.9rem" }}>
                  {it.name}
                </h6>
                <div className="text-muted" style={{ fontSize: "0.75rem" }}>
                  Cantidad: {it.qty}
                  <br />
                  Precio: ${it.price}
                </div>
                {it.note && (
                  <div className="text-muted" style={{ fontSize: "0.75rem" }}>
                    <strong>Instrucciones:</strong> {it.note}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* acciones */}
      <button
        className="btn btn-success w-100 mb-1 fw-bold"
        style={{ fontSize: "0.9rem", padding: "0.5rem" }}
        onClick={() => setOrderSent(true)}
      >
        ENVIAR A COCINA
      </button>

      {/* total opcional */}
      <div className="mt-2 fw-semibold text-end" style={{ fontSize: "0.9rem" }}>
        Total: ${total}
      </div>
    </div>
  );
}

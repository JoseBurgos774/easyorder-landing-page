import React, { useState } from 'react';

/* ─── Iconos MUI (Material UI) ─────────────────────────────────────────────── */
import MenuBookIcon     from '@mui/icons-material/MenuBook';
import RestaurantIcon   from '@mui/icons-material/Restaurant';
import DinnerDiningIcon from '@mui/icons-material/DinnerDining';
import LocalBarIcon     from '@mui/icons-material/LocalBar';
import IcecreamIcon     from '@mui/icons-material/Icecream';

/* ─── Componente ───────────────────────────────────────────────────────────── */
export default function MenuComponent({ onAddSuccess }) {
  /* ---------- estado ---------- */
  const [showModal,      setShowModal]      = useState(false);
  const [selectedItem,   setSelectedItem]   = useState(null);
  const [activeCategory, setActiveCategory] = useState('inicio');

  /* ---------- datos de ejemplo ---------- */
  const items = [
    { id: 1, nombre: 'Arrachera',       descripcion: 'Orden con papas, salsa y verduras', precio: 299, image: '/Menu/menuitem1.jpg', categoria: 'platillos' },
    { id: 2, nombre: 'Flautas',         descripcion: 'Flautas con guacamole y crema',    precio: 109, image: '/Menu/menuitem2.jpg', categoria: 'entradas'  },
    { id: 3, nombre: 'Agua de Jamaica', descripcion: 'Refrescante agua de jamaica',      precio:  59, image: '/Menu/menuitem3.jpg', categoria: 'bebidas'   },
    { id: 4, nombre: 'Pan de elote',    descripcion: 'Pan de elote con crema y choco',   precio:  79, image: '/Menu/menuitem4.jpg', categoria: 'postres'   }
  ];

  /* iconos MUI para la top-bar */
  const categories = [
    { key: 'inicio',    label: 'Inicio',     Icon: MenuBookIcon     },
    { key: 'entradas',  label: 'Entradas',   Icon: RestaurantIcon   },
    { key: 'platillos', label: 'Platillos',  Icon: DinnerDiningIcon },
    { key: 'bebidas',   label: 'Bebidas',    Icon: LocalBarIcon     },
    { key: 'postres',   label: 'Postres',    Icon: IcecreamIcon     }
  ];

  /* ---------- helpers ---------- */
  const openModal  = (item) => { setSelectedItem(item); setShowModal(true);  };
  const closeModal = ()     => { setShowModal(false);   setSelectedItem(null); };

  const filteredItems = items.filter(i => activeCategory === 'inicio' || i.categoria === activeCategory);

  /* ---------- render ---------- */
  return (
    <div
      style={{
        width: '100%',
        maxWidth: 400,
        height: '100%',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#fff',
        border: '1px solid #ddd',
        borderRadius: 8
      }}
    >
      {/* ───── Categorías (Top-bar) ───── */}
      <div className="d-flex border-bottom bg-white">
        {categories.map(cat => {
          const { Icon } = cat;
          const active   = activeCategory === cat.key;
          return (
            <div
              key={cat.key}
              className="flex-fill text-center py-2"
              onClick={() => setActiveCategory(cat.key)}
              style={{ cursor: 'pointer' }}
            >
              {/* Icono MUI */}
              <Icon sx={{ fontSize: 24, color: active ? '#FF4500' : '#666' }} />
              {/* Texto */}
              <div style={{ fontSize: '.75rem', color: active ? '#FF4500' : '#666' }}>
                {cat.label}
              </div>
              {active && (
                <div
                  className="mx-auto mt-1"
                  style={{ width: 20, height: 2, backgroundColor: '#FF4500' }}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* ───── Grid de ítems ───── */}
      <div className="overflow-auto p-2" style={{ flex: 1 }}>
        <div className="row g-2">
          {filteredItems.map(item => (
            <div className="col-6" key={item.id}>
              <div className="card h-100 border-0" onClick={() => openModal(item)}>
                <img
                  src={item.image}
                  alt={item.nombre}
                  style={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover', borderRadius: 8 }}
                />
                <div className="text-center mt-1">
                  <small className="text-primary">{item.nombre}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ───── Navbar inferior (sigue con Bootstrap Icons) ───── */}
      <div
        style={{
          position: 'absolute', bottom: 0, left: 0, width: '100%',
          borderTop: '1px solid #ddd', backgroundColor: '#fff', padding: '6px 0'
        }}
      >
        <div className="d-flex justify-content-around px-2">
          {['house-fill','cart-fill','chat-dots-fill','credit-card-fill'].map((icon,i) => (
            <button
              key={i}
              className="btn btn-link text-secondary p-0 d-flex flex-column align-items-center"
            >
              <i className={`bi bi-${icon}`} style={{ fontSize: '1.3rem' }} />
              <small>{['Menú','Enviar pedido','Ayuda','Pagar'][i]}</small>
            </button>
          ))}
        </div>
      </div>

      {/* ───── Modal de detalle ───── */}
      {showModal && selectedItem && (
        <div
          className="position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
          onClick={closeModal}
        >
          <div
            className="bg-white p-3 rounded"
            onClick={e => e.stopPropagation()}
            style={{ width: '90%', maxWidth: 300, position: 'relative' }}
          >
            <button className="btn btn-link p-1" onClick={closeModal}
                    style={{ position: 'absolute', top: 8, left: 8 }}>
              <i className="bi bi-arrow-left" />
            </button>

            <div style={{
              width:'100%', paddingBottom:'100%', position:'relative',
              borderRadius:12, overflow:'hidden', marginBottom:12
            }}>
              <img src={selectedItem.image} alt={selectedItem.nombre}
                   style={{ position:'absolute', top:0, left:0,
                            width:'100%', height:'100%', objectFit:'cover' }}/>
            </div>

            <h5 className="fw-bold mb-1">{selectedItem.nombre}</h5>
            <p className="text-muted mb-2">{selectedItem.descripcion}</p>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <strong>${selectedItem.precio.toFixed(2)}</strong>
            </div>
            <button
              className="btn btn-success w-100"
              onClick={() => { closeModal(); onAddSuccess(); }}
            >
              Agregar a mi orden
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

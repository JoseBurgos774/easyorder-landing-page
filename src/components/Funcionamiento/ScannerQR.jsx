import React, { useState } from 'react';
import MenuComponent from './Menu';
import SuccessRecommendations from './Recomendaciones';

export default function CombinedScanner({
  qrImage = '/qrcode.png',
  restaurantName = 'Restaurante',    // ← pon aquí tu nombre de restaurante
  width = '100%',
  height = '100%'
}) {
  const [scanned, setScanned]         = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleAddSuccess   = () => setShowSuccess(true);
  const handleBackToMenu   = () => setShowSuccess(false);
  const handleReviewOrder  = () => {
    console.log('Revisar orden');
  };

  return (
    <div
      className="card border mx-auto"
      style={{
        width,
        height,
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 16,
        overflow: 'hidden',
      }}
    >
      {/* Topbar: EasyOrder sólo en QR, si no el nombre del restaurante */}
      <div
        className="card-header text-center text-white"
        style={{ backgroundColor: '#FF4500' }}
      >
        <h4 className="mb-0">
          { !scanned 
              ? 'EasyOrder' 
              : restaurantName
          }
        </h4>
      </div>

      {/* Cuerpo */}
      <div style={{ flex: 1, position: 'relative' }}>
        {!scanned ? (
          // 1) Escáner QR
          <div className="d-flex flex-column h-100 justify-content-center align-items-center p-3">
            <p className="h6 mb-4">Escanea el QR de tu mesa</p>
            <img
              src={qrImage}
              alt="QR"
              className="img-fluid mb-4"
              style={{ maxWidth: '80%' }}
            />
            <button
              className="btn text-white"
              style={{ backgroundColor: '#FF4500', border: 'none' }}
              onClick={() => setScanned(true)}
            >
              Presiona para escanear
            </button>
          </div>

        ) : showSuccess ? (
          // 3) Éxito + recomendaciones
          <SuccessRecommendations
            onBackToMenu={handleBackToMenu}
            onReviewOrder={handleReviewOrder}
          />

        ) : (
          // 2) Menú
          <div style={{ height: '100%', overflowY: 'auto' }}>
            <MenuComponent onAddSuccess={handleAddSuccess} />
          </div>
        )}
      </div>
    </div>
  );
}

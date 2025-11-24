/**
 * Script de Verificación de Tracking UTM
 *
 * Este script te permite verificar:
 * 1. Si los parámetros UTM están presentes en la URL
 * 2. Si están siendo capturados correctamente
 * 3. Si se están enviando a Facebook Pixel y Google Analytics
 *
 * CÓMO USAR:
 * 1. Abre el sitio con parámetros UTM:
 *    https://easyorder.mx/?utm_source=facebook&utm_medium=cpc&utm_campaign=test
 * 2. Abre la consola del navegador (F12)
 * 3. Copia y pega este script completo
 * 4. Presiona Enter
 */

(function() {
  console.log('🔍 INICIANDO VERIFICACIÓN DE TRACKING UTM...\n');

  // ============================================================
  // 1. VERIFICAR PARÁMETROS UTM EN LA URL
  // ============================================================
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('📍 PASO 1: Verificando parámetros UTM en la URL');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  const urlParams = new URLSearchParams(window.location.search);
  const utmParams = {
    utm_source: urlParams.get('utm_source'),
    utm_medium: urlParams.get('utm_medium'),
    utm_campaign: urlParams.get('utm_campaign'),
    utm_term: urlParams.get('utm_term'),
    utm_content: urlParams.get('utm_content'),
  };

  const hasUTM = Object.values(utmParams).some(val => val !== null);

  if (hasUTM) {
    console.log('✅ PARÁMETROS UTM ENCONTRADOS:');
    console.table(utmParams);
  } else {
    console.log('❌ NO SE ENCONTRARON PARÁMETROS UTM EN LA URL');
    console.log('');
    console.log('💡 Para probar, abre una URL como:');
    console.log('   https://easyorder.mx/?utm_source=facebook&utm_medium=cpc&utm_campaign=test');
    console.log('');
  }

  // ============================================================
  // 2. VERIFICAR ALMACENAMIENTO EN LOCALSTORAGE/SESSIONSTORAGE
  // ============================================================
  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('💾 PASO 2: Verificando almacenamiento de UTM');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  const firstUTM = localStorage.getItem('easyorder_first_utm');
  const currentUTM = sessionStorage.getItem('easyorder_current_utm');

  if (firstUTM) {
    console.log('✅ UTM DE PRIMERA VISITA (localStorage):');
    try {
      console.table(JSON.parse(firstUTM));
    } catch (e) {
      console.log(firstUTM);
    }
  } else {
    console.log('❌ NO HAY UTM DE PRIMERA VISITA GUARDADOS');
    console.log('   (localStorage: easyorder_first_utm)');
  }

  console.log('');

  if (currentUTM) {
    console.log('✅ UTM DE SESIÓN ACTUAL (sessionStorage):');
    try {
      console.table(JSON.parse(currentUTM));
    } catch (e) {
      console.log(currentUTM);
    }
  } else {
    console.log('❌ NO HAY UTM DE SESIÓN ACTUAL GUARDADOS');
    console.log('   (sessionStorage: easyorder_current_utm)');
  }

  // ============================================================
  // 3. VERIFICAR USER ID Y SESSION ID
  // ============================================================
  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('👤 PASO 3: Verificando User ID y Session ID');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  const userId = localStorage.getItem('easyorder_user_id');
  const sessionId = sessionStorage.getItem('easyorder_session_id');
  const userData = localStorage.getItem('easyorder_user_data');

  if (userId) {
    console.log('✅ User ID:', userId);
  } else {
    console.log('⚠️  No se encontró User ID persistente');
  }

  if (sessionId) {
    console.log('✅ Session ID:', sessionId);
  } else {
    console.log('⚠️  No se encontró Session ID');
  }

  if (userData) {
    console.log('✅ User Data (Advanced Matching):');
    try {
      const data = JSON.parse(userData);
      console.log('   Email:', data.email ? '✓ Guardado' : '✗ No disponible');
      console.log('   Phone:', data.phone ? '✓ Guardado' : '✗ No disponible');
      console.log('   First Name:', data.firstName ? '✓ Guardado' : '✗ No disponible');
      console.log('   Last Name:', data.lastName ? '✓ Guardado' : '✗ No disponible');
    } catch (e) {
      console.log(userData);
    }
  } else {
    console.log('ℹ️  No hay User Data guardado (se guardará al completar formulario)');
  }

  // ============================================================
  // 4. VERIFICAR FACEBOOK PIXEL
  // ============================================================
  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('📘 PASO 4: Verificando Facebook Pixel');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  if (window.fbq) {
    console.log('✅ Facebook Pixel está cargado');

    // Verificar cookies de Facebook
    const fbp = document.cookie.split('; ').find(row => row.startsWith('_fbp='));
    const fbc = document.cookie.split('; ').find(row => row.startsWith('_fbc='));

    if (fbp) {
      console.log('✅ Cookie _fbp:', fbp.split('=')[1].substring(0, 20) + '...');
    } else {
      console.log('⚠️  Cookie _fbp no encontrada');
    }

    if (fbc) {
      console.log('✅ Cookie _fbc:', fbc.split('=')[1].substring(0, 20) + '...');
    } else {
      console.log('ℹ️  Cookie _fbc no encontrada (se crea al hacer click en anuncio de FB)');
    }

    // Probar evento de prueba con UTM
    if (hasUTM) {
      console.log('\n🧪 ENVIANDO EVENTO DE PRUEBA con UTM...');
      try {
        window.fbq('trackCustom', 'UTM_Test', {
          ...utmParams,
          test_timestamp: new Date().toISOString(),
          user_id: userId,
          session_id: sessionId
        });
        console.log('✅ Evento de prueba enviado. Verifica en Facebook Events Manager:');
        console.log('   https://business.facebook.com/events_manager2/list/pixel/1070934041749098/test_events');
      } catch (e) {
        console.log('❌ Error al enviar evento:', e.message);
      }
    }
  } else {
    console.log('❌ Facebook Pixel NO está cargado');
    console.log('   Verifica que el componente FacebookPixel esté montado');
  }

  // ============================================================
  // 5. VERIFICAR GOOGLE ANALYTICS
  // ============================================================
  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('📊 PASO 5: Verificando Google Analytics');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  if (window.gtag) {
    console.log('✅ Google Analytics está cargado');

    if (hasUTM) {
      console.log('\n🧪 ENVIANDO EVENTO DE PRUEBA con UTM...');
      try {
        window.gtag('event', 'utm_test', {
          ...utmParams,
          test_timestamp: new Date().toISOString()
        });
        console.log('✅ Evento de prueba enviado. Verifica en GA4:');
        console.log('   https://analytics.google.com/ > Reports > Realtime');
      } catch (e) {
        console.log('❌ Error al enviar evento:', e.message);
      }
    }
  } else {
    console.log('❌ Google Analytics NO está cargado');
    console.log('   Verifica que el componente GoogleAnalytics esté montado');
  }

  // ============================================================
  // 6. VERIFICAR CONVERSIONS API
  // ============================================================
  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('🔌 PASO 6: Verificando Conversions API');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  if (hasUTM) {
    console.log('🧪 PROBANDO CONVERSIONS API con UTM...');

    fetch('/api/facebook-conversions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        eventName: 'UTM_Test',
        eventId: `test_${Date.now()}`,
        userData: {
          email: 'test@example.com',
          country: 'mx',
        },
        customData: utmParams,
        sourceUrl: window.location.href
      })
    })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        console.log('✅ Conversions API respondió correctamente');
        console.log('   Resultados:', data.results);
      } else {
        console.log('⚠️  Conversions API respondió con error:', data.error);
      }
    })
    .catch(err => {
      console.log('❌ Error al conectar con Conversions API:', err.message);
    });
  } else {
    console.log('ℹ️  Agrega parámetros UTM a la URL para probar Conversions API');
  }

  // ============================================================
  // 7. RESUMEN Y RECOMENDACIONES
  // ============================================================
  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('📋 RESUMEN Y RECOMENDACIONES');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  const issues = [];
  const recommendations = [];

  if (!hasUTM) {
    issues.push('❌ No hay parámetros UTM en la URL actual');
    recommendations.push('👉 Abre el sitio con parámetros UTM para testear tracking');
  }

  if (!firstUTM && !currentUTM) {
    issues.push('❌ NO se están capturando parámetros UTM en localStorage/sessionStorage');
    recommendations.push('👉 Implementar hook useUTMTracking (ver ANALISIS_SISTEMA_ANALITICA.md)');
  }

  if (!window.fbq) {
    issues.push('❌ Facebook Pixel no está cargado');
    recommendations.push('👉 Verificar que FacebookPixel component esté montado en layout.tsx');
  }

  if (!window.gtag) {
    issues.push('❌ Google Analytics no está cargado');
    recommendations.push('👉 Verificar que GoogleAnalytics component esté montado en layout.tsx');
  }

  if (issues.length === 0) {
    console.log('✅ ¡TODO FUNCIONA CORRECTAMENTE!');
    console.log('');
    console.log('Próximos pasos:');
    console.log('1. Verifica eventos en Facebook Events Manager');
    console.log('2. Verifica eventos en Google Analytics Realtime');
    console.log('3. Completa un formulario para probar tracking de conversión');
  } else {
    console.log('⚠️  PROBLEMAS DETECTADOS:');
    issues.forEach(issue => console.log('   ' + issue));
    console.log('');
    console.log('📝 RECOMENDACIONES:');
    recommendations.forEach(rec => console.log('   ' + rec));
  }

  // ============================================================
  // 8. INFORMACIÓN ADICIONAL
  // ============================================================
  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('ℹ️  INFORMACIÓN ADICIONAL');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  console.log('📍 URL Actual:', window.location.href);
  console.log('🔗 Referrer:', document.referrer || 'N/A');
  console.log('🌐 User Agent:', navigator.userAgent.substring(0, 80) + '...');
  console.log('📱 Viewport:', window.innerWidth + 'x' + window.innerHeight);
  console.log('⏰ Timestamp:', new Date().toISOString());

  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('✅ VERIFICACIÓN COMPLETADA');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  // ============================================================
  // 9. FUNCIONES DE AYUDA
  // ============================================================
  console.log('💡 FUNCIONES DE AYUDA DISPONIBLES:\n');

  // Función para simular evento de Lead con UTM
  window.testLeadWithUTM = function() {
    if (!window.fbq) {
      console.log('❌ Facebook Pixel no está cargado');
      return;
    }

    const testUTM = firstUTM || currentUTM;
    const utmData = testUTM ? JSON.parse(testUTM) : utmParams;

    console.log('📤 Enviando evento de prueba "Lead" con UTM...');
    window.fbq('track', 'Lead', {
      content_name: 'Test Lead',
      value: 100,
      currency: 'MXN',
      ...utmData
    });
    console.log('✅ Evento enviado. Verifica en Facebook Events Manager.');
  };

  // Función para limpiar todos los datos
  window.clearAllTracking = function() {
    localStorage.removeItem('easyorder_user_id');
    localStorage.removeItem('easyorder_user_data');
    localStorage.removeItem('easyorder_first_utm');
    sessionStorage.removeItem('easyorder_session_id');
    sessionStorage.removeItem('easyorder_session_expiry');
    sessionStorage.removeItem('easyorder_current_utm');
    console.log('✅ Todos los datos de tracking han sido limpiados');
    console.log('   Recarga la página para empezar desde cero');
  };

  // Función para ver todos los datos guardados
  window.showAllTracking = function() {
    console.log('📦 TODOS LOS DATOS DE TRACKING:\n');
    console.log('localStorage:');
    console.log('  - easyorder_user_id:', localStorage.getItem('easyorder_user_id'));
    console.log('  - easyorder_user_data:', localStorage.getItem('easyorder_user_data'));
    console.log('  - easyorder_first_utm:', localStorage.getItem('easyorder_first_utm'));
    console.log('\nsessionStorage:');
    console.log('  - easyorder_session_id:', sessionStorage.getItem('easyorder_session_id'));
    console.log('  - easyorder_session_expiry:', sessionStorage.getItem('easyorder_session_expiry'));
    console.log('  - easyorder_current_utm:', sessionStorage.getItem('easyorder_current_utm'));
  };

  console.log('  • testLeadWithUTM() - Envía evento de prueba "Lead" con UTM');
  console.log('  • clearAllTracking() - Limpia todos los datos de tracking');
  console.log('  • showAllTracking() - Muestra todos los datos guardados');

  console.log('\n🎉 Listo! Ahora sabes exactamente qué está funcionando y qué no.\n');

})();


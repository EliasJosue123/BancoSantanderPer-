import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { obtenerSesion, cerrarSesion } from '../services/authService';

export default function DashboardPage() {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState(null);
  const [tarjetaOculta, setTarjetaOculta] = useState('**** **** **** ****');
  const [cargando, setCargando] = useState(true);

  // Estados para los modales transaccionales
  const [modalActivo, setModalActivo] = useState(null);
  const [montoSimulado, setMontoSimulado] = useState('');
  const [destinoSimulado, setDestinoSimulado] = useState('');
  const [mensajeExito, setMensajeExito] = useState('');

  // Estados financieros estructurados (Santander Corporate Style)
  const [cuentas, setCuentas] = useState([
    { id: 1, tipo: 'Cuenta Corriente Operativa MN', numero: '011-0345-0100034921', saldo: 148250.00, moneda: 'S/' },
    { id: 2, tipo: 'Cuenta Corriente Comercial ME', numero: '011-0345-0200078142', saldo: 42910.00, moneda: '$' }
  ]);

  const [creditos, setCreditos] = useState([
    { id: 1, tipo: 'Financiamiento / Línea de Crédito', numero: '011-0982-00445566', cuotaPendiente: 1250.00, moneda: 'S/', vencimiento: '25/05/2026' }
  ]);

  useEffect(() => {
    // 1. Validamos la sesión real y estructurada usando tu servicio authService
    const sesionActiva = obtenerSesion();

    if (!sesionActiva) {
      // Si no hay sesión válida o fue alterada, rebota al login de forma segura
      cerrarSesion();
      navigate('/login');
      return;
    }

    // Guardamos el objeto usuario limpio extraído de Supabase
    setUsuario(sesionActiva.usuario);

    // 2. Cargamos el enmascaramiento dinámico de la tarjeta guardada en el Login
    const tarjetaGuardada = localStorage.getItem('num_tarjeta_sesion');
    if (tarjetaGuardada) {
      const digitosLimpios = tarjetaGuardada.replace(/\s/g, '');
      if (digitosLimpios.length === 16) {
        const ultimosCuatro = digitosLimpios.slice(-4);
        setTarjetaOculta(`**** **** **** ${ultimosCuatro}`);
      }
    } else {
      setTarjetaOculta('**** **** **** 4321');
    }
    
    setCargando(false);
  }, [navigate]);

  const handleCerrarSesion = () => {
    // Usamos el método nativo de tu servicio para limpiar LocalStorage y redirigir
    cerrarSesion();
    localStorage.removeItem('num_tarjeta_sesion'); // Limpieza de apoyo
    navigate('/login');
  };

  const ejecutarOperacionSimulada = (e) => {
    e.preventDefault();
    if (!montoSimulado || parseFloat(montoSimulado) <= 0) {
      alert('Por favor, ingrese un monto válido.');
      return;
    }

    const montoNum = parseFloat(montoSimulado);

    if (modalActivo === 'TR_PROPIA' || modalActivo === 'TR_TERCEROS') {
      if (cuentas[0].saldo < montoNum) {
        alert('Fondos insuficientes en la cuenta origen.');
        return;
      }
      setCuentas(cuentas.map(c => c.id === 1 ? { ...c, saldo: c.saldo - montoNum } : c));
      setMensajeExito(`Transferencia procesada con éxito por S/ ${montoNum.toFixed(2)}`);
    } else if (modalActivo === 'PAGO_CR') {
      if (creditos[0].cuotaPendiente < montoNum) {
        alert('El monto ingresado supera la cuota pendiente.');
        return;
      }
      setCuentas(cuentas.map(c => c.id === 1 ? { ...c, saldo: c.saldo - montoNum } : c));
      setCreditos(creditos.map(cr => cr.id === 1 ? { ...cr, cuotaPendiente: cr.cuotaPendiente - montoNum } : cr));
      setMensajeExito(`Pago de crédito realizado con éxito por S/ ${montoNum.toFixed(2)}`);
    } else if (modalActivo === 'SERVICIOS') {
      if (cuentas[0].saldo < montoNum) {
        alert('Fondos insuficientes en la cuenta origen.');
        return;
      }
      setCuentas(cuentas.map(c => c.id === 1 ? { ...c, saldo: c.saldo - montoNum } : c));
      setMensajeExito(`Pago de servicio autorizado con éxito por S/ ${montoNum.toFixed(2)}`);
    }

    setTimeout(() => {
      cerrarModal();
    }, 3000);
  };

  const cerrarModal = () => {
    setModalActivo(null);
    setMontoSimulado('');
    setDestinoSimulado('');
    setMensajeExito('');
  };

  if (cargando) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f6f6f6', fontFamily: 'Arial, sans-serif' }}>
        <div style={{ textAlign: 'center', color: '#222222' }}>
          <div style={{ color: '#ec0000', fontSize: '2.5rem', fontWeight: 'bold', letterSpacing: '-2px' }}>Santander</div>
          <p style={{ fontWeight: '600', marginTop: '1rem', color: '#666666', fontSize: '0.9rem' }}>Cargando panel seguro de Office Banking...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f6f6f6', fontFamily: 'Arial, sans-serif', display: 'flex', flexDirection: 'column' }}>
      
      {/* HEADER PRINCIPAL */}
      <header style={{ backgroundColor: '#FFFFFF', color: '#222222', padding: '1rem 4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e0e0e0', zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', cursor: 'pointer' }} onClick={() => navigate('/dashboard')}>
          <span style={{ fontSize: '1.6rem', fontWeight: 'bold', color: '#ec0000', letterSpacing: '-1.5px' }}>
            Santander
          </span>
          <span style={{ color: '#777777', fontSize: '0.9rem', borderLeft: '1px solid #ccc', paddingLeft: '20px', fontWeight: '500' }}>
            Office Banking Corporativo
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }}>
          <div style={{ textAlign: 'right', fontSize: '0.85rem' }}>
            <span style={{ display: 'block', color: '#777777', fontSize: '0.75rem' }}>Tarjeta Asociada</span>
            <strong style={{ color: '#222222', letterSpacing: '0.5px' }}>{tarjetaOculta}</strong>
          </div>
          <button 
            onClick={handleCerrarSesion}
            style={{
              background: 'transparent',
              color: '#ec0000',
              border: '1.5px solid #ec0000',
              borderRadius: '20px',
              padding: '0.5rem 1.4rem',
              fontSize: '0.85rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            Cerrar Sesión
          </button>
        </div>
      </header>

      {/* SUBBARRA ROJA CORPORATIVA */}
      <div style={{ backgroundColor: '#ec0000', color: '#ffffff', padding: '0.6rem 4rem', fontSize: '0.85rem', fontWeight: '600', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '30px' }}>
          <span style={{ cursor: 'pointer', borderBottom: '2px solid white', paddingBottom: '2px' }}>Posición Global</span>
          <span style={{ cursor: 'pointer', opacity: 0.8 }}>Transferencias</span>
          <span style={{ cursor: 'pointer', opacity: 0.8 }}>Pago de Haberes</span>
          <span style={{ cursor: 'pointer', opacity: 0.8 }}>Consultas</span>
        </div>
        <div>
          {/* SECCIÓN CORREGIDA PARA EVITAR UNDEFINED Y CAJA CUSCO */}
          OPERANDO COMO: <strong style={{ textDecoration: 'underline' }}>
            {usuario?.email ? usuario.email.toUpperCase() : 'BANCA_EMPRESAS@SANTANDER.COM.PE'}
          </strong>
        </div>
      </div>

      {/* CUERPO DEL PANEL PRINCIPAL */}
      <div style={{ flex: 1, padding: '3rem 4rem', display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2.5rem', maxWidth: '1400px', margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>
        
        {/* COLUMNA IZQUIERDA: PRODUCTOS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          
          {/* CUENTAS OPERATIVAS */}
          <div>
            <h3 style={{ color: '#222222', fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1.2rem', marginTop: 0 }}>
              Mis Cuentas Operativas
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {cuentas.map((cta) => (
                <div key={cta.id} style={{ backgroundColor: '#FFFFFF', borderRadius: '6px', padding: '1.6rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.03)', borderTop: cta.id === 1 ? '4px solid #ec0000' : '4px solid #222222' }}>
                  <div>
                    <span style={{ fontSize: '0.7rem', fontWeight: 'bold', color: '#2ecc71', background: '#E6F4EA', padding: '0.2rem 0.5rem', borderRadius: '4px', display: 'inline-block', marginBottom: '0.5rem' }}>
                      DISPONIBLE
                    </span>
                    <h4 style={{ margin: 0, color: '#222222', fontSize: '1.05rem', fontWeight: 'bold' }}>{cta.tipo}</h4>
                    <p style={{ margin: '0.2rem 0 0 0', color: '#777777', fontSize: '0.85rem' }}>Nro: {cta.numero}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '0.8rem', color: '#777777', display: 'block', marginBottom: '0.2rem' }}>Saldo Contable Inmediato</span>
                    <strong style={{ fontSize: '1.7rem', color: '#222222', fontWeight: 'bold' }}>
                      {cta.moneda} {cta.saldo.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </strong>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FINANCIAMIENTOS */}
          <div>
            <h3 style={{ color: '#222222', fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1.2rem' }}>
              Financiamientos Corporativos
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {creditos.map((cr) => (
                <div key={cr.id} style={{ backgroundColor: '#FFFFFF', borderRadius: '6px', padding: '1.6rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.03)', borderTop: '4px solid #777777' }}>
                  <div>
                    <span style={{ fontSize: '0.7rem', fontWeight: 'bold', color: '#e67e22', background: '#fdf2e9', padding: '0.2rem 0.5rem', borderRadius: '4px', display: 'inline-block', marginBottom: '0.5rem' }}>
                      LÍNEA VIGENTE
                    </span>
                    <h4 style={{ margin: 0, color: '#222222', fontSize: '1.05rem', fontWeight: 'bold' }}>{cr.tipo}</h4>
                    <p style={{ margin: '0.2rem 0 0 0', color: '#777777', fontSize: '0.85rem' }}>Nro Contrato: {cr.numero}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '0.8rem', color: '#777777', display: 'block', marginBottom: '0.2rem' }}>Monto Cuota Pendiente</span>
                    <strong style={{ fontSize: '1.7rem', color: '#ec0000', fontWeight: 'bold' }}>
                      {cr.moneda} {cr.cuotaPendiente.toFixed(2)}
                    </strong>
                    <span style={{ display: 'block', fontSize: '0.75rem', color: '#777777', marginTop: '0.3rem' }}>Vencimiento: {cr.vencimiento}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* COLUMNA DERECHA: OPERACIONES */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div style={{ backgroundColor: '#FFFFFF', borderRadius: '6px', padding: '1.8rem', border: '1px solid #e0e0e0', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' }}>
            <h4 style={{ margin: '0 0 1.2rem 0', color: '#222222', fontSize: '1rem', fontWeight: 'bold', borderBottom: '1px solid #f0f0F0', paddingBottom: '0.6rem' }}>
              Gestión de Operaciones
            </h4>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {[
                { label: 'Transferencias entre Cuentas', code: 'TR_PROPIA' },
                { label: 'Transferencias Interbancarias', code: 'TR_TERCEROS' },
                { label: 'Amortización de Créditos', code: 'PAGO_CR' },
                { label: 'Pago de Servicios e Impuestos', code: 'SERVICIOS' }
              ].map((op, index) => (
                <button
                  key={index}
                  onClick={() => setModalActivo(op.code)}
                  style={{
                    width: '100%',
                    padding: '0.9rem 1.2rem',
                    backgroundColor: '#ffffff',
                    border: '1.5px solid #dfe6e9',
                    borderRadius: '4px',
                    textAlign: 'left',
                    fontSize: '0.85rem',
                    fontWeight: 'bold',
                    color: '#444444',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    outline: 'none'
                  }}
                >
                  <span>{op.label}</span>
                  <span style={{ fontWeight: 'bold' }}>&gt;</span>
                </button>
              ))}
            </div>
          </div>

          <div style={{ backgroundColor: '#fff', borderLeft: '4px solid #ec0000', borderRadius: '4px', padding: '1.2rem', fontSize: '0.8rem', color: '#555555', lineHeight: '1.3rem', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
            <strong style={{ display: 'block', marginBottom: '0.3rem', color: '#222222' }}>⚠️ RECORDATORIO DE SEGURIDAD</strong>
            Banco Santander nunca solicitará sincronizaciones de Token Digital ni claves dinámicas de 6 dígitos mediante links por e-mail, SMS o llamadas operativas.
          </div>

        </div>

      </div>

      {/* MODALES TRANSACCIONALES INTERACTIVOS */}
      {modalActivo && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div style={{ backgroundColor: '#FFFFFF', padding: '2.5rem 2rem', borderRadius: '8px', width: '100%', maxWidth: '450px', boxSizing: 'border-box', boxShadow: '0 10px 35px rgba(0,0,0,0.15)', borderTop: '5px solid #ec0000' }}>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.8rem' }}>
              <h4 style={{ margin: 0, color: '#222222', fontSize: '1.2rem', fontWeight: 'bold' }}>
                {modalActivo === 'TR_PROPIA' && 'Transferencia de Cuentas'}
                {modalActivo === 'TR_TERCEROS' && 'Transferencia Interbancaria'}
                {modalActivo === 'PAGO_CR' && 'Amortización de Crédito'}
                {modalActivo === 'SERVICIOS' && 'Pago de Servicios / Impuestos'}
              </h4>
              <button onClick={cerrarModal} style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', fontWeight: 'bold', color: '#999999' }}>✕</button>
            </div>

            {mensajeExito ? (
              <div style={{ backgroundColor: '#E6F4EA', borderLeft: '4px solid #2ecc71', color: '#196f3d', padding: '1.2rem', borderRadius: '4px', fontSize: '0.9rem', fontWeight: 'bold', textAlign: 'center' }}>
                ✓ {mensajeExito}
                <span style={{ display: 'block', fontSize: '0.75rem', marginTop: '0.6rem', color: '#666666', fontWeight: 'normal' }}>Sincronizando movimientos comerciales con la cámara de compensación...</span>
              </div>
            ) : (
              <form onSubmit={ejecutarOperacionSimulada}>
                <div style={{ marginBottom: '1.2rem' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', color: '#444444', marginBottom: '0.4rem' }}>Cuenta Cargo Destajo</label>
                  <select style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1.5px solid #dfe6e9', fontSize: '0.85rem', backgroundColor: '#FAFAFA', outline: 'none' }}>
                    <option>Cuenta Corriente Operativa (S/ {cuentas[0].saldo.toLocaleString('en-US', {minimumFractionDigits: 2})})</option>
                  </select>
                </div>

                {modalActivo === 'TR_TERCEROS' && (
                  <div style={{ marginBottom: '1.2rem' }}>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', color: '#444444', marginBottom: '0.4rem' }}>Cuenta Destino (CCI o Número de Cuenta)</label>
                    <input type="text" required placeholder="Ej. 011-0345-XXXXXXXXXX" value={destinoSimulado} onChange={(e) => setDestinoSimulado(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1.5px solid #dfe6e9', boxSizing: 'border-box', fontSize: '0.85rem', outline: 'none' }} />
                  </div>
                )}

                {modalActivo === 'SERVICIOS' && (
                  <div style={{ marginBottom: '1.2rem' }}>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', color: '#444444', marginBottom: '0.4rem' }}>Recaudador / Empresa Homologada</label>
                    <select style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1.5px solid #dfe6e9', fontSize: '0.85rem', outline: 'none', backgroundColor: '#fff' }}>
                      <option>SUNAT - Pago de Tributos</option>
                      <option>Sedapal S.A.</option>
                      <option>Luz del Sur / Enel</option>
                      <option>Telefónica del Perú Corporativo</option>
                    </select>
                  </div>
                )}

                <div style={{ marginBottom: '1.8rem' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', color: '#444444', marginBottom: '0.4rem' }}>Monto a Liquidar (S/)</label>
                  <input type="number" step="0.01" required placeholder="0.00" value={montoSimulado} onChange={(e) => setMontoSimulado(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1.5px solid #dfe6e9', boxSizing: 'border-box', fontSize: '1.1rem', fontWeight: 'bold', outline: 'none' }} />
                </div>

                <button type="submit" style={{ width: '100%', padding: '0.9rem', backgroundColor: '#ec0000', color: '#FFFFFF', border: 'none', borderRadius: '25px', fontWeight: 'bold', fontSize: '0.95rem', cursor: 'pointer', boxShadow: '0 4px 12px rgba(236, 0, 0, 0.2)' }}>
                  Firmar y Validar Operación
                </button>
              </form>
            )}

          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer style={{ backgroundColor: '#ffffff', borderTop: '1px solid #e0e0e0', padding: '1.5rem 4rem', fontSize: '0.75rem', color: '#999999', textAlign: 'center', marginTop: 'auto' }}>
        © {new Date().getFullYear()} Banco Santander Perú S.A. Todos los derechos reservados. Regulado y Supervisado por la SBS.
      </footer>

    </div>
  );
}
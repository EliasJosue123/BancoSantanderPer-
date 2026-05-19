import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FFFFFF', fontFamily: 'Arial, sans-serif', position: 'relative' }}>
      
      {/* 1. CINTILLO DE UTILIDADES SUPERIOR (Estilo Corporativo Santander) */}
      <div style={{ 
        borderBottom: '1px solid #EAEAEA', 
        padding: '0.5rem 4rem', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        fontSize: '0.75rem', 
        color: '#555555', 
        fontWeight: 'bold',
        backgroundColor: '#FFFFFF'
      }}>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <span style={{ color: '#ec0000', borderBottom: '3px solid #ec0000', paddingBottom: '0.5rem', cursor: 'pointer' }}>EMPRESAS</span>
          <span style={{ cursor: 'pointer', color: '#777777' }}>PERSONAS</span>
          <span style={{ cursor: 'pointer', color: '#777777' }}>SOBRE NOSOTROS</span>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <span style={{ cursor: 'pointer' }}>📍 Buscar Oficinas</span>
          <span style={{ cursor: 'pointer' }}><strong style={{ textDecoration: 'underline' }}>Español</strong> / English</span>
          
          {/* Redes Sociales Santander */}
          <div style={{ display: 'flex', gap: '12px', fontSize: '0.75rem', fontWeight: 'bold' }}>
            <span style={{ color: '#ec0000', cursor: 'pointer' }}>YT</span>
            <span style={{ color: '#ec0000', cursor: 'pointer' }}>FB</span>
            <span style={{ color: '#ec0000', cursor: 'pointer' }}>IG</span>
            <span style={{ color: '#ec0000', cursor: 'pointer' }}>LN</span>
          </div>
        </div>
      </div>

      {/* 2. NAVBAR PRINCIPAL BLANCO */}
      <nav style={{ 
        padding: '1rem 4rem', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        backgroundColor: '#FFFFFF', 
        borderBottom: '1px solid #F0F0F0' 
      }}>
        {/* Logo Institucional Santander */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }} onClick={() => navigate('/')}>
          <span style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#ec0000', letterSpacing: '-1.5px', fontFamily: 'sans-serif' }}>
            Santander
          </span>
        </div>

        {/* Menús centrales de navegación */}
        <div style={{ display: 'flex', gap: '1.8rem', fontSize: '0.9rem', fontWeight: '600', color: '#333333' }}>
          <span style={{ cursor: 'pointer' }}>Inicio</span>
          <span style={{ cursor: 'pointer' }}>Factoring</span>
          <span style={{ cursor: 'pointer' }}>Financiamientos v</span>
          <span style={{ cursor: 'pointer' }}>Comercio Exterior v</span>
          <span style={{ cursor: 'pointer' }}>Tesorería v</span>
        </div>

        {/* Botones de acción derecha y acceso banca */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button style={{
            background: 'transparent', border: '1px solid #ec0000', color: '#ec0000',
            padding: '0.4rem 1.2rem', borderRadius: '20px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: '600'
          }}>
            Hazte Proveedor
          </button>
          
          <button style={{
            background: 'transparent', border: '1px solid #ec0000', color: '#ec0000',
            padding: '0.4rem 1.2rem', borderRadius: '20px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: '600'
          }}>
            Hazte cliente
          </button>

          {/* BOTÓN OFFICE BANKING: Conecta directo a tu login */}
          <button 
            onClick={() => navigate('/login')} 
            style={{
              background: '#ec0000',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '25px',
              padding: '0.5rem 1.5rem',
              fontWeight: 'bold',
              fontSize: '0.9rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 4px 12px rgba(236, 0, 0, 0.2)'
            }}
          >
            🔒 Office Banking
          </button>
        </div>
      </nav>

      {/* SUB-NAV ROJO DE CATEGORÍAS */}
      <div style={{
        backgroundColor: '#ec0000', color: 'white', padding: '0.6rem 4rem',
        display: 'flex', gap: '1.5rem', fontSize: '0.85rem', fontWeight: '500'
      }}>
        <span style={{ borderBottom: '2px solid white', paddingBottom: '2px', cursor: 'pointer' }}>Inicio</span>
        <span style={{ opacity: 0.85, cursor: 'pointer' }}>Sobre Nosotros</span>
        <span style={{ opacity: 0.85, cursor: 'pointer' }}>Cuentas</span>
        <span style={{ opacity: 0.85, cursor: 'pointer' }}>Financiamientos</span>
        <span style={{ opacity: 0.85, cursor: 'pointer' }}>Comercio Exterior</span>
        <span style={{ opacity: 0.85, cursor: 'pointer' }}>Pagos</span>
        <span style={{ opacity: 0.85, cursor: 'pointer' }}>Tesorería</span>
        <span style={{ opacity: 0.85, cursor: 'pointer' }}>Créditos Vehiculares</span>
      </div>

      {/* 3. HERO BANNER - RÉPLICA DE LA IMAGEN (Factura Negociable) */}
      <div style={{
        background: 'linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.45)), url("https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1350&q=80") no-repeat center center/cover',
        height: '400px',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 4rem',
        color: '#FFFFFF'
      }}>
        <div style={{ zIndex: 2, maxWidth: '750px' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1.2rem', fontWeight: 'bold', lineHeight: '1.2' }}>
            Factura Negociable: ¿Tus clientes te pagan al crédito?
          </h1>
          <p style={{ marginBottom: '2rem', fontSize: '1.15rem', lineHeight: '1.5', opacity: 0.95 }}>
            Obtén liquidez de manera ágil, sencilla y personal haciendo líquidas tus cuentas por cobrar a través de la factura negociable con un clic aquí:
          </p>
          
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button style={{
              background: '#ec0000', color: '#FFFFFF', border: 'none', borderRadius: '25px',
              padding: '0.8rem 2.2rem', fontWeight: 'bold', fontSize: '0.95rem', cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(236, 0, 0, 0.3)'
            }}>
              Me interesa
            </button>
            <button style={{
              background: '#ec0000', color: '#FFFFFF', border: 'none', borderRadius: '25px',
              padding: '0.8rem 2.2rem', fontWeight: 'bold', fontSize: '0.95rem', cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(236, 0, 0, 0.3)'
            }}>
              Cotiza tu operación
            </button>
          </div>
        </div>

        {/* Indicadores inferiores */}
        <div style={{ position: 'absolute', bottom: '20px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '8px' }}>
          <div style={{ width: '20px', height: '6px', background: '#ec0000', borderRadius: '3px' }}></div>
          <div style={{ width: '6px', height: '6px', background: '#CCCCCC', borderRadius: '50%' }}></div>
          <div style={{ width: '6px', height: '6px', background: '#CCCCCC', borderRadius: '50%' }}></div>
        </div>
      </div>

      {/* 4. SECCIÓN: "Nuestros Servicios" */}
      <div style={{ padding: '4rem 4rem 1rem 4rem', textAlign: 'center', backgroundColor: '#f6f6f6' }}>
        <h2 style={{ fontSize: '2rem', color: '#333333', fontWeight: 'normal', marginBottom: '3.5rem' }}>
          Nuestros Servicios
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', maxWidth: '1100px', margin: '0 auto' }}>
          {[
            { title: 'Factoring Electrónico', desc: 'Financia tus facturas comerciales al instante con las tasas más competitivas del mercado.' },
            { title: 'Cartas Fianza Digital', desc: 'Garantiza el cumplimiento de tus contratos comerciales con el respaldo internacional de Santander.' },
            { title: 'Cuenta Corriente Operativa', desc: 'Gestiona los fondos y la tesorería diaria de tu empresa de forma ágil y 100% en línea.' }
          ].map((item, idx) => (
            <div key={idx} style={{ 
              background: '#FFFFFF', 
              padding: '2.5rem 1.5rem', 
              borderRadius: '6px', 
              boxShadow: '0 4px 12px rgba(0,0,0,0.04)', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'flex-start', 
              gap: '1rem', 
              cursor: 'pointer',
              borderTop: '4px solid #ec0000'
            }}>
              <span style={{ fontWeight: 'bold', color: '#222222', fontSize: '1.15rem' }}>{item.title}</span>
              <p style={{ color: '#666666', fontSize: '0.9rem', lineHeight: '1.45', margin: 0, textAlign: 'left' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 5. SECCIÓN DE GESTIÓN RÁPIDA CORPORATIVA */}
      <div style={{ padding: '4rem 4rem 5rem 4rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem', maxWidth: '1100px', margin: '0 auto' }}>
        {[
          { title: 'Oportunidades', desc: 'Trabaja con Nosotros', code: 'SAN' },
          { title: 'Reclamaciones', desc: 'Gestión de sugerencias', code: 'REC' },
          { title: 'Red de Agencias', desc: 'Encuentra tu oficina', code: 'MAP' },
          { title: 'Canal de Denuncias', desc: 'Cumplimiento y Ética', code: 'SEG' }
        ].map((box, idx) => (
          <div key={idx} style={{ 
            background: '#FFFFFF', 
            padding: '1.8rem 1.2rem', 
            borderRadius: '8px', 
            border: '1px solid #EAEAEA', 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            textAlign: 'center', 
            gap: '0.6rem', 
            cursor: 'pointer'
          }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#ec0000', background: '#FFF0F0', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>{box.code}</span>
            <strong style={{ fontSize: '0.85rem', color: '#111111' }}>{box.title}</strong>
            <p style={{ fontSize: '0.75rem', color: '#666666', margin: 0, lineHeight: '1.1rem' }}>{box.desc}</p>
          </div>
        ))}
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid #EAEAEA', margin: 0 }} />

      {/* 6. FOOTER INSTITUCIONAL REPLICADO */}
      <footer style={{ backgroundColor: '#FFFFFF', padding: '4rem 4rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '3rem', fontSize: '0.8rem', color: '#555555', lineHeight: '1.8rem' }}>
        <div>
          <h4 style={{ color: '#000000', fontSize: '0.9rem', marginBottom: '1.2rem', fontWeight: 'bold' }}>Acerca de Santander</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', cursor: 'pointer' }}>
            <span>Sostenibilidad</span>
            <span>Sala de Prensa</span>
            <span>Nuestra Cultura</span>
          </div>
        </div>

        <div>
          <h4 style={{ color: '#000000', fontSize: '0.9rem', marginBottom: '1.2rem', fontWeight: 'bold' }}>Enlaces de interés</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', cursor: 'pointer' }}>
            <span>Página web SBS</span>
            <span>Protección de Datos</span>
            <span>Seguridad de la información</span>
          </div>
        </div>

        <div>
          <h4 style={{ color: '#000000', fontSize: '0.9rem', marginBottom: '1.2rem', fontWeight: 'bold' }}>Ayuda</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', cursor: 'pointer' }}>
            <span>Preguntas Frecuentes</span>
            <span>Bloqueo de Tarjetas</span>
          </div>
        </div>

        <div>
          <h4 style={{ color: '#000000', fontSize: '0.9rem', marginBottom: '1rem', fontWeight: 'bold' }}>Contacto</h4>
          <span style={{ color: '#ec0000', fontWeight: 'bold', fontSize: '1.1rem', display: 'block', marginBottom: '1.2rem' }}>+51 (1) 215-8100</span>
          <h4 style={{ color: '#000000', fontSize: '0.9rem', marginBottom: '0.4rem', fontWeight: 'bold' }}>Oficina Principal</h4>
          <span style={{ display: 'block', color: '#666666' }}>Av. Juan de Arona 720, San Isidro - Lima</span>
        </div>
      </footer>

      {/* Sub-footer legal */}
      <div style={{ backgroundColor: '#222222', color: '#888888', textAlign: 'center', padding: '1rem', fontSize: '0.75rem' }}>
        © {new Date().getFullYear()} Banco Santander Perú S.A. | Todos los derechos reservados. Regulado por la Superintendencia de Banca, Seguros y AFP (SBS).
      </div>

    </div>
  );
}
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, guardarSesion } from '../services/authService';

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);
  const [pestanaActiva, setPestanaActiva] = useState('Empresas');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Completa todos los campos');
      return;
    }

    setCargando(true);
    try {
      // Conecta con tu backend e inicia sesión en Supabase
      const data = await login(email, password);
      guardarSesion(data.token, data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Credenciales incorrectas');
    } finally {
      setCargando(false);
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      // Fondo de pantalla completa usando una imagen de oficina similar a la captura
      backgroundImage: 'url("https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1920")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif'
    }}>
      
      {/* Barra Superior Blanca Superior */}
      <nav style={{ 
        background: '#ffffff', 
        padding: '0.8rem 4rem', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        borderBottom: '2px solid #ecf0f1',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
      }}>
        {/* Logo Corporativo */}
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/b/b8/Banco_Santander_Logotipo.svg" 
          alt="Logo" 
          style={{ height: '35px', cursor: 'pointer' }}
          onClick={() => navigate('/')}
        />
        
        {/* Link de Ayuda Derecho */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
          <span style={{ color: '#cc0000', fontWeight: '600', fontSize: '0.9rem' }}>
            Aprende a usar Office Banking
          </span>
          <span style={{
            background: '#cc0000', color: 'white', borderRadius: '50%',
            width: '20px', height: '20px', display: 'flex', 
            alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem'
          }}>▶</span>
        </div>
      </nav>

      {/* Contenedor Flotante Centrado */}
      <div style={{ 
        flex: 1, 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        padding: '2rem',
        backgroundColor: 'rgba(0, 0, 0, 0.2)' // Capa oscura sutil sobre el fondo
      }}>
        <div style={{
          background: 'white', 
          borderRadius: '4px',
          padding: '2.5rem', 
          width: '100%', 
          maxWidth: '440px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
          boxSizing: 'border-box'
        }}>
          
          {/* Título de la sección */}
          <h2 style={{ 
            color: '#cc0000', 
            textAlign: 'center', 
            marginBottom: '1.8rem',
            fontSize: '1.6rem',
            fontWeight: '600'
          }}>
            Office Banking
          </h2>

          {/* Selector de Pestañas (Sub-menú) */}
          <div style={{ 
            display: 'flex', 
            borderBottom: '1px solid #dfe6e9', 
            marginBottom: '1.5rem' 
          }}>
            {['Empresas', 'Proveedores', 'Personas'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setPestanaActiva(tab)}
                style={{
                  flex: 1,
                  padding: '0.6rem 0',
                  background: 'none',
                  border: 'none',
                  borderBottom: pestanaActiva === tab ? '3px solid #cc0000' : '3px solid transparent',
                  color: pestanaActiva === tab ? '#2d3436' : '#7f8c8d',
                  fontWeight: pestanaActiva === tab ? '600' : 'normal',
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Formulario de credenciales */}
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1.2rem' }}>
              <input
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Usuario (Correo electrónico)"
                style={{ 
                  display: 'block', 
                  width: '100%', 
                  padding: '0.8rem 0.6rem', 
                  border: '1px solid #bdc3c7', 
                  borderRadius: '4px', 
                  fontSize: '0.95rem',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <input
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Contraseña"
                style={{ 
                  display: 'block', 
                  width: '100%', 
                  padding: '0.8rem 0.6rem', 
                  border: '1px solid #bdc3c7', 
                  borderRadius: '4px', 
                  fontSize: '0.95rem',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            {/* Alerta de Error de Supabase */}
            {error && (
              <p style={{ 
                color: '#e74c3c', 
                fontSize: '0.85rem', 
                marginBottom: '1rem',
                textAlign: 'center' 
              }}>
                {error}
              </p>
            )}

            {/* Botón Rojo de Ingreso */}
            <button
              type="submit"
              disabled={cargando}
              style={{ 
                width: '100%', 
                padding: '0.8rem',
                background: '#cc0000', 
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                opacity: cargando ? 0.7 : 1,
                transition: 'background 0.2s'
              }}
            >
              {cargando ? 'Verificando...' : 'Ingresar'}
            </button>

            {/* Botón de Recuperación de Clave */}
            <button
              type="button"
              style={{
                width: '100%',
                marginTop: '1rem',
                padding: '0.6rem',
                background: '#add8e6',
                color: '#2c3e50',
                border: 'none',
                borderRadius: '4px',
                fontSize: '0.85rem',
                cursor: 'pointer',
                fontWeight: '500'
              }}
            >
              ¿Olvidaste o bloqueaste tu contraseña?
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}
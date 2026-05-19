import axios from 'axios';
const API = 'http://localhost:3000/api/auth';

export async function login(email, password) {
  const res = await axios.post(`${API}/login`, { email, password });
  return res.data; 
}

export function guardarSesion(token, usuario) {
  localStorage.setItem('token', token);
  
  // Seguridad extra: Si el objeto viene anidado como usuario.user, lo extraemos bien
  const datosUsuario = usuario?.user ? usuario.user : usuario;
  
  if (datosUsuario) {
    localStorage.setItem('usuario', JSON.stringify(datosUsuario));
  } else {
    // CORREGIDO: Se elimina Caja Cusco y se asocia el formato por defecto de Santander
    localStorage.setItem('usuario', JSON.stringify({ email: "banca_empresas@santander.com.pe" }));
  }
}

export function obtenerSesion() {
  const token = localStorage.getItem('token');
  const usuarioRaw = localStorage.getItem('usuario');
  
  // Parche para la consola: Si el texto es inválido o dice "undefined", reseteamos
  if (!token || !usuarioRaw || usuarioRaw === "undefined") {
    return null;
  }
  
  try {
    return { token, usuario: JSON.parse(usuarioRaw) };
  } catch (error) {
    console.error("Error al parsear la sesión:", error);
    return null;
  }
}

export function cerrarSesion() { 
  localStorage.removeItem('token'); 
  localStorage.removeItem('usuario'); 
  localStorage.removeItem('num_tarjeta_sesion'); // Limpieza de seguridad extra
}

export function haySession() { 
  return !!localStorage.getItem('token'); 
}
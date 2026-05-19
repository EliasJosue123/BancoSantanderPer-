import { Navigate } from 'react-router-dom';
export default function ProtectedRoute({ children }) {
  // Por ahora dejamos que pase directo para probar, luego conectas con authService
  return children;
}
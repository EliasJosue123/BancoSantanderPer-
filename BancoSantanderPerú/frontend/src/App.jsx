import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* C1: Página de inicio pública */}
        <Route path="/" element={<LandingPage />} />
        
        {/* C2, C3, C4: Formulario de Login */}
        <Route path="/login" element={<LoginPage />} />
        
        {/* C5: Panel de control privado (Protegido por sesión) */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}
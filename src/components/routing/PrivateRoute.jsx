import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { jwtDecode } from "jwt-decode";

export default function PrivateRoute() {
  const { isLoggedIn, loading } = useAuth();
  const token = localStorage.getItem('token');

  const isTokenExpired = (token) => {
    try {
      const decoded = jwtDecode(token);
      return decoded.exp * 1000 < Date.now();
    // eslint-disable-next-line no-unused-vars
    } catch (e) {
      return true; // Si le token est invalide, on considère qu'il est expiré
    }
  };

  // Pendant le chargement initial (vérification localStorage)
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8fafc]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-[#1a56db] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-[#64748b]">Chargement...</p>
        </div>
      </div>
    );
  }

  // Si l'utilisateur n'est pas connecté → redirection vers login
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  if(token){
    console.log(token);
    if (isTokenExpired(token)) {
    localStorage.removeItem("token");

    return <Navigate to="/session-expired" replace />;
  }
  }

  // Si tout est OK → on affiche les pages protégées (via Outlet)
  return <Outlet />;
}
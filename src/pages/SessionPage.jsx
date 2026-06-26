import React, { useState } from 'react';
import { icons } from '../constants/icons';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const SessionPage = () => {
    const [loading, setLoading] = useState(false);
    const {user, login} = useAuth();
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const response = await api.post("/login", { email:user?.email, motDePasse: password });
    const userData = response.data;

    login(userData);
    navigate("/");
  } catch (error) {
    console.error("Erreur de connexion:", error);
    alert("Échec de la connexion. Veuillez vérifier vos identifiants.");
  } finally {
    setLoading(false);
  }
};
    return (
        <div
              className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-6"
              style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
            >
              <div className="w-full max-w-md">
                {/* Logo + Titre */}
                <div className="text-center mb-10">
                  <div className="mx-auto w-14 h-14 bg-[#1a56db] rounded-2xl flex items-center justify-center mb-5">
                    {icons.logo}
                  </div>
                  <h1 className="text-3xl font-bold text-[#0f172a]">Session expirée</h1>
                  <p className="text-[#64748b] mt-2">Veillez entrer à nouveau votre mot de passe.</p>
                </div>
        
                {/* Card de connexion */}
                <div className="bg-white border border-[#e2e8f0] rounded-3xl shadow-sm p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Email */}
                    <div>
                      <p className="block text-2xl font-medium text-[#0f172a] text-center mb-2">
                        {user?.nom || "Name"}
                      </p>
                    </div>
        
                    {/* Mot de passe */}
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-sm font-medium text-[#64748b]">
                          Mot de passe
                        </label>
                        <a href="#" className="text-sm text-[#1a56db] hover:underline">
                          Mot de passe oublié ?
                        </a>
                      </div>
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        required
                        className="w-full px-4 py-3 border border-[#e2e8f0] rounded-2xl focus:outline-none focus:border-[#1a56db] bg-[#f8fafc] text-[#0f172a]"
                      />
                    </div>
        
                    {/* Bouton Connexion */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-[#1a56db] hover:bg-[#1e40af] transition-colors text-white font-semibold py-3.5 rounded-2xl flex items-center justify-center disabled:opacity-70"
                    >
                      {loading ? "Connexion en cours..." : "Se connecter"}
                    </button>
                  </form>
                </div>
              </div>
            </div>
    );
};

export default SessionPage;
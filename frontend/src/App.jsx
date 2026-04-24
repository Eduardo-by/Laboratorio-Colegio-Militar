import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { useContext } from "react"
import { AuthProvider, AuthContext } from "./context/AuthContext"
import Navbar from "./components/Navbar.jsx"

import HomePage from "./pages/HomePage"
import EspecimesPage from "./pages/EspecimesPage"
import CadastroPage from "./pages/CadastroPage"
import BuscaPage from "./pages/BuscaPage"
import AnimalPage from "./pages/AnimalPage"
import CategoriasPage from "./pages/CategoriasPage"
import LoginPage from "./pages/LoginPage"
import "./App.css"

function PrivateRoute({ children }) {
  const { authenticated, loading } = useContext(AuthContext)
  if (loading) return <div>Carregando...</div>
  if (!authenticated) return <Navigate to="/login" />
  return children
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/especimes" element={<EspecimesPage />} />
            <Route path="/busca" element={<BuscaPage />} />
            <Route path="/animal/:id" element={<AnimalPage />} />
            <Route path="/login" element={<LoginPage />} />
            
            <Route path="/cadastro" element={
              <PrivateRoute><CadastroPage /></PrivateRoute>
            } />
            <Route path="/categorias" element={
              <PrivateRoute><CategoriasPage /></PrivateRoute>
            } />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  )
}

export default App
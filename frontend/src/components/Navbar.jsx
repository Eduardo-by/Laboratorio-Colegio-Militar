import { Link, useLocation } from "react-router-dom";
import "../App.css";

function Navbar() {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Home", icon: "🏠" },
    { path: "/especimes", label: "Galeria", icon: "🔬" },
    { path: "/cadastro", label: "Cadastrar", icon: "➕" },
    { path: "/busca", label: "Buscar", icon: "🔍" },
    { path: "/categorias", label: "Categorias", icon: "🏷️" }
  ];

  return (
    <nav className="sidebar glass-panel">
      <div className="sidebar-header">
        <h2>Lab. Militar</h2>
        <p className="subtitle">Setor de Biologia</p>
      </div>

      <ul className="nav-links">
        {navItems.map((item) => (
          <li key={item.path}>
            <Link
              to={item.path}
              className={`nav-item ${location.pathname === item.path ? "active" : ""}`}
            >
              <span className="icon">{item.icon}</span>
              <span className="label">{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;

import { NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="header">

      <div className="logo">
        📦 Inventory Manager
      </div>

      <nav className="navbar">

        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/products"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Products
        </NavLink>

      </nav>

    </header>
  );
}

export default Header;
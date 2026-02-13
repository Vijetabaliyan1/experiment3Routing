import { NavLink } from "react-router-dom";

export default function Navbar() {
  const style = ({ isActive }) =>
    `px-4 py-2 rounded ${
      isActive ? "bg-white text-blue-600" : "text-white"
    }`;

  return (
    <nav className="bg-blue-600 p-4 flex gap-6 justify-center font-semibold">
      <NavLink to="/" className={style}>
        Person
      </NavLink>

      <NavLink to="/library" className={style}>
        Library
      </NavLink>

      <NavLink to="/products" className={style}>
        Products
      </NavLink>
    </nav>
  );
}

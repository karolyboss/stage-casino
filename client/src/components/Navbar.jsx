import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white p-4 flex justify-between items-center">
      <div className="text-xl font-bold">🎰 Stage Casino</div>
      <div className="space-x-4">
        <Link to="/" className="hover:text-yellow-400">Főoldal</Link>
        <Link to="/dice" className="hover:text-yellow-400">Dice</Link>
        <Link to="/keno" className="hover:text-yellow-400">Keno</Link>
        <Link to="/mines" className="hover:text-yellow-400">Mines</Link>
        <Link to="/login" className="hover:text-yellow-400">Belépés</Link>
        <Link to="/register" className="hover:text-yellow-400">Regisztráció</Link>
        <Link to="/admin" className="hover:text-yellow-400">Admin</Link>
      </div>
    </nav>
  );
}

import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import DarkModeToggle from "./DarkModeToggle";

export default function Navbar({ onSearch }) {
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-white dark:bg-gray-900 shadow-md sticky top-0 z-10 transition-colors duration-300">
      {/* Logo */}
      <Link
        to="/"
        className="text-2xl font-bold text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 transition-colors duration-300"
      >
        ShopEasy
      </Link>

      {/* Search bar */}
      <SearchBar onSearch={onSearch} />

      {/* Right-side actions */}
      <div className="flex items-center gap-6">
        <Link
          to="/cart"
          className="font-medium text-gray-800 dark:text-white hover:text-blue-500 dark:hover:text-blue-300 transition-colors duration-300"
        >
          🛒 Cart
        </Link>
        <DarkModeToggle />
      </div>
    </nav>
  );
}

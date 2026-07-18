import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
const Header = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  return (
    <header className="bg-blue-600 text-white py-4 shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between px-4">
        <h1 className="text-xl sm:text-2xl font-bold">Products Store</h1>
        <nav>
          <ul className="flex space-x-4">
            <li>
              <a href="/" className="hover:text-gray-300 text-sm sm:text-base">
                Products
              </a>
            </li>
            <li>
             <button onClick={handleLogout}
             className="hover:text-gray-300 text-sm sm:text-base">
             Logout
             </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  Bell,
  Store,
  LogOut,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";

interface HeaderProps {
  notificationsCount?: number;
  currentPage?: string;
  onNavigate?: (path: string) => void;
}

export function Header({
  notificationsCount = 0,
  currentPage = "/",
  onNavigate,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Puxando os dados reais do contexto de autenticação
  const { user, logout } = useAuth();

  const handleNavigation = (path: string) => {
    if (onNavigate) {
      onNavigate(path);
    }
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  };

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    if (onNavigate) {
      onNavigate("/");
    }
  };

  const isActive = (path: string) => currentPage === path;

  // Determina o papel do usuário para renderizar o menu correto
  // Se 'user' for undefined, tratamos como visitante
  const userRole = user?.role || "visitor";

  return (
    <nav
      style={{
        backgroundColor: 'rgb(70, 38, 20)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
      }}
      className="w-full shadow-md"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 gap-8">
          {/* Brand */}
          <button
            onClick={() => handleNavigation("/")}
            style={{
              fontFamily: "'Noto Serif Display', serif",
              fontWeight: "bold",
              fontStyle: "italic",
              color: "white",
              fontSize: "1.75rem",
            }}
            className="hover:opacity-90 transition flex-shrink-0"
          >
            Rouppa
          </button>

          {/* Search Bar - Desktop */}
          <div className="hidden lg:flex flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-black" />
              <input
                type="search"
                placeholder="Search for products..."
                className="pl-10 w-full bg-white border-0 rounded-md h-10 px-4 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-8">
            <li>
              <button
                onClick={() => handleNavigation("/catalog")}
                className="hover:opacity-80 transition relative"
                style={{ color: "white" }}
              >
                Shop
                {isActive("/catalog") && (
                  <span
                    className="absolute -bottom-2 left-0 right-0 h-0.5"
                    style={{ backgroundColor: 'white' }}
                  />
                )}
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavigation("/thrift")}
                className="hover:opacity-80 transition relative"
                style={{ color: "white" }}
              >
                Thrift Store
                {isActive("/thrift") && (
                  <span
                    className="absolute -bottom-2 left-0 right-0 h-0.5"
                    style={{ backgroundColor: 'white' }}
                  />
                )}
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavigation("/contact")}
                className="hover:opacity-80 transition relative"
                style={{ color: "white" }}
              >
                Contact
                {isActive("/contact") && (
                  <span
                    className="absolute -bottom-2 left-0 right-0 h-0.5"
                    style={{ backgroundColor: 'white' }}
                  />
                )}
              </button>
            </li>
          </ul>

          {/* Right Menu */}
          <div className="hidden md:flex items-center gap-4">
            {/* Cart */}
            <button
              onClick={() => handleNavigation("/cart")}
              className="text-white hover:opacity-80 transition"
            >
              <ShoppingCart className="h-5 w-5" />
            </button>

            {/* Notifications */}
            <div className="relative flex items-center">
              <button className="text-white hover:opacity-80 transition">
                <Bell className="h-5 w-5" />
                {notificationsCount > 0 && (
                  <span
                    className="absolute -top-1 -right-1 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center font-semibold"
                    style={{
                      backgroundColor: "var(--rouppa-primary)",
                    }}
                  >
                    {notificationsCount}
                  </span>
                )}
              </button>
            </div>

            {/* User Dropdown */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 text-white hover:opacity-80 transition"
              >
                {/* Lógica de Ícone de Usuário */}
                {userRole === "shop" ? (
                  <Store className="h-5 w-5" />
                ) : (
                  <User className="h-5 w-5" />
                )}

                <span className="text-sm">
                  {!user
                    ? "Welcome, guest"
                    : `Hello, ${user.name.split(' ')[0]}`}
                </span>
              </button>

              {/* Dropdown Menu */}
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg py-1 z-50">
                  {/* Menu para Visitantes */}
                  {!user && (
                    <>
                      <button
                        onClick={() => handleNavigation("/login")}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Login
                      </button>
                      <button
                        onClick={() => handleNavigation("/register")}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Register
                      </button>
                    </>
                  )}

                  {/* Menu para Usuário Comum */}
                  {userRole === "user" && user && (
                    <>
                      <button
                        onClick={() => handleNavigation("/profile")}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Manage Profile
                      </button>
                      <button
                        onClick={() => handleNavigation("/my-products")}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Manage Products
                      </button>
                      <button
                        onClick={() => handleNavigation("/product/new")}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Register Product
                      </button>
                      <div className="border-t my-1"></div>
                      <button
                        onClick={handleLogout}
                        className="flex items-center w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 gap-2"
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </button>
                    </>
                  )}

                  {/* Menu para Admin */}
                  {userRole === "admin" && user && (
                    <>
                      <button
                        onClick={() => handleNavigation("/admin/users")}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Manage Users
                      </button>
                      <button
                        onClick={() => handleNavigation("/admin/products")}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Manage Products
                      </button>
                      <button
                        onClick={() => handleNavigation("/admin/reports")}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Reports
                      </button>
                      <div className="border-t my-1"></div>
                      <button
                        onClick={handleLogout}
                        className="flex items-center w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 gap-2"
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Search Bar */}
        <div className="lg:hidden pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-black" />
            <input
              type="search"
              placeholder="Search for products..."
              className="pl-10 w-full bg-white border-0 rounded-md h-10 px-4 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/20 py-4">
            <ul className="flex flex-col gap-4">
              <li>
                <button
                  onClick={() => handleNavigation("/catalog")}
                  className="text-white hover:opacity-80 transition block w-full text-left"
                >
                  Shop
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation("/thrift")}
                  className="text-white hover:opacity-80 transition block w-full text-left"
                >
                  Thrift Store
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation("/contact")}
                  className="text-white hover:opacity-80 transition block w-full text-left"
                >
                  Contact
                </button>
              </li>
              <div className="border-t border-white/20 my-2"></div>
              {user ? (
                <>
                  <li className="px-1 py-2 text-white/60 text-xs uppercase tracking-widest">
                    Account: {user.name}
                  </li>
                  <li>
                    <button
                      onClick={() => handleNavigation("/profile")}
                      className="text-white hover:opacity-80 transition block w-full text-left"
                    >
                      My Profile
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={handleLogout}
                      className="text-red-400 hover:opacity-80 transition block w-full text-left"
                    >
                      Logout
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <button
                      onClick={() => handleNavigation("/login")}
                      className="text-white hover:opacity-80 transition block w-full text-left"
                    >
                      Login
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => handleNavigation("/register")}
                      className="text-white hover:opacity-80 transition block w-full text-left"
                    >
                      Register
                    </button>
                  </li>
                </>
              )}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}
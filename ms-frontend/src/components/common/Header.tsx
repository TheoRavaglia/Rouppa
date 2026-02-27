import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  Bell,
  Store,
} from "lucide-react";
import { useState } from "react";

interface AuthUser {
  role: "visitor" | "user" | "shop" | "admin";
  name?: string;
  avatarUrl?: string;
}

interface HeaderProps {
  user?: AuthUser;
  notificationsCount?: number;
  currentPage?: string;
  onNavigate?: (path: string) => void;
}

export function Header({
  user = { role: "visitor" },
  notificationsCount = 0,
  currentPage = "/",
  onNavigate,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleNavigation = (path: string) => {
    if (onNavigate) {
      onNavigate(path);
    }
    setMobileMenuOpen(false);
  };

  const isActive = (path: string) => currentPage === path;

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
                {user.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt="Avatar"
                    className="w-8 h-8 rounded-full object-cover"
                  />
                ) : user.role === "shop" ? (
                  <Store className="h-5 w-5" />
                ) : (
                  <User className="h-5 w-5" />
                )}
                <span className="text-sm">
                  {user.role === "visitor"
                    ? "Welcome, guest"
                    : `Hello, ${user.name}`}
                </span>
              </button>

              {/* Dropdown Menu */}
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg py-1 z-50">
                  {user.role === "visitor" && (
                    <>
                      <button
                        onClick={() => {
                          handleNavigation("/login");
                          setDropdownOpen(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Login
                      </button>
                      <button
                        onClick={() => {
                          handleNavigation("/register");
                          setDropdownOpen(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Register
                      </button>
                    </>
                  )}

                  {user.role === "user" && (
                    <>
                      <button
                        onClick={() => {
                          handleNavigation("/profile");
                          setDropdownOpen(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Manage Profile
                      </button>
                      <button
                        onClick={() => {
                          handleNavigation("/my-products");
                          setDropdownOpen(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Manage Products
                      </button>
                      <button
                        onClick={() => {
                          handleNavigation("/product/new");
                          setDropdownOpen(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Register Product
                      </button>
                      <div className="border-t my-1"></div>
                      <button
                        onClick={() => {
                          handleNavigation("/logout");
                          setDropdownOpen(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Logout
                      </button>
                    </>
                  )}

                  {user.role === "shop" && (
                    <>
                      <button
                        onClick={() => {
                          handleNavigation("/shop/products");
                          setDropdownOpen(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Manage Products
                      </button>
                      <button
                        onClick={() => {
                          handleNavigation("/product/new");
                          setDropdownOpen(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Register Product
                      </button>
                      <div className="border-t my-1"></div>
                      <button
                        onClick={() => {
                          handleNavigation("/logout");
                          setDropdownOpen(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Logout
                      </button>
                    </>
                  )}

                  {user.role === "admin" && (
                    <>
                      <button
                        onClick={() => {
                          handleNavigation("/admin/users");
                          setDropdownOpen(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Manage Users
                      </button>
                      <button
                        onClick={() => {
                          handleNavigation("/admin/products");
                          setDropdownOpen(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Manage Products
                      </button>
                      <button
                        onClick={() => {
                          handleNavigation("/admin/reports");
                          setDropdownOpen(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Reports
                      </button>
                      <button
                        onClick={() => {
                          handleNavigation("/admin/settings");
                          setDropdownOpen(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Settings
                      </button>
                      <div className="border-t my-1"></div>
                      <button
                        onClick={() => {
                          handleNavigation("/logout");
                          setDropdownOpen(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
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
              <li>
                <button
                  onClick={() => handleNavigation("/cart")}
                  className="text-white hover:opacity-80 transition flex items-center gap-2"
                >
                  <ShoppingCart className="h-4 w-4" />
                  Cart
                </button>
              </li>
              <li>
                <button className="text-white hover:opacity-80 transition flex items-center gap-2">
                  <Bell className="h-4 w-4" />
                  Notifications
                  {notificationsCount > 0 && (
                    <span
                      className="text-white text-xs rounded-full px-2 py-0.5"
                      style={{
                        backgroundColor: "var(--rouppa-primary)",
                      }}
                    >
                      {notificationsCount}
                    </span>
                  )}
                </button>
              </li>
              {user.role === "visitor" ? (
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
                      onClick={() =>
                        handleNavigation("/register")
                      }
                      className="text-white hover:opacity-80 transition block w-full text-left"
                    >
                      Register
                    </button>
                  </li>
                </>
              ) : (
                <li>
                  <button
                    onClick={() => handleNavigation("/profile")}
                    className="text-white hover:opacity-80 transition block w-full text-left"
                  >
                    Profile
                  </button>
                </li>
              )}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}
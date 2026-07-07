import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, X, Sun, Moon, Shield, LogOut, LayoutDashboard, FileText } from "lucide-react";
import Container from "./Container";
import { useTheme } from "../../context/ThemeContext";

const Navbar = () => {
  const { theme, toggleTheme, isDark } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Reload user status on navigation/mount
  useEffect(() => {
    const loggedUser = localStorage.getItem("civiq-user");
    if (loggedUser) {
      setUser(JSON.parse(loggedUser));
    } else {
      setUser(null);
    }
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("civiq-user");
    setUser(null);
    navigate("/");
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Features", path: "/#features" },
    { name: "How it Works", path: "/#how-it-works" },
    { name: "AI Showcase", path: "/#ai-showcase" },
  ];

  const handleAnchorLink = (e, path) => {
    if (path.startsWith("/#")) {
      e.preventDefault();
      const targetId = path.substring(2);
      if (location.pathname !== "/") {
        navigate("/" + path.substring(1));
      } else {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
          setIsOpen(false);
        }
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/80 backdrop-blur-md transition-all duration-300">
      <Container>
        <nav className="flex h-20 items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-primary to-secondary text-white shadow-soft transition-transform group-hover:scale-105">
              <Shield className="h-5 w-5" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-text-primary to-text-secondary bg-clip-text text-transparent">
              CiviQ
            </span>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8 font-medium">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.path}
                  onClick={(e) => handleAnchorLink(e, link.path)}
                  className={`text-[15px] cursor-pointer transition-colors duration-200 ${
                    location.pathname === "/" && location.hash === link.path.substring(1)
                      ? "text-primary"
                      : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Right Side Controls */}
          <div className="hidden md:flex items-center gap-4">
            
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl border border-border bg-surface text-text-primary btn-lift cursor-pointer hover:bg-hover-bg"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="h-5 w-5 text-warning" /> : <Moon className="h-5 w-5 text-secondary" />}
            </button>

            {user ? (
              <div className="flex items-center gap-3">
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 text-[15px] font-semibold text-text-secondary hover:text-text-primary transition-colors"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Link>
                <div className="h-5 w-px bg-border" />
                <div className="flex items-center gap-2">
                  <img
                    src={user.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80"}
                    alt={user.name}
                    className="h-9 w-9 rounded-xl object-cover border border-border shadow-sm"
                  />
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-text-primary leading-tight">{user.name}</span>
                    <span className="text-[10px] font-medium text-text-muted capitalize">{user.role}</span>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2.5 rounded-xl border border-border bg-surface text-danger hover:bg-red-50 dark:hover:bg-red-950/20 btn-lift cursor-pointer"
                  title="Logout"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-[15px] font-semibold text-text-secondary hover:text-text-primary px-4 py-2 transition-colors"
                >
                  Sign In
                </Link>

                <Link
                  to="/login?tab=register"
                  className="rounded-2xl bg-primary text-white text-[15px] font-semibold px-6 py-2.5 shadow-soft hover:bg-blue-700 btn-lift flex items-center gap-2"
                >
                  <FileText className="h-4 w-4" />
                  Report Issue
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu & Theme Button */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-border bg-surface text-text-primary"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="h-5 w-5 text-warning" /> : <Moon className="h-5 w-5 text-secondary" />}
            </button>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl border border-border bg-surface text-text-primary"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </nav>
      </Container>

      {/* Mobile Dropdown Panel */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-surface border-b border-border p-6 shadow-premium transition-all">
          <ul className="flex flex-col gap-4 font-medium mb-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.path}
                  onClick={(e) => handleAnchorLink(e, link.path)}
                  className="block text-lg text-text-secondary hover:text-text-primary py-1"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="border-t border-border pt-6 flex flex-col gap-4">
            {user ? (
              <>
                <div className="flex items-center gap-3">
                  <img
                    src={user.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80"}
                    alt={user.name}
                    className="h-10 w-10 rounded-xl object-cover border border-border"
                  />
                  <div>
                    <p className="text-sm font-bold text-text-primary leading-tight">{user.name}</p>
                    <p className="text-xs text-text-muted capitalize">{user.role}</p>
                  </div>
                </div>
                <Link
                  to="/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="rounded-2xl border border-border text-center text-[15px] font-semibold py-3 text-text-primary hover:bg-hover-bg"
                >
                  Go to Dashboard
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                  className="rounded-2xl border border-red-200 text-red-600 bg-red-50 dark:border-red-950 dark:bg-red-950/20 text-[15px] font-semibold py-3 flex items-center justify-center gap-2"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="text-center text-[15px] font-semibold text-text-secondary hover:text-text-primary py-3"
                >
                  Sign In
                </Link>
                <Link
                  to="/login?tab=register"
                  onClick={() => setIsOpen(false)}
                  className="rounded-2xl bg-primary text-white text-center text-[15px] font-semibold py-3 shadow-soft hover:bg-blue-700"
                >
                  Report Issue
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
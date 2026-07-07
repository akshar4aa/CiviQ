import { Menu } from "lucide-react";
import Container from "./Container";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <Container>
        <nav className="flex h-16 items-center justify-between">
          
          {/* Logo */}
          <div className="text-2xl font-bold text-blue-600">
            CiviQ
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8 text-slate-700 font-medium">
            <li className="cursor-pointer hover:text-blue-600">Home</li>
            <li className="cursor-pointer hover:text-blue-600">Features</li>
            <li className="cursor-pointer hover:text-blue-600">How it Works</li>
            <li className="cursor-pointer hover:text-blue-600">Contact</li>
          </ul>

          {/* Right Side */}
          <div className="hidden md:flex items-center gap-4">
            <button className="font-medium text-slate-700 hover:text-blue-600">
              Login
            </button>

            <button className="rounded-xl bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700">
              Report Issue
            </button>
          </div>

          {/* Mobile Menu */}
          <button className="md:hidden">
            <Menu />
          </button>

        </nav>
      </Container>
    </header>
  );
};

export default Navbar;
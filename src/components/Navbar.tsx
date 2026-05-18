import { Menu } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b border-white/10 max-w-7xl mx-auto">
      <Link to="/" className="flex items-center space-x-2">
        <div className="w-8 h-8 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-lg"></div>
        <span className="font-bold text-xl tracking-tight">Apex Heritage Solutions</span>
      </Link>

      <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
        <Link to="/" className="hover:text-brand-primary transition-colors">Home</Link>
        <Link to="/about" className="hover:text-brand-primary transition-colors">About</Link>
        <Link to="/services" className="hover:text-brand-primary transition-colors">Services</Link>
        <Link to="/portfolio" className="hover:text-brand-primary transition-colors">Portfolio</Link>
        <Link to="/global-operations" className="hover:text-brand-primary transition-colors">Global Operations</Link>
        <a href="#contact" className="hover:text-brand-primary transition-colors">Contact</a>
      </div>

      <div className="hidden md:block">
        <button className="bg-brand-white text-brand-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-opacity-90 transition-all">
          Sign up
        </button>
      </div>

      <div className="md:hidden">
        <button className="p-2">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </nav>
  );
};

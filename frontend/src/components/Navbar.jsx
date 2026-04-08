import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, PhoneCall, ShieldCheck } from 'lucide-react';
import clsx from 'clsx';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={clsx(
      'fixed w-full z-50 transition-all duration-300 bg-white',
      isScrolled ? 'shadow-soft py-3' : 'py-5'
    )}>
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <img 
            src="/logo.jpg" 
            alt="Vemath Bharat Logo" 
            className="h-12 md:h-16 w-auto object-contain mix-blend-multiply transition-transform hover:scale-105"
            onError={(e) => {
              e.target.onerror = null; 
              e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 24 24' fill='none' stroke='%230b919a' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'/%3E%3C/svg%3E"; 
            }}
          />
          <span className="text-xl md:text-2xl font-extrabold text-[#000080] tracking-tight group-hover:text-brand-teal transition-colors">
            Vemathbharat
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 font-medium">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className={clsx(
                'relative text-sm uppercase tracking-wider transition-colors hover:text-brand-teal',
                location.pathname === link.path ? 'text-brand-teal font-extrabold' : 'text-slate-800 font-bold'
              )}
            >
              {link.name}
              {location.pathname === link.path && (
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-accent rounded-full"></span>
              )}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a href="tel:+916381681556" className="flex items-center gap-2 font-medium text-brand-blue hover:text-brand-teal transition-colors">
            <PhoneCall size={20} />
            <span>+91 63816 81556</span>
          </a>
          <Link to="/get-quote" className="bg-gradient-to-r from-brand-teal to-brand-blue text-white px-6 py-2.5 rounded-full font-bold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 hover:from-brand-blue hover:to-brand-purple">
            Get a Quote
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-brand-blue p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg py-4 px-6 border-t flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={clsx(
                'text-lg py-2 border-b border-slate-100',
                location.pathname === link.path ? 'text-brand-teal font-extrabold' : 'text-slate-700 font-semibold hover:text-brand-blue'
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="/get-quote" 
            onClick={() => setMobileMenuOpen(false)}
            className="bg-brand-blue hover:bg-brand-teal shadow-md text-white text-center py-3 rounded-xl font-bold mt-2 transition-colors"
          >
            Get a Quote
          </Link>
        </div>
      )}
    </nav>
  );
}

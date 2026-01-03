import React, { useState, useEffect } from 'react';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Work', href: '#work' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: 'mailto:iemrono2022@gmail.com' },
  ];

  return (
    <>
      <header 
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl transition-all duration-500 ease-out transform translate-y-0 opacity-100`}
      >
        <div className={`
            mx-auto px-4 sm:px-6 py-3 flex items-center justify-between
            bg-black/60 backdrop-blur-xl border border-white/10 shadow-lg shadow-purple-900/10
            rounded-full transition-all duration-300
            ${isScrolled ? 'bg-black/80' : 'bg-black/60'}
        `}>
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 border border-white/20 bg-neutral-900">
              <img 
                src="assets/1000601855%20%281%29.jpg" 
                alt="Ranajoy Nag" 
                className="w-full h-full object-cover" 
              />
            </div>
            <span className="text-sm sm:text-base font-medium text-white truncate">Ranajoy Nag</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href} 
                className="text-white/70 hover:text-white hover:bg-white/10 px-4 py-2 rounded-full transition-all text-sm font-medium"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
              {isMenuOpen ? (
                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
              )}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`
            fixed top-24 left-4 right-4 z-40 md:hidden
            bg-black/80 backdrop-blur-xl border border-white/10 rounded-3xl p-4
            shadow-2xl origin-top transition-all duration-300 ease-out
            ${isMenuOpen ? 'opacity-100 scale-100 translate-y-0 visible' : 'opacity-0 scale-95 -translate-y-4 invisible'}
        `}
      >
        <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
            <a 
                key={link.name}
                href={link.href}
                className="text-white/70 hover:text-white hover:bg-white/10 text-base font-medium block px-4 py-3 rounded-xl transition-colors"
                onClick={() => setIsMenuOpen(false)}
            >
                {link.name}
            </a>
            ))}
        </nav>
      </div>
    </>
  );
};
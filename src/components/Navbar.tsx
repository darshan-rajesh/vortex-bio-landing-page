import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X, Dna } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About Us', href: '#about' },
    { label: 'Technology', href: '#technology' },
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'Impact', href: '#impact' },
  ];

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 md:px-8 pointer-events-none">
      <div
        className={`max-w-7xl mx-auto px-6 py-2.5 md:py-3 rounded-full pointer-events-auto transition-all duration-500 flex items-center justify-between border ${
          scrolled
            ? 'bg-white/85 backdrop-blur-xl border-zinc-200/90 shadow-lg shadow-zinc-950/5'
            : 'bg-white/95 backdrop-blur-md border-zinc-200/80 shadow-md shadow-zinc-950/5'
        }`}
      >
        
        {/* LEFT: Brand Logo & Statistics */}
        <div className="flex items-center gap-6 lg:gap-8">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-full bg-zinc-950 flex items-center justify-center text-white group-hover:scale-105 transition-transform">
              <Dna className="w-4 h-4" />
            </div>
            <span className="font-bold tracking-tight text-lg text-zinc-950">
              VORTEX<span className="text-zinc-500 font-normal ml-0.5">BIO</span>
            </span>
          </a>

          {/* Compact Navbar Statistics */}
          <div className="hidden lg:flex items-center gap-6 border-l border-zinc-200/80 pl-6 font-mono text-xs">
            <div>
              <span className="font-extrabold text-zinc-950 text-xs">14+</span>
              <span className="text-zinc-500 text-[11px] ml-1.5 font-sans">Research Programs</span>
            </div>
            <div>
              <span className="font-extrabold text-zinc-950 text-xs">40+</span>
              <span className="text-zinc-500 text-[11px] ml-1.5 font-sans">Bio Models</span>
            </div>
          </div>
        </div>

        {/* CENTER: Minimal Editorial Links */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-zinc-600">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-zinc-950 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* RIGHT: Pill CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#contact"
            className="px-5 py-2.5 rounded-full text-xs font-semibold border border-zinc-300 text-zinc-900 hover:border-zinc-950 hover:bg-zinc-50 transition-all whitespace-nowrap"
          >
            Contact
          </a>
          <a
            href="#contact"
            className="px-5 py-2.5 rounded-full text-xs font-semibold bg-zinc-950 text-white hover:bg-zinc-800 transition-all flex items-center gap-1.5 shadow-xs whitespace-nowrap"
          >
            <span>Start a project</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
          className="md:hidden p-2 rounded-full text-zinc-900 hover:bg-zinc-100 transition-colors"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 max-w-7xl mx-auto rounded-3xl bg-white/95 backdrop-blur-xl border border-zinc-200/90 p-6 shadow-xl flex flex-col gap-4 pointer-events-auto animate-in slide-in-from-top-2 duration-300">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-zinc-800 py-2 border-b border-zinc-100"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-col gap-2 pt-2">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 rounded-full bg-zinc-950 text-white text-xs font-semibold"
            >
              Start a project
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

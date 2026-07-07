import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-[100] bg-[rgba(251,251,247,0.82)] backdrop-blur-[14px] border-b border-[var(--stone-300)]">
      <nav className="flex items-center justify-between py-5 px-6 md:px-10 max-w-[1240px] mx-auto">
        <a href="#" className="logo">
          Nature<span className="plus">+</span>
        </a>
        
        {/* Desktop nav links */}
        <ul className="hidden md:flex gap-[34px] text-sm font-semibold text-[var(--ink-soft)] nav-links">
          <li><a href="#solution" className="transition-colors hover:text-[var(--forest-950)]">Technology</a></li>
          <li><a href="#products" className="transition-colors hover:text-[var(--forest-950)]">Products</a></li>
          <li><a href="#impact" className="transition-colors hover:text-[var(--forest-950)]">Impact</a></li>
          <li><a href="#industries" className="transition-colors hover:text-[var(--forest-950)]">Industries</a></li>
          <li><a href="#awards" className="transition-colors hover:text-[var(--forest-950)]">Awards</a></li>
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <a href="#contact" className="btn btn-ghost">Book a consultation</a>
        </div>

        {/* Mobile menu toggle */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)} 
          className="md:hidden p-1 text-[var(--forest-950)] focus:outline-none"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile nav drawer */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-[100%] left-0 right-0 bg-[var(--paper)] border-b border-[var(--stone-300)] shadow-lg transition-all duration-300 py-6 px-8 flex flex-col gap-6 z-50">
          <ul className="flex flex-col gap-4 text-base font-semibold text-[var(--ink-soft)]">
            <li>
              <a 
                href="#solution" 
                onClick={() => setIsMenuOpen(false)}
                className="block py-2 hover:text-[var(--forest-950)]"
              >
                Technology
              </a>
            </li>
            <li>
              <a 
                href="#products" 
                onClick={() => setIsMenuOpen(false)}
                className="block py-2 hover:text-[var(--forest-950)]"
              >
                Products
              </a>
            </li>
            <li>
              <a 
                href="#impact" 
                onClick={() => setIsMenuOpen(false)}
                className="block py-2 hover:text-[var(--forest-950)]"
              >
                Impact
              </a>
            </li>
            <li>
              <a 
                href="#industries" 
                onClick={() => setIsMenuOpen(false)}
                className="block py-2 hover:text-[var(--forest-950)]"
              >
                Industries
              </a>
            </li>
            <li>
              <a 
                href="#awards" 
                onClick={() => setIsMenuOpen(false)}
                className="block py-2 hover:text-[var(--forest-950)]"
              >
                Awards
              </a>
            </li>
          </ul>
          <a 
            href="#contact" 
            onClick={() => setIsMenuOpen(false)}
            className="btn btn-ghost text-center w-full justify-center"
          >
            Book a consultation
          </a>
        </div>
      )}
    </header>
  );
}

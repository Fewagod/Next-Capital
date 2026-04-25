
import React from 'react';

interface NavbarProps {
  onNewsletterClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNewsletterClick }) => {
  return (
    <nav className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 px-4 md:px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between relative">
        {/* Left Links */}
        <div className="hidden md:flex items-center text-[11px] uppercase tracking-[0.15em] font-bold text-gray-500 dark:text-gray-400">
          <a className="hover:text-primary dark:hover:text-white transition-colors" href="#about">About</a>
          <span className="mx-4 text-gray-300 dark:text-gray-700 font-normal">/</span>
          <a className="hover:text-primary dark:hover:text-white transition-colors" href="https://nextcapital.substack.com">Newsletter</a>
          <span className="mx-4 text-gray-300 dark:text-gray-700 font-normal">/</span>
          <a className="hover:text-primary dark:hover:text-white transition-colors" href="#portfolio">Portfolio</a>
        </div>

        {/* Logo - Matching Uploaded Image Style */}
        <div className="md:absolute md:left-1/2 md:-translate-x-1/2 flex justify-center">
          <a href="/" className="group block">
            <div className="w-10 h-10 md:w-12 md:h-12 border-[2.5px] border-black dark:border-white flex items-center justify-center bg-white dark:bg-black transition-transform duration-300 group-hover:rotate-1">
              <span className="font-black text-lg md:text-xl tracking-tighter text-black dark:text-white font-mono">NC_</span>
            </div>
          </a>
        </div>

        {/* Right Links */}
        <div className="flex items-center gap-4 md:gap-8">
          <a className="hidden sm:block text-[11px] uppercase tracking-[0.15em] font-bold text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-white" href="https://nextcapital.substack.com/archive">Archive</a>
          <a 
            href="https://forms.gle/ixr6zaFu1ej7fwBd6"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-white px-6 md:px-8 py-2.5 rounded-none text-[11px] font-bold uppercase tracking-widest hover:bg-zinc-800 transition-all shadow-sm active:scale-95"
          >
            Apply
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

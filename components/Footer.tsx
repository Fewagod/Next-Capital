
import React from 'react';

const Footer: React.FC = () => {
  const links = [
    { label: "Twitter", href: "https://x.com/nextcapital_" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/nextnextcapital/" },
    { label: "Instagram", href: "https://instagram.com/nextcapital_" },
    { label: "Contact", href: "mailto:sheriff@nxtcptl.com" }
  ];

  return (
    <footer className="py-20 px-6 border-t border-gray-200 dark:border-gray-800 bg-background-light dark:bg-background-dark">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="w-12 h-12 border-[2.5px] border-black dark:border-white flex items-center justify-center bg-white dark:bg-black">
            <span className="text-xl font-black tracking-tighter text-black dark:text-white font-mono">NC_</span>
          </div>
          <div className="text-center md:text-left">
            <span className="text-[10px] text-gray-400 block mb-2 uppercase tracking-widest font-bold">© 2024 Next Capital. All rights reserved.</span>
            <span className="text-[11px] text-gray-400 dark:text-gray-600 uppercase tracking-[0.25em] font-bold">Invested in the future of Africa.</span>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 text-[11px] text-gray-500 font-bold uppercase tracking-[0.2em]">
          {links.map((link) => (
            <a 
              key={link.label} 
              href={link.href}
              target={link.href.startsWith('http') ? "_blank" : undefined}
              rel={link.href.startsWith('http') ? "noopener noreferrer" : undefined}
              className="hover:text-primary dark:hover:text-white transition-colors duration-200 relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary dark:bg-white transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;

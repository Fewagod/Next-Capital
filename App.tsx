
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Manifesto from './components/Manifesto';
import FeaturedStartups from './components/FeaturedStartups';
import Footer from './components/Footer';
import NewsletterModal from './components/NewsletterModal';
import AudienceLogos from './components/AudienceLogos';

const App: React.FC = () => {
  const [isNewsletterOpen, setIsNewsletterOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black">
      {/* Announcement Bar */}
      <div className="w-full bg-primary py-2 px-4 text-center">
        <a 
          className="text-white text-[10px] md:text-xs font-medium hover:underline flex items-center justify-center gap-2 tracking-wide uppercase" 
          href="https://forms.gle/ixr6zaFu1ej7fwBd6"
          target="_blank"
          rel="noopener noreferrer"
        >
          Next Capital's Ideation Lab opens soon! Apply for early access.
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </a>
      </div>

      <Navbar onNewsletterClick={() => setIsNewsletterOpen(true)} />
      
      <main className="flex-grow">
        <Hero onNewsletterClick={() => setIsNewsletterOpen(true)} />
        <AudienceLogos />
        <Manifesto />
        <FeaturedStartups />
        <Stats />
      </main>

      <Footer />

      {isNewsletterOpen && <NewsletterModal onClose={() => setIsNewsletterOpen(false)} />}
    </div>
  );
};

export default App;

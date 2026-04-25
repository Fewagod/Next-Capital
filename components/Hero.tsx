
import React from 'react';

interface HeroProps {
  onNewsletterClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onNewsletterClick }) => {
  return (
    <section className="max-w-5xl mx-auto px-6 pt-24 pb-32 text-center animate-fade-in-up">
      <h1 className="hero-title serif-text text-5xl md:text-[5.5rem] font-normal text-gray-900 dark:text-white mb-10 leading-[1.05]">
        Find the <span className="italic font-normal">next</span> big thing <br className="hidden md:block"/> in Africa
      </h1>
      
      <p className="max-w-2xl mx-auto text-lg md:text-[1.25rem] text-gray-600 dark:text-gray-400 font-light leading-[1.6] mb-14">
        Next Capital spotlights African startups and connects them to capital, support, and customers by taking a media-driven approach to VC.
      </p>
      
      <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
        <button 
          className="w-full sm:w-auto px-10 py-4 bg-primary text-white rounded-full font-medium text-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
        >
        <a href="https://nextcapital.substack.com">
          Read the newsletter
        </a>
        </button>
        <button className="w-full sm:w-auto px-10 py-4 border-2 border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white rounded-full font-medium text-lg hover:bg-gray-100 dark:hover:bg-gray-900 transition-all duration-300">
        <a href="https://forms.gle/ixr6zaFu1ej7fwBd6">
          Get featured
        </a>
        </button>
      </div>
      
      <div className="mt-32 opacity-30 animate-bounce">
        <svg className="w-6 h-6 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path d="19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;

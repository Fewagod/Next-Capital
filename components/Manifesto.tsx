
import React from 'react';

const Manifesto: React.FC = () => {
  return (
    <section className="max-w-4xl mx-auto px-6 py-32 border-t border-gray-200/50 dark:border-gray-800/50 text-center">
      <div className="serif-text italic text-2xl md:text-[2.5rem] leading-[1.3] text-gray-800 dark:text-gray-200 mb-8 max-w-3xl mx-auto">
        "Today's Africa is a launchpad for the world's next generation of category-defining founders."
      </div>
      <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400 flex items-center justify-center gap-3">
        <div className="w-8 h-[1px] bg-gray-300 dark:bg-gray-700"></div>
        Next Capital Manifesto
        <div className="w-8 h-[1px] bg-gray-300 dark:bg-gray-700"></div>
      </div>
    </section>
  );
};

export default Manifesto;

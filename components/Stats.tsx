
import React from 'react';

const Stats: React.FC = () => {
  const stats = [
    { label: "Capital Raised", value: "$10M+" },
    { label: "Startups Spotlighted", value: "40+" },
    { label: "Newsletter Subs", value: "11k" },
    { label: "African Markets", value: "12" },
  ];

  return (
    <section className="bg-gray-50 dark:bg-zinc-900 py-24 px-6 border-y border-gray-200/50 dark:border-gray-800/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-16 gap-x-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center group">
              <div className="text-4xl md:text-5xl font-bold text-primary dark:text-white mb-4 tracking-tighter transition-transform group-hover:-translate-y-1">
                {stat.value}
              </div>
              <div className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.2em]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;

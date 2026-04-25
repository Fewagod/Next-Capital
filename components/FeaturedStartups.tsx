
import React from 'react';

interface Startup {
  id: number;
  name: string;
  category: string;
  description: string;
  image: string;
}

const STARTUPS: Startup[] = [
  {
    id: 1,
    name: "Coastal Biotech",
    category: "Biotech",
    description: "Plant-based fertilizers for better crop yields.",
    image: "https://coastalbiotech.co.tz/wp-content/uploads/2024/09/cropped-Logo-Text-Main-Dark.png"
  },
  {
    id: 2,
    name: "Grofunder",
    category: "AgTech",
    description: "Non-cash credit financing for African farmers.",
    image: "https://www.grofunder.com/web/image/website/1/logo?unique=4ed5973"
  },
  {
    id: 3,
    name: "Gadian",
    category: "AI",
    description: "AI-driven consumer engagement for manufacturers.",
    image: "https://media.licdn.com/dms/image/v2/D563DAQFxAqb6Eu4ehA/image-scale_191_1128/B56Zs65BHZJsAg-/0/1766219585065/gadian_global_cover?e=1770325200&v=beta&t=KLcBUC0ZrZcnXJwi45e6-x9-v6Cs_87XQ77M1sz_Vh4"
  }
];

const FeaturedStartups: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-white dark:bg-black/20" id="portfolio">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="serif-text text-4xl md:text-5xl mb-6">Spotlighted Startups</h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              We look for founders building moonshot companies and products for Africa.
            </p>
          </div>
          <button className="text-sm font-bold uppercase tracking-widest border-b-2 border-black dark:border-white pb-1 hover:opacity-70 transition-opacity">
          <a href="https://nextcapital.substack.com/archive?sort=new">
            View Portfolio
          </a>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STARTUPS.map((startup) => (
            <div key={startup.id} className="group cursor-pointer">
              <div className="aspect-[16/10] overflow-hidden rounded-sm mb-6 bg-gray-100 dark:bg-zinc-800">
                <img 
                  src={startup.image} 
                  alt={startup.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary/50 dark:text-white/50 bg-gray-100 dark:bg-white/10 px-2 py-0.5 rounded">
                  {startup.category}
                </span>
              </div>
              <h3 className="serif-text text-2xl mb-3 group-hover:underline">{startup.name}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                {startup.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedStartups;

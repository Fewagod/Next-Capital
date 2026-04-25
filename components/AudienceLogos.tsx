
import React from 'react';

const LOGOS = [
  { name: 'Google', url: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' },
  { name: 'Endeavor', url: 'https://upload.wikimedia.org/wikipedia/commons/4/4b/Endeavor_Logo.svg' },
  { name: 'Flutterwave', url: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Flutterwave_Logo.svg' },
  { name: 'Seedstars', url: 'https://upload.wikimedia.org/wikipedia/en/3/3b/Seedstars_logo.png' },
  { name: 'Global Ventures', url: 'https://media.licdn.com/dms/image/v2/C4D0BAQFn_B6K_0W3Ww/company-logo_200_200/company-logo_200_200/0/1630510619213?e=2147483647&v=beta&t=7I_U9fS3y-YqC0G0G9OqP6-YwJ3qO-YwJ3qO-YwJ3qO' },
  { name: 'Norrsken', url: 'https://media.licdn.com/dms/image/v2/C4E0BAQG0l7D9l6y6QA/company-logo_200_200/company-logo_200_200/0/1630650917631?e=2147483647&v=beta&t=9A-Y_U9fS3y-YqC0G0G9OqP6-YwJ3qO-YwJ3qO-YwJ3qO' },
  { name: 'Breega', url: 'https://media.licdn.com/dms/image/v2/C4D0BAQG0l7D9l6y6QA/company-logo_200_200/company-logo_200_200/0/1630650917631?e=2147483647&v=beta&t=9A-Y_U9fS3y-YqC0G0G9OqP6-YwJ3qO-YwJ3qO-YwJ3qO' },
  { name: 'Launch Africa', url: 'https://media.licdn.com/dms/image/v2/C4D0BAQG0l7D9l6y6QA/company-logo_200_200/company-logo_200_200/0/1630650917631?e=2147483647&v=beta&t=9A-Y_U9fS3y-YqC0G0G9OqP6-YwJ3qO-YwJ3qO-YwJ3qO' },
];

const AudienceLogos: React.FC = () => {
  return (
    <div className="w-full py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <p className="text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-[0.3em] text-center">
          Reach investors, operators, and key decision makers at 100+ companies globally
        </p>
      </div>
      
      <div className="relative flex overflow-hidden group">
        <div className="flex animate-infinite-scroll whitespace-nowrap items-center hover:[animation-play-state:paused]">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-16 md:gap-24 px-8 md:px-12">
              {/* Replace these with descriptive placeholder logos or actual brand URLs */}
              <LogoItem name="EBANX" />
              <LogoItem name="ImaliPay" />
              <LogoItem name="Yoco" />
              <LogoItem name="Breega" />
              <LogoItem name="Norrsken" />
              <LogoItem name="Launch Africa" />
              <LogoItem name="CV VC" />
              <LogoItem name="Seedstars" />
              <LogoItem name="Inovexus" />
              <LogoItem name="Everywhere" />
              <LogoItem name="Uncovered Fund" />
              <LogoItem name="Carthona" />
              <LogoItem name="Delta 40" />
              <LogoItem name="Flutterwave" />
              <LogoItem name="Global Ventures" />
              <LogoItem name="Endeavor" />
              <LogoItem name="Google" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const LogoItem: React.FC<{ name: string }> = ({ name }) => (
  <span className="text-xl md:text-2xl font-bold text-gray-300 dark:text-gray-700 hover:text-black dark:hover:text-white transition-colors cursor-default select-none tracking-tighter italic">
    {name}
  </span>
);

export default AudienceLogos;

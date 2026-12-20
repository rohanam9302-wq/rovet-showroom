import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 border-t border-[#F4F1ED]/10 bg-[#050505]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rotate-45 bg-[#1E78FF]" />
            <span className="font-display text-lg font-bold tracking-[0.28em] text-[#F4F1ED]">
              ROVET
            </span>
          </div>
          <p className="mt-2 font-mono text-[10px] tracking-[0.22em] text-[#999999]">
            THE FUTURE OF FOOTWEAR.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-[11px] tracking-[0.2em] text-[#999999]">
          <Link to="/" className="transition hover:text-[#F4F1ED]">
            HOME
          </Link>
          <Link to="/showroom" className="transition hover:text-[#F4F1ED]">
            SHOWROOM
          </Link>
          <Link to="/brands" className="transition hover:text-[#F4F1ED]">
            BRANDS
          </Link>
          <Link to="/about" className="transition hover:text-[#F4F1ED]">
            DISCOVER
          </Link>
        </div>

        <p className="font-mono text-[10px] tracking-[0.14em] text-[#999999]/75">
          DEMO SHOWROOM · ALL PRICES IN INR
        </p>
      </div>
    </footer>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Box, Layers, ShieldCheck } from 'lucide-react';
import { ParticleFieldBg } from '../components/common/ParticleFieldBg';
import { HologramShoeImage } from '../components/common/HologramShoeImage';

const PILLARS = [
  {
    icon: Box,
    title: 'Spatial Inspection',
    desc: 'Every silhouette is staged inside an interactive dark-field chamber with real-time lighting, camera angles, and tactile rotation.',
  },
  {
    icon: Layers,
    title: 'Curated Houses',
    desc: 'Ten defining global and Indian labels—from Nike and Asics to Comet and The Souled Store—distilled into a unified obsidian aesthetic.',
  },
  {
    icon: ShieldCheck,
    title: 'Vault Precision',
    desc: 'Transparent specifications, exact UK sizing, INR pricing, and persistent local shopping bag management without retail clutter.',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#090909] pt-28 pb-24 text-[#F4F1ED]">
      <ParticleFieldBg density={42} />
      <div className="pointer-events-none absolute inset-0 vignette-radial" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <p className="font-mono text-[10px] tracking-[0.28em] text-[#1E78FF]">
              DISCOVER ROVET
            </p>
            <h1 className="font-display text-4xl font-bold leading-[1.04] tracking-tight text-[#F4F1ED] sm:text-6xl">
              THE FUTURE OF{' '}
              <span className="text-[#1E78FF] text-glow-blue">FOOTWEAR.</span>
            </h1>
            <p className="max-w-lg text-sm leading-relaxed text-[#999999] sm:text-base">
              ROVET rejects the flat scrolling grid of conventional sneaker retail. Built as a
              futuristic 3D holographic showroom, every silhouette floats in obsidian silence—lit
              strictly in cobalt and ivory so texture, geometry, and craft command total focus.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/showroom"
                className="inline-flex items-center gap-2 rounded-full bg-[#1E78FF] px-7 py-3.5 font-mono text-xs font-semibold tracking-[0.2em] text-[#F4F1ED] transition hover:bg-[#0B3FA8]"
              >
                ENTER SHOWROOM
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/brands"
                className="inline-flex items-center gap-2 rounded-full border border-[#F4F1ED]/20 px-7 py-3.5 font-mono text-xs tracking-[0.2em] text-[#F4F1ED] transition hover:border-[#1E78FF] hover:text-[#1E78FF]"
              >
                EXPLORE BRANDS
              </Link>
            </div>
          </div>

          <div className="relative flex h-[340px] items-center justify-center sm:h-[420px] lg:col-span-6">
            <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#1E78FF]/22 blur-[110px]" />
            <div
              className="pointer-events-none absolute bottom-10 h-28 w-[76%] rounded-full border border-[#1E78FF]/55 animate-pulse-ring"
              style={{ transform: 'rotateX(72deg)' }}
            />
            <HologramShoeImage
              src="/images/sneaker-asics.jpg"
              alt="ROVET Holographic Architecture"
              className="relative z-10 max-h-[90%] max-w-[90%] animate-float-slow drop-shadow-[0_28px_45px_rgba(0,0,0,0.9)]"
            />
          </div>
        </div>

        <div className="mt-24 grid gap-6 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="holo-panel rounded-2xl p-7 transition hover:border-[#1E78FF]/55"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#1E78FF]/40 bg-[#1E78FF]/12">
                  <Icon className="h-5 w-5 text-[#1E78FF]" />
                </div>
                <h2 className="font-display text-xl font-semibold text-[#F4F1ED]">
                  {pillar.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#999999]">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function App() {
  return (
    <div id="maintenance-page" className="relative flex h-screen w-full flex-col justify-between overflow-hidden bg-black p-8 font-sans text-white md:p-16">
      {/* Background Graphic Element */}
      <div className="pointer-events-none absolute top-0 right-0 z-0 opacity-5 select-none">
        <span className="text-[30rem] font-black leading-none tracking-tighter lg:text-[50rem]">
          F
        </span>
      </div>

      {/* Top Navigation / Status Row */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="z-10 flex flex-col justify-between gap-6 md:flex-row md:items-start"
      >
        <div className="flex flex-col gap-1">
          <h1 className="font-serif text-5xl italic tracking-tighter">
            fidge.
          </h1>
        </div>
        <div className="text-left md:text-right">
          <span className="mb-2 block text-[10px] font-medium tracking-widest text-zinc-500 uppercase">
            Current Status
          </span>
          <div className="flex items-center gap-3 md:justify-end">
            <motion.div 
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="h-2 w-2 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.5)]" 
            />
            <span className="font-mono text-xs tracking-tighter text-zinc-300">
              OFFLINE / OPTIMIZING CORE
            </span>
          </div>
        </div>
      </motion.header>

      {/* Main Hero Section */}
      <main className="z-10 flex flex-col">
        <div className="relative">
          <motion.h2 
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-[6rem] font-black leading-[0.8] tracking-tighter uppercase sm:text-[10rem] md:text-[12rem] lg:text-[16rem]"
          >
            Maint-
          </motion.h2>
          <motion.h2 
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="pl-24 text-[6rem] font-black leading-[0.8] tracking-tighter uppercase sm:text-[10rem] md:text-[12rem] lg:text-[16rem]"
          >
            enance
          </motion.h2>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="absolute top-1/2 left-[10%] mt-8 -translate-y-1/2 md:left-1/4"
          >
            <p className="max-w-md border-l border-zinc-700 bg-black/60 px-6 py-6 font-serif text-lg italic text-zinc-400 backdrop-blur-md md:text-2xl">
              we are currently upgrading our servers, we will be back soon
            </p>
          </motion.div>
        </div>
      </main>

      {/* Bottom Details Section */}
      <footer className="z-10 grid grid-cols-1 gap-12 border-t border-zinc-900 pt-12 md:grid-cols-12 md:gap-8 md:items-end">
        <div className="col-span-full md:col-span-4">
          <span className="mb-4 block text-[10px] font-semibold tracking-widest text-zinc-500 uppercase">
            Estimated Reset
          </span>
          <div className="flex items-baseline gap-3 text-5xl font-light tracking-tighter md:text-6xl">
            02<span className="text-xs tracking-[0.3em] text-zinc-600 uppercase">Hours</span>
            45<span className="text-xs tracking-[0.3em] text-zinc-600 uppercase">Mins</span>
          </div>
        </div>
        
        <div className="col-span-full md:col-span-5" />

        <div className="col-span-full flex flex-col md:col-span-3 md:items-end md:text-right">
          <div className="flex flex-col gap-2 text-xs font-medium tracking-tight">
            <a 
              href="https://x.com/Fidgedotapp" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-zinc-300 transition-colors hover:text-white"
            >
              fidgedotapp
            </a>
          </div>
        </div>
      </footer>

      {/* Edge Accent */}
      <div className="absolute bottom-0 left-0 h-1 w-full bg-linear-to-r from-transparent via-zinc-800 to-transparent" />
    </div>
  );
}



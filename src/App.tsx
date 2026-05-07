import { motion } from "motion/react";
import { Timer, Twitter, Globe, ArrowRight } from "lucide-react";

export default function App() {
  return (
    <div id="maintenance-page" className="relative flex min-h-svh w-full flex-col justify-between overflow-hidden bg-black p-6 font-sans text-white md:p-16">
      {/* Background Graphic Element */}
      <div className="pointer-events-none absolute top-[-5%] right-[-10%] z-0 opacity-[0.03] select-none">
        <span className="text-[30rem] font-black leading-none tracking-tighter lg:text-[60rem]">
          F
        </span>
      </div>

      {/* Top Navigation / Status Row */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="z-10 flex flex-col justify-between gap-8 md:flex-row md:items-start"
      >
        <div className="flex flex-col gap-1">
          <h1 className="font-serif text-4xl italic tracking-tighter md:text-5xl">
            fidge.
          </h1>
        </div>
        <div className="flex flex-col text-left md:text-right">
          <span className="mb-2 block text-[10px] font-semibold tracking-[0.2em] text-zinc-500 uppercase">
            System Status
          </span>
          <div className="flex items-center gap-3 md:justify-end">
            <motion.div 
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [1, 0.5, 1] 
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="h-2 w-2 rounded-full bg-orange-500 shadow-[0_0_12px_rgba(249,115,22,0.8)]" 
            />
            <span className="font-mono text-[10px] tracking-widest text-zinc-300 uppercase">
              Optimizing Core
            </span>
          </div>
        </div>
      </motion.header>

      {/* Main Hero Section */}
      <main className="z-10 flex flex-col py-12 md:py-0">
        <div className="relative">
          <div className="flex flex-col">
            <motion.h2 
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(4rem,18vw,14rem)] font-black leading-[0.85] tracking-tighter uppercase"
            >
              Maint-
            </motion.h2>
            <motion.h2 
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="self-end text-[clamp(4rem,18vw,14rem)] font-black leading-[0.85] tracking-tighter uppercase md:pr-24"
            >
              enance
            </motion.h2>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-8 max-w-lg border-l-2 border-orange-500/30 bg-zinc-900/40 p-6 backdrop-blur-xl md:absolute md:top-1/2 md:left-1/4 md:mt-0 md:-translate-y-1/2"
          >
            <p className="font-serif text-lg italic leading-relaxed text-zinc-400 md:text-2xl">
              We are currently upgrading our architecture to provide a seamless experience. 
              <span className="mt-4 block text-sm font-sans not-italic tracking-tight text-zinc-500">
                Fidge will be back online shortly.
              </span>
            </p>
          </motion.div>
        </div>
      </main>

      {/* Bottom Details Section */}
      <footer className="z-10 grid grid-cols-1 gap-10 border-t border-zinc-900 pt-10 md:grid-cols-12 md:gap-8 md:items-end">
        <div className="col-span-full md:col-span-5">
          <div className="flex items-center gap-2 mb-4">
            <Timer size={14} className="text-zinc-500" />
            <span className="text-[10px] font-semibold tracking-[0.2em] text-zinc-500 uppercase">
              Estimated Downtime
            </span>
          </div>
          <div className="flex items-baseline gap-4 text-4xl font-light tracking-tighter md:text-6xl">
            <div className="flex flex-col">
              <span className="leading-none">02</span>
              <span className="text-[10px] font-bold tracking-widest text-zinc-600 uppercase mt-1">Hours</span>
            </div>
            <span className="text-zinc-800 self-center mb-4">:</span>
            <div className="flex flex-col">
              <span className="leading-none">45</span>
              <span className="text-[10px] font-bold tracking-widest text-zinc-600 uppercase mt-1">Mins</span>
            </div>
          </div>
        </div>
        
        <div className="hidden md:col-span-4 md:block" />

        <div className="col-span-full flex flex-col gap-6 md:col-span-3 md:items-end md:text-right">
          <div className="flex flex-col gap-4">
            <a 
              href="https://x.com/Fidgedotapp" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group flex items-center gap-3 text-xs font-medium tracking-widest text-zinc-500 transition-colors hover:text-white uppercase md:justify-end"
            >
              <Twitter size={16} className="text-zinc-600 group-hover:text-orange-500 transition-colors" />
              fidgedotapp
            </a>
            <a 
              href="#" 
              className="group flex items-center gap-3 text-xs font-medium tracking-widest text-zinc-500 transition-colors hover:text-white uppercase md:justify-end"
            >
              <Globe size={16} className="text-zinc-600 group-hover:text-orange-500 transition-colors" />
              System Status
              <ArrowRight size={12} className="opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
            </a>
          </div>
        </div>
      </footer>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 h-[1px] w-full bg-gradient-to-r from-transparent via-orange-500/20 to-transparent" />
      <div className="absolute top-0 left-0 h-full w-[1px] bg-gradient-to-b from-transparent via-zinc-800/50 to-transparent" />
    </div>
  );
}



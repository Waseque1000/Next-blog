"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { ads } from "@/data/mockData";
import { ExternalLink, Info } from "lucide-react";

export default function AdCarousel() {
  const [currentAd, setCurrentAd] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentAd((prev) => (prev + 1) % ads.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const ad = ads[currentAd];

  const variants = {
    fade: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 }
    },
    slide: {
      initial: { x: 100, opacity: 0 },
      animate: { x: 0, opacity: 1 },
      exit: { x: -100, opacity: 0 }
    },
    zoom: {
      initial: { scale: 0.8, opacity: 0 },
      animate: { scale: 1, opacity: 1 },
      exit: { scale: 1.2, opacity: 0 }
    }
  };

  const selectedVariant = variants[ad.animationType] || variants.fade;

  return (
    <div className="relative w-full max-w-5xl mx-auto h-[120px] md:h-[200px] mb-16 rounded-3xl overflow-hidden glass border border-slate-200  shadow-xl">
      <div className="absolute top-2 right-2 z-10">
        <span className="text-[8px] font-bold uppercase tracking-widest text-slate-400 flex items-center bg-white/50  px-2 py-1 rounded-full">
          Sponsored <Info size={10} className="ml-1" />
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={ad.id}
          initial={selectedVariant.initial}
          animate={selectedVariant.animate}
          exit={selectedVariant.exit}
          transition={{ duration: ad.duration, delay: ad.delay }}
          className="absolute inset-0 flex items-center p-6 md:p-10"
        >
          <div className="flex-1 space-y-2 md:space-y-4">
            <h4 className="text-xl md:text-3xl font-black text-black ">
              {ad.title}
            </h4>
            <p className="text-sm md:text-lg text-slate-500 line-clamp-1 md:line-clamp-2">
              {ad.description}
            </p>
            <button className="flex items-center space-x-2 text-sm font-bold text-black  uppercase tracking-widest hover:opacity-50 transition-opacity">
              <span>{ad.cta}</span>
              <ExternalLink size={16} />
            </button>
          </div>
          <div className="hidden md:block w-1/3 aspect-video rounded-2xl overflow-hidden shadow-2xl ml-8">
            <img src={ad.image} alt="Ad" className="w-full h-full object-cover" />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

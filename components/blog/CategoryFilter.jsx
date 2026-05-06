"use client";

import { motion } from "framer-motion";
import { categories } from "@/data/mockData";
import { cn } from "@/lib/utils";

export default function CategoryFilter({ activeCategory, setActiveCategory }) {
  const allCategories = ["All", ...categories];

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
      {allCategories.map((category) => (
        <button
          key={category}
          onClick={() => setActiveCategory(category)}
          className={cn(
            "relative px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300",
            activeCategory === category
              ? "text-white "
              : "bg-white  text-slate-500 hover:opacity-50 border border-slate-200 "
          )}
        >
          {activeCategory === category && (
            <motion.div
              layoutId="activeCategory"
              className="absolute inset-0 bg-black  rounded-full"
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            />
          )}
          <span className="relative z-10">{category}</span>
        </button>
      ))}
    </div>
  );
}

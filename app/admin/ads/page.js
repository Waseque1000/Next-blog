"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ads } from "@/data/mockData";
import { 
  Play, 
  Settings2, 
  Trash2, 
  Plus, 
  ExternalLink,
  Zap,
  Clock,
  Layout
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdsManager() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Advertisement Manager</h1>
          <p className="text-slate-500">Control your ad campaigns, animations, and transitions.</p>
        </div>
        <button className="bg-black text-white px-6 py-3 rounded-xl font-bold flex items-center space-x-2 hover:opacity-80 transition-all shadow-lg shadow-slate-900/25">
          <Plus size={20} />
          <span>New Campaign</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {ads.slice(0, 6).map((ad, i) => (
          <motion.div
            key={ad.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white  rounded-[32px] border border-slate-200  overflow-hidden group hover:shadow-xl transition-all"
          >
            <div className="relative aspect-video">
              <img src={ad.image} alt="" className="w-full h-full object-cover" />
              <div className="absolute top-4 right-4 bg-white/90  backdrop-blur-md p-2 rounded-lg text-black shadow-lg">
                <Play size={18} />
              </div>
              <div className="absolute bottom-4 left-4">
                <span className="bg-green-500 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                  Active
                </span>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div>
                <h3 className="font-bold text-lg mb-1">{ad.title}</h3>
                <p className="text-sm text-slate-500 line-clamp-1">{ad.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white  p-3 rounded-2xl">
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1 flex items-center">
                    <Zap size={10} className="mr-1" /> Animation
                  </p>
                  <p className="text-sm font-bold capitalize">{ad.animationType}</p>
                </div>
                <div className="bg-white  p-3 rounded-2xl">
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1 flex items-center">
                    <Clock size={10} className="mr-1" /> Duration
                  </p>
                  <p className="text-sm font-bold">{ad.duration}s</p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button className="flex-1 bg-slate-100  hover:bg-slate-200  p-3 rounded-xl transition-colors flex items-center justify-center space-x-2 text-sm font-bold">
                  <Settings2 size={16} />
                  <span>Configure</span>
                </button>
                <button className="p-3 bg-red-50  text-red-600 rounded-xl hover:bg-red-100 transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

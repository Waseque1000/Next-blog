"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Clock, Heart, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function PostCard({ post, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group relative flex flex-col h-full bg-white  rounded-3xl overflow-hidden border border-slate-100  transition-all hover:shadow-[0_20px_50px_rgba(99,102,241,0.15)] "
    >
      {/* Category Badge */}
      <div className="absolute top-4 left-4 z-10">
        <span className="bg-black/90 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
          {post.category}
        </span>
      </div>

      {/* Image Container */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-grow p-6">
        <div className="flex items-center space-x-3 mb-4">
          <img src={post.author.avatar} alt={post.author.name} className="w-5 h-5 rounded-full grayscale" />
          <span className="text-xs font-semibold text-slate-500">{post.author.name}</span>
        </div>

        <Link href={`/blog/${post.id}`}>
          <h3 className="text-xl font-bold mb-3 line-clamp-2 hover:opacity-70 transition-opacity leading-tight">
            {post.title}
          </h3>
        </Link>
        
        <p className="text-sm text-slate-400 line-clamp-2 mb-6 flex-grow">
          {post.excerpt}
        </p>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center space-x-4 text-xs font-medium text-slate-400">
            <span className="flex items-center space-x-1">
              <Clock size={14} />
              <span>{post.readTime}</span>
            </span>
          </div>
          
          <Link 
            href={`/blog/${post.id}`}
            className="flex items-center space-x-1 text-xs font-bold text-black uppercase tracking-widest group/btn"
          >
            <span>Read</span>
            <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

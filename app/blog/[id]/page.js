"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { motion, useScroll, useSpring } from "framer-motion";
import { posts } from "@/data/mockData";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Clock, Calendar, User, Heart, Share2, ChevronRight, Copy, Check, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export default function BlogPost() {
  const { id } = useParams();
  const post = posts.find((p) => p.id === parseInt(id)) || posts[0];
  const [isLiked, setIsLiked] = useState(false);
  const [copied, setCopied] = useState(false);
  const { scrollYProgress } = useScroll();
  
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sections = [
    { id: "introduction", title: "Introduction" },
    { id: "core-pillars", title: "The Core Pillars" },
    { id: "case-studies", title: "Case Studies" },
    { id: "conclusion", title: "Conclusion" }
  ];

  return (
    <main className="min-h-screen bg-white  transition-colors duration-500">
      <Navbar />
      
      {/* Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-black z-[60] origin-left"
        style={{ scaleX }}
      />

      <article className="pt-32 pb-20">
        <header className="container mx-auto px-6 max-w-4xl mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center space-x-2 text-black font-bold uppercase tracking-widest text-xs mb-6"
          >
            <span>{post.category}</span>
            <ChevronRight size={14} />
            <span className="text-slate-400">{post.readTime}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black mb-8 leading-tight"
          >
            {post.title}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap items-center gap-6 py-8 border-y border-slate-100 "
          >
            <div className="flex items-center space-x-3">
              <img src={post.author.avatar} alt={post.author.name} className="w-10 h-10 rounded-full" />
              <div>
                <p className="text-sm font-bold">{post.author.name}</p>
                <p className="text-xs text-slate-500">{post.author.role}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 text-slate-400 text-sm">
              <span className="flex items-center space-x-1"><Calendar size={16} /> <span>{post.date}</span></span>
              <span className="flex items-center space-x-1"><Clock size={16} /> <span>{post.readTime}</span></span>
            </div>
          </motion.div>
        </header>

        {/* Hero Image */}
        <div className="container mx-auto px-6 max-w-6xl mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[21/9] rounded-[40px] overflow-hidden shadow-2xl"
          >
            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          </motion.div>
        </div>

        <div className="container mx-auto px-6 max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Sidebar / TOC */}
          <aside className="lg:col-span-3 hidden lg:block sticky top-32 h-fit">
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6">Contents</h4>
            <nav className="flex flex-col space-y-4">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="text-sm font-medium text-slate-500 hover:text-black transition-colors border-l-2 border-transparent hover:border-black pl-4"
                >
                  {section.title}
                </a>
              ))}
            </nav>

            <div className="mt-12 pt-8 border-t border-slate-100 ">
              <div className="flex items-center space-x-4">
                <motion.button
                  whileTap={{ scale: 0.8 }}
                  onClick={() => setIsLiked(!isLiked)}
                  className={cn(
                    "p-3 rounded-full border transition-all",
                    isLiked ? "bg-white border-slate-200 text-black" : "bg-white  border-slate-200  text-slate-400 hover:text-black hover:border-slate-200"
                  )}
                >
                  <Heart size={20} fill={isLiked ? "currentColor" : "none"} />
                </motion.button>
                <button 
                  onClick={handleCopy}
                  className="p-3 rounded-full bg-white  border border-slate-200  text-slate-400 hover:text-black hover:border-indigo-200 transition-all"
                >
                  {copied ? <Check size={20} className="text-green-500" /> : <Copy size={20} />}
                </button>
                <button className="p-3 rounded-full bg-white  border border-slate-200  text-slate-400 hover:text-black hover:border-indigo-200 transition-all">
                  <Share2 size={20} />
                </button>
              </div>
              <p className="mt-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Share this story</p>
            </div>
          </aside>

          {/* Article Content */}
          <div className="lg:col-span-6">
            <div 
              className="prose prose-lg  prose-slate max-w-none 
                prose-headings:font-black prose-headings:tracking-tight 
                prose-p:text-slate-600  prose-p:leading-relaxed
                prose-img:rounded-3xl prose-img:shadow-xl
                prose-blockquote:border-l-4 prose-blockquote:border-black prose-blockquote:bg-white  prose-blockquote:p-6 prose-blockquote:rounded-r-2xl prose-blockquote:italic"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
            
            <div className="mt-16 pt-16 border-t border-slate-100  flex flex-wrap gap-2">
              {post.tags.map(tag => (
                <span key={tag} className="px-4 py-2 bg-white  rounded-full text-xs font-bold text-slate-500">#{tag}</span>
              ))}
            </div>
          </div>

          {/* Right Sidebar - Related / Ads */}
          <aside className="lg:col-span-3">
            <div className="sticky top-32 space-y-8">
              <div className="bg-black rounded-[32px] p-8 text-white relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-150 transition-transform duration-700">
                  <Sparkles size={100} />
                </div>
                <h4 className="text-xl font-bold mb-4 relative z-10">Get the best of BlogFlow in your inbox.</h4>
                <p className="text-slate-100 text-sm mb-6 relative z-10">No spam, just pure inspiration once a week.</p>
                <input type="email" placeholder="Email" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm placeholder:text-indigo-200 focus:outline-none mb-3" />
                <button className="w-full bg-white text-black py-3 rounded-xl font-bold hover:bg-white transition-colors">Subscribe</button>
              </div>
              
              <div className="glass rounded-[32px] p-6 border border-slate-100 ">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Advertisement</p>
                <img src="https://picsum.photos/seed/sidead/400/500" alt="Ad" className="w-full h-auto rounded-2xl mb-4" />
                <p className="font-bold text-sm">Next Gen Designer Course</p>
                <p className="text-xs text-slate-500 mt-1">Limited time offer: 50% OFF</p>
              </div>
            </div>
          </aside>
        </div>
      </article>

      <Footer />
    </main>
  );
}

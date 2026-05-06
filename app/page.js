"use client";

import { useState, useEffect } from "react";
import Hero from "@/components/home/Hero";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PostCard from "@/components/blog/PostCard";
import CategoryFilter from "@/components/blog/CategoryFilter";
import AdCarousel from "@/components/ads/AdCarousel";
import { PostCardSkeleton } from "@/components/ui/Skeleton";
import { posts } from "@/data/mockData";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const filteredPosts = activeCategory === "All" 
    ? posts 
    : posts.filter(post => post.category === activeCategory);

  const featuredPosts = posts.slice(0, 3);
  const regularPosts = filteredPosts.slice(3);

  return (
    <main className="min-h-screen bg-white  transition-colors duration-500">
      <Navbar />
      
      <Hero />

      <div className="container mx-auto px-6 py-20">
        <AdCarousel />

        <div id="trending" className="mb-20">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-4xl font-black mb-4">Featured Stories</h2>
              <div className="h-1.5 w-20 bg-black  rounded-full" />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {loading 
              ? Array.from({ length: 3 }).map((_, i) => <PostCardSkeleton key={i} />)
              : featuredPosts.map((post, i) => (
                <PostCard key={post.id} post={post} index={i} />
              ))
            }
          </div>
        </div>

        <div id="categories" className="mb-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">Explore by Category</h2>
            <p className="text-slate-500 ">Discover content tailored to your interests</p>
          </div>
          
          <CategoryFilter 
            activeCategory={activeCategory} 
            setActiveCategory={setActiveCategory} 
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {loading 
              ? Array.from({ length: 6 }).map((_, i) => <PostCardSkeleton key={i} />)
              : regularPosts.map((post, i) => (
                <motion.div
                  key={post.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                >
                  <PostCard post={post} index={i % 6} />
                </motion.div>
              ))
            }
          </AnimatePresence>
        </div>

        {regularPosts.length === 0 && (
          <div className="text-center py-20">
            <h3 className="text-2xl font-bold text-slate-400">No posts found in this category.</h3>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}

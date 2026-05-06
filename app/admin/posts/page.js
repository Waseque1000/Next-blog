"use client";

import { motion } from "framer-motion";
import { Plus, Search, Filter, MoreVertical, Edit3, Trash2, Eye } from "lucide-react";
import { posts } from "@/data/mockData";
import { cn } from "@/lib/utils";

export default function PostsPage() {
  return (
    <div className="space-y-8 pb-20">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black mb-2">Posts</h1>
          <p className="text-slate-500">Manage, edit, and publish your content.</p>
        </div>
        <button className="flex items-center space-x-2 bg-black text-white px-8 py-4 rounded-2xl font-bold hover:opacity-80 transition-all shadow-xl">
          <Plus size={20} />
          <span>Create New Post</span>
        </button>
      </header>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search posts..." 
            className="w-full bg-white border border-slate-100 rounded-2xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-black transition-all"
          />
        </div>
        <button className="flex items-center space-x-2 px-6 py-4 bg-white border border-slate-100 rounded-2xl font-bold hover:bg-slate-50 transition-all">
          <Filter size={18} />
          <span>Filters</span>
        </button>
      </div>

      {/* Posts Table */}
      <div className="bg-white border border-slate-100 rounded-[40px] overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-slate-500">Post</th>
                <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-slate-500">Category</th>
                <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-slate-500">Status</th>
                <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-slate-500">Views</th>
                <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-slate-500 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {posts.slice(0, 8).map((post, i) => (
                <motion.tr 
                  key={post.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="hover:bg-slate-50/50 transition-colors group"
                >
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-4">
                      <img src={post.image} className="w-12 h-12 rounded-xl object-cover" alt="" />
                      <div>
                        <p className="font-bold text-sm line-clamp-1">{post.title}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{post.date}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-xs font-bold px-3 py-1 bg-slate-100 rounded-full">{post.category}</span>
                  </td>
                  <td className="px-8 py-6">
                    <span className="flex items-center text-xs font-bold text-emerald-600">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full mr-2" />
                      Published
                    </span>
                  </td>
                  <td className="px-8 py-6 font-bold text-sm">
                    {Math.floor(Math.random() * 50)}K
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button className="p-2 hover:bg-slate-100 rounded-lg transition-all text-slate-400 hover:text-black">
                        <Edit3 size={18} />
                      </button>
                      <button className="p-2 hover:bg-rose-50 rounded-lg transition-all text-slate-400 hover:text-rose-600">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

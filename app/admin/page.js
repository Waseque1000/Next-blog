"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { posts } from "@/data/mockData";
import { 
  TrendingUp, 
  Eye, 
  MessageSquare, 
  ThumbsUp, 
  Plus, 
  MoreVertical, 
  Edit3, 
  Trash2, 
  X,
  CheckCircle2
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminDashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const stats = [
    { label: "Total Views", value: "2.4M", change: "+12.5%", icon: Eye, color: "bg-black" },
    { label: "Subscribers", value: "85.2K", change: "+5.2%", icon: TrendingUp, color: "bg-slate-900" },
    { label: "Total Likes", value: "156.4K", change: "+8.1%", icon: ThumbsUp, color: "bg-black" },
    { label: "Comments", value: "12.8K", change: "+2.4%", icon: MessageSquare, color: "bg-black" },
  ];

  const handleAddPost = (e) => {
    e.preventDefault();
    setIsModalOpen(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:row items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Dashboard Overview</h1>
          <p className="text-slate-500">Welcome back, Alex. Here's what's happening today.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-black text-white px-6 py-3 rounded-xl font-bold flex items-center space-x-2 hover:opacity-80 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-slate-900/25"
        >
          <Plus size={20} />
          <span>Create New Post</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white  p-6 rounded-3xl border border-slate-200  shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={cn("p-3 rounded-2xl text-white shadow-lg", stat.color)}>
                <stat.icon size={24} />
              </div>
              <span className="text-xs font-bold text-green-500 bg-green-50  px-2 py-1 rounded-lg">
                {stat.change}
              </span>
            </div>
            <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
            <h3 className="text-3xl font-black mt-1">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      {/* Content Table */}
      <div className="bg-white  rounded-[32px] border border-slate-200  overflow-hidden shadow-sm">
        <div className="p-8 border-b border-slate-100  flex items-center justify-between">
          <h2 className="text-xl font-bold">Recent Posts</h2>
          <button className="text-sm font-bold text-black">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white  text-[10px] font-black uppercase tracking-widest text-slate-400">
                <th className="px-8 py-4">Title</th>
                <th className="px-8 py-4">Category</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4">Engagement</th>
                <th className="px-8 py-4">Date</th>
                <th className="px-8 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 ">
              {posts.slice(0, 6).map((post, i) => (
                <motion.tr 
                  key={post.id}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="group hover:bg-white  transition-colors"
                >
                  <td className="px-8 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                        <img src={post.image} alt="" className="w-full h-full object-cover" />
                      </div>
                      <span className="text-sm font-bold line-clamp-1">{post.title}</span>
                    </div>
                  </td>
                  <td className="px-8 py-4">
                    <span className="text-xs font-semibold px-3 py-1 bg-white  text-black rounded-full">
                      {post.category}
                    </span>
                  </td>
                  <td className="px-8 py-4">
                    <span className="flex items-center space-x-1.5 text-xs font-bold text-green-500">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      <span>Published</span>
                    </span>
                  </td>
                  <td className="px-8 py-4">
                    <div className="flex items-center space-x-4 text-xs text-slate-500">
                      <span className="flex items-center space-x-1"><Eye size={14} /> <span>{(post.likes * 12).toLocaleString()}</span></span>
                      <span className="flex items-center space-x-1"><ThumbsUp size={14} /> <span>{post.likes}</span></span>
                    </div>
                  </td>
                  <td className="px-8 py-4 text-xs text-slate-500">{post.date}</td>
                  <td className="px-8 py-4">
                    <div className="flex items-center justify-center space-x-2">
                      <button className="p-2 hover:bg-white  text-slate-400 hover:text-black rounded-lg transition-all">
                        <Edit3 size={18} />
                      </button>
                      <button className="p-2 hover:bg-red-50  text-slate-400 hover:text-red-600 rounded-lg transition-all">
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

      {/* Create Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-white  rounded-[40px] shadow-2xl z-[101] overflow-hidden"
            >
              <div className="p-8 border-b border-slate-100  flex items-center justify-between">
                <h2 className="text-2xl font-black">Create New Post</h2>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100  rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>
              <form onSubmit={handleAddPost} className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400">Post Title</label>
                  <input type="text" placeholder="Enter a catchy title..." className="w-full bg-white  border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-slate-900 transition-all" required />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400">Category</label>
                    <select className="w-full bg-white  border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-slate-900 transition-all appearance-none">
                      <option>Technology</option>
                      <option>Design</option>
                      <option>Lifestyle</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400">Read Time</label>
                    <input type="text" placeholder="e.g. 5 min" className="w-full bg-white  border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-slate-900 transition-all" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400">Excerpt</label>
                  <textarea rows="3" placeholder="Brief summary of your post..." className="w-full bg-white  border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-slate-900 transition-all resize-none"></textarea>
                </div>
                <div className="pt-4 flex space-x-4">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-8 py-4 rounded-2xl font-bold text-slate-500 hover:bg-slate-100  transition-all">Cancel</button>
                  <button type="submit" className="flex-1 bg-black text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-slate-900/25 hover:opacity-80 transition-all">Publish Post</button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed bottom-10 right-10 z-[200] bg-white  border border-green-500 shadow-2xl shadow-green-500/10 rounded-2xl p-4 flex items-center space-x-4 pr-12"
          >
            <div className="bg-green-500 p-2 rounded-xl text-white">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <h4 className="font-bold text-sm">Success!</h4>
              <p className="text-xs text-slate-500">Your post has been published successfully.</p>
            </div>
            <button onClick={() => setShowToast(false)} className="absolute top-2 right-2 text-slate-400">
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

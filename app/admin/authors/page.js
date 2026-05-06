"use client";

import { motion } from "framer-motion";
import { Plus, Mail, MoreHorizontal, Shield, MessageSquare, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AuthorsPage() {
  const authors = [
    { name: "Alex Rivera", role: "Editor-in-Chief", avatar: "https://i.pravatar.cc/150?u=alex", posts: 142, status: "Active" },
    { name: "Sarah Chen", role: "Senior Writer", avatar: "https://i.pravatar.cc/150?u=sarah", posts: 89, status: "Active" },
    { name: "Marcus Thorne", role: "UI/UX Specialist", avatar: "https://i.pravatar.cc/150?u=marcus", posts: 64, status: "Away" },
    { name: "Elena Gilbert", role: "Frontend Developer", avatar: "https://i.pravatar.cc/150?u=elena", posts: 31, status: "Active" },
  ];

  return (
    <div className="space-y-10 pb-20">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black mb-2">Authors</h1>
          <p className="text-slate-500">Manage your team of content creators.</p>
        </div>
        <button className="flex items-center space-x-2 bg-black text-white px-8 py-4 rounded-2xl font-bold hover:opacity-80 transition-all shadow-xl">
          <Plus size={20} />
          <span>Invite Author</span>
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {authors.map((author, i) => (
          <motion.div
            key={author.name}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white border border-slate-100 rounded-[40px] p-8 shadow-sm hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between mb-8">
              <div className="relative">
                <img src={author.avatar} alt={author.name} className="w-20 h-20 rounded-[30px] object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                <div className={cn(
                  "absolute -bottom-1 -right-1 w-6 h-6 border-4 border-white rounded-full",
                  author.status === "Active" ? "bg-emerald-500" : "bg-amber-500"
                )} />
              </div>
              <button className="p-2 hover:bg-slate-50 rounded-xl transition-colors">
                <MoreHorizontal size={24} className="text-slate-400" />
              </button>
            </div>

            <div className="mb-8">
              <h3 className="text-2xl font-black">{author.name}</h3>
              <p className="text-sm text-slate-500 font-medium">{author.role}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-slate-50 p-4 rounded-2xl">
                <div className="flex items-center space-x-2 text-slate-400 mb-1">
                  <BookOpen size={14} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Articles</span>
                </div>
                <p className="text-xl font-black">{author.posts}</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl">
                <div className="flex items-center space-x-2 text-slate-400 mb-1">
                  <MessageSquare size={14} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Comments</span>
                </div>
                <p className="text-xl font-black">{Math.floor(author.posts * 12.5)}</p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button className="flex-1 bg-black text-white py-4 rounded-2xl font-bold text-sm hover:opacity-80 transition-all">
                View Profile
              </button>
              <button className="p-4 border border-slate-100 rounded-2xl hover:bg-slate-50 transition-all">
                <Mail size={20} className="text-slate-600" />
              </button>
            </div>
          </motion.div>
        ))}
        
        {/* Invite Card */}
        <button className="bg-white border-2 border-dashed border-slate-200 rounded-[40px] p-8 flex flex-col items-center justify-center space-y-4 hover:border-black transition-all group">
          <div className="p-4 bg-slate-50 rounded-2xl group-hover:bg-black group-hover:text-white transition-all">
            <Plus size={32} />
          </div>
          <p className="font-bold">Add New Team Member</p>
        </button>
      </div>
    </div>
  );
}

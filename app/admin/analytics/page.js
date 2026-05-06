"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, Eye, MousePointer2, ArrowUpRight, ArrowDownRight, BarChart3, PieChart, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AnalyticsPage() {
  const stats = [
    { label: "Total Page Views", value: "1,284,502", change: "+14.2%", trending: "up", icon: Eye },
    { label: "Unique Visitors", value: "452,108", change: "+8.4%", trending: "up", icon: Users },
    { label: "Avg. Session Duration", value: "4m 32s", change: "-2.1%", trending: "down", icon: Activity },
    { label: "Bounce Rate", value: "32.4%", change: "+1.2%", trending: "up", icon: MousePointer2 },
  ];

  const topPosts = [
    { title: "The Future of Minimalist Design", views: "45.2K", conversion: "12.4%", trend: "+5%" },
    { title: "Next.js 16: What's New?", views: "38.1K", conversion: "8.2%", trend: "+12%" },
    { title: "The Art of Digital Storytelling", views: "29.5K", conversion: "10.1%", trend: "-2%" },
    { title: "Building a Brand that Lasts", views: "22.8K", conversion: "7.5%", trend: "+8%" },
  ];

  return (
    <div className="space-y-10 pb-20">
      <header>
        <h1 className="text-4xl font-black mb-2">Analytics</h1>
        <p className="text-slate-500">Track your platform's performance and audience growth.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-8 bg-white border border-slate-100 rounded-[32px] shadow-sm hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-slate-50 rounded-2xl text-black">
                <stat.icon size={24} />
              </div>
              <div className={cn(
                "flex items-center text-xs font-bold px-2 py-1 rounded-full",
                stat.trending === "up" ? "text-emerald-600 bg-emerald-50" : "text-rose-600 bg-rose-50"
              )}>
                {stat.trending === "up" ? <ArrowUpRight size={14} className="mr-1" /> : <ArrowDownRight size={14} className="mr-1" />}
                {stat.change}
              </div>
            </div>
            <p className="text-sm font-medium text-slate-500 mb-1">{stat.label}</p>
            <p className="text-3xl font-black">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart Placeholder */}
        <div className="lg:col-span-2 bg-white border border-slate-100 rounded-[40px] p-8 shadow-sm">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-xl font-bold">Traffic Overview</h3>
              <p className="text-sm text-slate-500">Last 30 days performance</p>
            </div>
            <div className="flex bg-slate-50 p-1 rounded-xl">
              <button className="px-4 py-2 text-xs font-bold bg-white shadow-sm rounded-lg">Views</button>
              <button className="px-4 py-2 text-xs font-bold text-slate-400">Unique</button>
            </div>
          </div>
          
          <div className="h-[400px] w-full flex items-end justify-between space-x-2">
            {[40, 70, 45, 90, 65, 80, 50, 95, 75, 60, 85, 100].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 1, delay: i * 0.05 }}
                className="flex-1 bg-black rounded-t-xl opacity-[0.05 + (i * 0.08)]"
                style={{ opacity: 0.1 + (i * 0.05) }}
              />
            ))}
          </div>
          <div className="flex justify-between mt-6 text-[10px] font-black uppercase tracking-widest text-slate-400">
            <span>Jan</span>
            <span>Feb</span>
            <span>Mar</span>
            <span>Apr</span>
            <span>May</span>
            <span>Jun</span>
          </div>
        </div>

        {/* Top Posts */}
        <div className="bg-white border border-slate-100 rounded-[40px] p-8 shadow-sm">
          <h3 className="text-xl font-bold mb-8">Top Content</h3>
          <div className="space-y-6">
            {topPosts.map((post, i) => (
              <div key={i} className="flex items-center justify-between group cursor-pointer">
                <div className="flex-1 min-w-0 pr-4">
                  <p className="font-bold text-sm truncate group-hover:text-slate-500 transition-colors">{post.title}</p>
                  <p className="text-xs text-slate-400 mt-1">{post.views} views</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black">{post.conversion}</p>
                  <p className="text-[10px] font-bold text-emerald-500">{post.trend}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-10 py-4 border border-slate-100 rounded-2xl text-sm font-bold hover:bg-slate-50 transition-all">
            Export Full Report
          </button>
        </div>
      </div>
    </div>
  );
}

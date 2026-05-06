"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  LayoutDashboard, 
  FileText, 
  Users, 
  Settings, 
  PlusCircle, 
  LogOut, 
  Bell, 
  Search,
  Menu,
  X,
  PieChart,
  Megaphone
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export default function AdminLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const pathname = usePathname();

  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/admin" },
    { icon: FileText, label: "Posts", href: "/admin/posts" },
    { icon: Megaphone, label: "Advertisements", href: "/admin/ads" },
    { icon: PieChart, label: "Analytics", href: "/admin/analytics" },
    { icon: Users, label: "Authors", href: "/admin/authors" },
    { icon: Settings, label: "Settings", href: "/admin/settings" },
  ];

  return (
    <div className="flex min-h-screen bg-white text-slate-900 transition-colors duration-500">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="fixed left-0 top-0 bottom-0 z-50 bg-white border-r border-slate-100 flex flex-col transition-all duration-300"
      >
        <div className="p-6 flex items-center justify-between">
          <Link href="/" className={cn("flex items-center space-x-3 overflow-hidden", !isSidebarOpen && "justify-center")}>
            <div className="min-w-[40px] h-10 bg-black rounded-xl flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
              B
            </div>
            {isSidebarOpen && (
              <motion.span 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="font-black text-xl tracking-tight whitespace-nowrap"
              >
                BlogFlow
              </motion.span>
            )}
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-8">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "flex items-center space-x-3 p-3 rounded-xl transition-all duration-200 group relative",
                  isActive 
                    ? "bg-black text-white shadow-lg shadow-slate-900/30" 
                    : "hover:bg-slate-100  text-slate-500 "
                )}
              >
                <item.icon size={22} className={cn("flex-shrink-0", isActive ? "text-white" : "group-hover:text-black")} />
              {isSidebarOpen && (
                <motion.span initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
                  {item.label}
                </motion.span>
              )}
              {!isSidebarOpen && (
                <div className="absolute left-full ml-4 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-[100]">
                  {item.label}
                </div>
              )}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-100 ">
          <button className={cn(
            "flex items-center space-x-3 p-3 w-full rounded-xl hover:bg-red-50  text-slate-500  hover:text-red-600 transition-all",
            !isSidebarOpen && "justify-center"
          )}>
            <LogOut size={22} className="flex-shrink-0" />
            {isSidebarOpen && <span>Sign Out</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className={cn(
        "flex-1 transition-all duration-300",
        isSidebarOpen ? "ml-[280px]" : "ml-[80px]"
      )}>
        {/* Header */}
        <header className="h-20 bg-white/80  backdrop-blur-md border-b border-slate-200  sticky top-0 z-40 flex items-center justify-between px-8">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-slate-100  rounded-lg transition-colors"
          >
            {isSidebarOpen ? <Menu size={20} /> : <Menu size={20} />}
          </button>

          <div className="flex items-center space-x-6">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search..." 
                className="bg-white border border-slate-100 rounded-xl pl-10 pr-4 py-2 text-sm w-64 focus:ring-2 focus:ring-slate-900 transition-all"
              />
            </div>
            <button className="relative p-2 text-slate-400 hover:text-black transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white " />
            </button>
            <div className="flex items-center space-x-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold">Alex Rivera</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-tighter">Administrator</p>
              </div>
              <img src="https://i.pravatar.cc/150?u=alex" alt="Profile" className="w-10 h-10 rounded-xl shadow-md" />
            </div>
          </div>
        </header>

        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}

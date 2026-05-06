"use client";

import { motion } from "framer-motion";
import { User, Bell, Lock, Globe, Palette, Shield, Database, Save } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const settingsGroups = [
    {
      title: "Profile Settings",
      description: "Manage your public profile and account details.",
      icon: User,
      fields: [
        { label: "Display Name", type: "text", value: "Alex Rivera" },
        { label: "Email Address", type: "email", value: "alex@blogflow.com" },
        { label: "Bio", type: "textarea", value: "Digital storyteller and tech enthusiast." },
      ]
    },
    {
      title: "Platform Appearance",
      description: "Customize the look and feel of your blog.",
      icon: Palette,
      fields: [
        { label: "Primary Font", type: "select", options: ["Inter", "Roboto", "Space Grotesk"] },
        { label: "Default Layout", type: "select", options: ["Grid", "List", "Magazine"] },
        { label: "Enable Minimalist Mode", type: "toggle", checked: true },
      ]
    },
    {
      title: "Notifications",
      description: "Control how you stay updated.",
      icon: Bell,
      fields: [
        { label: "Email Notifications", type: "toggle", checked: true },
        { label: "New Comment Alerts", type: "toggle", checked: false },
        { label: "System Updates", type: "toggle", checked: true },
      ]
    }
  ];

  return (
    <div className="max-w-4xl space-y-10 pb-20">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black mb-2">Settings</h1>
          <p className="text-slate-500">Configure your platform preferences and security.</p>
        </div>
        <button className="flex items-center space-x-2 bg-black text-white px-8 py-3 rounded-2xl font-bold hover:opacity-80 transition-all shadow-xl shadow-slate-900/10">
          <Save size={18} />
          <span>Save Changes</span>
        </button>
      </header>

      <div className="space-y-8">
        {settingsGroups.map((group, i) => (
          <motion.section
            key={group.title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white border border-slate-100 rounded-[40px] p-10 shadow-sm"
          >
            <div className="flex items-start space-x-6 mb-10">
              <div className="p-4 bg-slate-50 rounded-2xl text-black">
                <group.icon size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold">{group.title}</h3>
                <p className="text-sm text-slate-500 mt-1">{group.description}</p>
              </div>
            </div>

            <div className="space-y-6">
              {group.fields.map((field) => (
                <div key={field.label} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                  <label className="text-sm font-black text-slate-700 uppercase tracking-widest">{field.label}</label>
                  <div className="md:col-span-2">
                    {field.type === "text" || field.type === "email" ? (
                      <input 
                        type={field.type} 
                        defaultValue={field.value}
                        className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-black transition-all"
                      />
                    ) : field.type === "textarea" ? (
                      <textarea 
                        defaultValue={field.value}
                        rows={3}
                        className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-black transition-all resize-none"
                      />
                    ) : field.type === "select" ? (
                      <select className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-black transition-all appearance-none">
                        {field.options.map(opt => <option key={opt}>{opt}</option>)}
                      </select>
                    ) : field.type === "toggle" ? (
                      <button className={cn(
                        "w-12 h-6 rounded-full relative transition-colors duration-300",
                        field.checked ? "bg-black" : "bg-slate-200"
                      )}>
                        <div className={cn(
                          "absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300",
                          field.checked ? "left-7" : "left-1"
                        )} />
                      </button>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        ))}
      </div>
      
      <section className="p-10 border border-rose-100 bg-rose-50/30 rounded-[40px]">
        <div className="flex items-center space-x-4 mb-4 text-rose-600">
          <Shield size={24} />
          <h3 className="text-xl font-bold">Danger Zone</h3>
        </div>
        <p className="text-sm text-slate-500 mb-8">Permanently delete your account and all associated data. This action cannot be undone.</p>
        <button className="px-8 py-3 bg-rose-600 text-white rounded-2xl font-bold hover:bg-rose-700 transition-all">
          Delete Account
        </button>
      </section>
    </div>
  );
}

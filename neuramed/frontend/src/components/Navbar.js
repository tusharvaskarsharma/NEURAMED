"use client";

import { useState } from "react";
import Link from "next/link";
import { HeartPulse, Menu, X, ArrowRight, Activity } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 top-0 transition-all bg-slate-950/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl group-hover:scale-105 transition-transform shadow-lg shadow-blue-500/20">
              <HeartPulse className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              NEURAMED
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#features" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Features</Link>
            <Link href="#how-it-works" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">How it Works</Link>
            <Link href="/analytics" className="text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1">
              <Activity className="w-4 h-4" /> Global Impact
            </Link>
            <div className="h-6 w-px bg-slate-700"></div>
            
            <Link href="/login/user" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
              User Login
            </Link>
            <Link href="/login/ngo" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
              NGO Login
            </Link>
            
            <Link href="/signup/user" className="bg-white text-slate-950 px-5 py-2.5 rounded-full text-sm font-bold hover:bg-blue-50 transition-colors flex items-center gap-2">
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-300 hover:text-white focus:outline-none"
            >
              {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 animate-in slide-in-from-top-2">
          <div className="px-4 pt-2 pb-6 space-y-4">
            <Link href="#features" className="block px-3 py-2 text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-md">Features</Link>
            <Link href="#how-it-works" className="block px-3 py-2 text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-md">How it Works</Link>
            <Link href="/analytics" className="block px-3 py-2 text-base font-medium text-emerald-400 hover:text-emerald-300 hover:bg-slate-800 rounded-md">Global Impact</Link>
            <div className="border-t border-slate-800 my-2 pt-2">
              <Link href="/login/user" className="block px-3 py-2 text-base font-medium text-blue-400 hover:text-blue-300 hover:bg-slate-800 rounded-md">Household Login</Link>
              <Link href="/login/ngo" className="block px-3 py-2 text-base font-medium text-emerald-400 hover:text-emerald-300 hover:bg-slate-800 rounded-md">Partner/NGO Login</Link>
              <Link href="/signup/user" className="block mt-4 text-center bg-blue-600 text-white px-3 py-3 rounded-lg text-base font-bold">Create Account</Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

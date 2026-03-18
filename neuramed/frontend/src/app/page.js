"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import { ArrowRight, ShieldCheck, HeartPulse, Sparkles, ScanLine, Clock, Activity } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#070B14] text-slate-50 relative overflow-hidden font-sans">
      <Navbar />

      {/* Background gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Hero Section */}
      <main className="relative z-10 pt-32 pb-16 sm:pt-40 sm:pb-24 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
        
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-8 animate-fade-in-up">
          <Sparkles className="w-4 h-4" />
          <span>Reducing medicine wastage globally</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
          The smart way to <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">
            manage & donate medicines
          </span>
        </h1>
        
        <p className="text-xl text-slate-400 max-w-2xl mb-12 leading-relaxed">
          NEURAMED uses AI to digitize your household medicine inventory, alert you of approaching expiry dates, and safely connect you with verified NGOs for redistribution.
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap gap-4 w-full justify-center max-w-2xl">
          <Link href="/signup/user" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-500/25 hover:scale-105">
            Start Scanning
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link href="/login/ngo" className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all hover:scale-105">
            NGO Partner Portal
          </Link>
          <Link href="/analytics" className="w-full sm:w-auto bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all hover:scale-105 shadow-lg shadow-emerald-500/25">
            <Activity className="w-5 h-5" />
            Live Impact
          </Link>
        </div>

        {/* Demo Dashboard UI */}
        <div className="mt-20 w-full max-w-5xl mockup-window border border-slate-800 bg-slate-900/50 rounded-2xl shadow-2xl shadow-blue-900/20 overflow-hidden backdrop-blur-sm relative">
          
          {/* Faux Window Controls */}
          <div className="flex items-center px-4 py-3 border-b border-slate-800 bg-slate-900/80">
            <div className="flex space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
            <div className="mx-auto text-xs text-slate-500 font-mono">dashboard.neuramed.io</div>
          </div>

          <div className="p-6 md:p-8">
            <div className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center">
                  <span className="font-bold text-white">JD</span>
                </div>
                <div>
                  <h3 className="font-bold text-white leading-tight">John's Inventory</h3>
                  <p className="text-xs text-slate-400">4 Items Active</p>
                </div>
              </div>
              <div className="flex gap-2">
                <div className="px-3 py-1.5 rounded-lg bg-green-500/10 text-green-400 text-xs font-bold border border-green-500/20 flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4" /> 2 Safe
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-yellow-500/10 text-yellow-400 text-xs font-bold border border-yellow-500/20 flex items-center gap-1">
                  <Clock className="w-4 h-4" /> 1 Expiring
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Medicine Card 1 */}
              <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-4 flex flex-col relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-green-500/5 rounded-bl-full"></div>
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-white text-lg">Paracetamol</h4>
                  <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]"></span>
                </div>
                <p className="text-slate-400 text-xs mb-4">Batch: B-84920</p>
                <div className="mt-auto flex justify-between items-center pt-3 border-t border-slate-700/50">
                  <span className="text-xs font-medium text-slate-300">Exp: Oct 2026</span>
                  <button className="text-xs font-bold text-blue-400 hover:text-blue-300">Donate</button>
                </div>
              </div>

              {/* Medicine Card 2 */}
              <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-4 flex flex-col relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-yellow-500/5 rounded-bl-full"></div>
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-white text-lg">Cough Syrup Dx</h4>
                  <span className="w-2 h-2 rounded-full bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.8)]"></span>
                </div>
                <p className="text-slate-400 text-xs mb-4">Batch: C-1002</p>
                <div className="mt-auto flex justify-between items-center pt-3 border-t border-slate-700/50">
                  <span className="text-xs font-medium text-yellow-500">Exp: Jun 2024</span>
                  <button className="text-xs font-bold text-slate-500 cursor-not-allowed">Ineligible</button>
                </div>
              </div>

              {/* OCR Scan Mockup Overlay */}
              <div className="bg-gradient-to-br from-blue-900/40 to-indigo-900/40 border border-blue-500/30 rounded-xl p-4 flex flex-col items-center justify-center relative overflow-hidden overflow-hidden group cursor-pointer hover:bg-blue-900/50 transition-colors">
                <ScanLine className="w-10 h-10 text-blue-400 mb-2 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-bold text-blue-300">Scan New Medicine</span>
                <span className="text-xs text-blue-400/60 mt-1">AI Google Vision</span>
                
                {/* Laser scan animation */}
                <div className="absolute top-0 left-0 w-full h-1 bg-blue-400/50 shadow-[0_0_10px_rgba(96,165,250,0.8)] animate-[scan_2s_ease-in-out_infinite]"></div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <style jsx global>{`
        @keyframes scan {
          0%, 100% { transform: translateY(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          50% { transform: translateY(180px); }
        }
      `}</style>

      {/* Features Section */}
      <section id="features" className="relative z-10 py-24 bg-slate-900/50 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400 mb-6">
              Powerful Features for a Better World
            </h2>
            <p className="text-slate-400 text-lg">
              NEURAMED equips households and NGOs with cutting-edge tools to streamline medicine inventory, prevent waste, and facilitate life-saving donations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-slate-800/40 border border-slate-700/50 p-8 rounded-2xl hover:bg-slate-800/60 transition-colors">
              <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 border border-blue-500/20">
                <ScanLine className="w-7 h-7 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">AI Vision Scanner</h3>
              <p className="text-slate-400 leading-relaxed">
                Instantly digitize your medicine cabinet. Simply take a photo, and our AI extracts the medicine name, batch number, and expiry date automatically.
              </p>
            </div>

            <div className="bg-slate-800/40 border border-slate-700/50 p-8 rounded-2xl hover:bg-slate-800/60 transition-colors">
              <div className="w-14 h-14 bg-yellow-500/10 rounded-2xl flex items-center justify-center mb-6 border border-yellow-500/20">
                <Clock className="w-7 h-7 text-yellow-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Smart Expiry Alerts</h3>
              <p className="text-slate-400 leading-relaxed">
                Never accidentally take expired medicine again. Our color-coded dashboard highlights safe, expiring-soon, and expired medicines at a glance.
              </p>
            </div>

            <div className="bg-slate-800/40 border border-slate-700/50 p-8 rounded-2xl hover:bg-slate-800/60 transition-colors">
              <div className="w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 border border-emerald-500/20">
                <HeartPulse className="w-7 h-7 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Local Redistribution</h3>
              <p className="text-slate-400 leading-relaxed">
                Don't throw away perfectly good medicine. Connect instantly with local NGOs in your exact pincode area to donate safe, unexpired medicines.
              </p>
            </div>
            
            <div className="bg-slate-800/40 border border-slate-700/50 p-8 rounded-2xl hover:bg-slate-800/60 transition-colors">
              <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6 border border-purple-500/20">
                <ShieldCheck className="w-7 h-7 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Strict Quality Control</h3>
              <p className="text-slate-400 leading-relaxed">
                We enforce a rigorous verification checklist before any donation is accepted. Medicines must be sealed, unspoiled, and properly stored.
              </p>
            </div>

            <div className="bg-slate-800/40 border border-slate-700/50 p-8 rounded-2xl hover:bg-slate-800/60 transition-colors lg:col-span-2">
              <div className="w-14 h-14 bg-teal-500/10 rounded-2xl flex items-center justify-center mb-6 border border-teal-500/20">
                <Activity className="w-7 h-7 text-teal-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Live Impact Analytics</h3>
              <p className="text-slate-400 leading-relaxed">
                Track the real-time difference we are making. Watch the live dashboard as medicines are rescued, families are helped, and carbon emissions from medical waste are prevented globally.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="relative z-10 py-24 bg-[#070B14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              How NEURAMED Works
            </h2>
            <p className="text-slate-400 text-lg">
              A seamless flow connecting excess household medicine directly to those in need, verified by local NGOs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-blue-500/20 via-indigo-500/20 to-emerald-500/20 z-0"></div>
            
            {/* Step 1 */}
            <div className="relative z-10 flex flex-col items-center text-center group">
              <div className="w-24 h-24 rounded-full bg-slate-900 border-2 border-slate-700 text-3xl font-black text-slate-500 flex items-center justify-center mb-6 group-hover:border-blue-500 group-hover:text-blue-400 transition-colors shadow-xl">
                1
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Scan & Inventory</h3>
              <p className="text-slate-400 text-sm">
                Take photos of your home medicines. Our AI reads the dates and organizes your digital family inventory automatically.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative z-10 flex flex-col items-center text-center group">
              <div className="w-24 h-24 rounded-full bg-slate-900 border-2 border-slate-700 text-3xl font-black text-slate-500 flex items-center justify-center mb-6 group-hover:border-yellow-500 group-hover:text-yellow-400 transition-colors shadow-xl">
                2
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Get Notified</h3>
              <p className="text-slate-400 text-sm">
                When a medicine approaches its expiry date (e.g., within 4-8 months), it turns yellow on your dashboard requesting action.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative z-10 flex flex-col items-center text-center group">
              <div className="w-24 h-24 rounded-full bg-slate-900 border-2 border-slate-700 text-3xl font-black text-slate-500 flex items-center justify-center mb-6 group-hover:border-indigo-500 group-hover:text-indigo-400 transition-colors shadow-xl">
                3
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Verify & Donate</h3>
              <p className="text-slate-400 text-sm">
                Pass a strict quality checklist (sealed, unspoiled, properly stored) and enter your pincode to safely list the medicine.
              </p>
            </div>

            {/* Step 4 */}
            <div className="relative z-10 flex flex-col items-center text-center group">
              <div className="w-24 h-24 rounded-full bg-slate-900 border-2 border-slate-700 text-3xl font-black text-slate-500 flex items-center justify-center mb-6 group-hover:border-emerald-500 group-hover:text-emerald-400 transition-colors shadow-xl">
                4
              </div>
              <h3 className="text-xl font-bold text-white mb-3">NGO Redistribution</h3>
              <p className="text-slate-400 text-sm">
                Verified local NGOs see your donation immediately on their portal, claim it, and successfully redistribute it locally.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-24 bg-gradient-to-b from-[#070B14] to-slate-950 border-t border-slate-800/50 text-center px-4">
        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-8">Ready to make an impact?</h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/signup/user" className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-xl font-bold text-lg shadow-lg shadow-blue-500/25 transition-transform hover:scale-105">
            Join as Household
          </Link>
          <Link href="/signup/ngo" className="bg-emerald-600 hover:bg-emerald-500 text-white px-10 py-4 rounded-xl font-bold text-lg shadow-lg shadow-emerald-500/25 transition-transform hover:scale-105">
            Register NGO
          </Link>
        </div>
      </section>

    </div>
  );
}

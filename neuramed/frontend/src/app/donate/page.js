"use client";

import { useState } from "react";
import { ShieldCheck, ShieldAlert, CheckSquare, Square, HeartHandshake, AlertTriangle, ArrowRight } from "lucide-react";
import Link from "next/link";

const DONATION_RULES = [
  { id: "sealed", text: "Packaging is completely sealed and untampered." },
  { id: "expiry", text: "Expiry date is at least 3 months away." },
  { id: "legible", text: "Medicine name and batch number are clearly legible." },
  { id: "storage", text: "Medicine was stored properly and does not require refrigeration." }
];

export default function DonateMedicine() {
  const [agreedRules, setAgreedRules] = useState({
    sealed: false,
    expiry: false,
    legible: false,
    storage: false
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const toggleRule = (id) => {
    setAgreedRules(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const allRulesMet = Object.values(agreedRules).every(Boolean);

  const handleDonate = () => {
    if (allRulesMet) {
      setIsSubmitted(true);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
          <HeartHandshake className="w-12 h-12 text-green-400" />
        </div>
        <h2 className="text-4xl font-bold text-white mb-4">Donation Initiated!</h2>
        <p className="text-xl text-slate-400 max-w-lg mb-8">
          Thank you for contributing. A verified NGO will review your request and contact you for pickup.
        </p>
        <Link href="/dashboard" className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-xl font-bold transition-colors">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 p-6 md:p-12 relative overflow-hidden">
      <div className="absolute top-[10%] left-[10%] w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">
        
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
              <HeartHandshake className="w-10 h-10 text-indigo-400" />
              Donate Medicine
            </h1>
            <p className="text-slate-400 mt-2 text-lg">Strict verification is required to ensure patient safety.</p>
          </div>
          <Link href="/dashboard" className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
            Cancel
          </Link>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
          
          <div className="bg-orange-500/10 border-b border-orange-500/20 p-6 flex gap-4 items-start">
            <ShieldAlert className="w-8 h-8 text-orange-400 flex-shrink-0" />
            <div>
              <h3 className="text-orange-400 font-bold text-lg">Safety Verification Required</h3>
              <p className="text-orange-300/80 mt-1">
                You must verify ALL the following conditions. If any condition is NOT met, the medicine <strong className="text-orange-400">does not qualify</strong> for donation and will be rejected.
              </p>
            </div>
          </div>

          <div className="p-8 space-y-6">
            <h3 className="text-xl font-bold text-white mb-4">Select all that apply:</h3>
            
            <div className="space-y-4">
              {DONATION_RULES.map(rule => (
                <div 
                  key={rule.id}
                  onClick={() => toggleRule(rule.id)}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all flex items-start gap-4 ${agreedRules[rule.id] ? 'bg-indigo-600/10 border-indigo-500/50' : 'bg-slate-800/50 border-slate-700 hover:border-slate-500'}`}
                >
                  <div className="mt-0.5">
                    {agreedRules[rule.id] ? (
                      <CheckSquare className="w-6 h-6 text-indigo-400" />
                    ) : (
                      <Square className="w-6 h-6 text-slate-500" />
                    )}
                  </div>
                  <p className={`text-lg transition-colors ${agreedRules[rule.id] ? 'text-indigo-100 font-medium' : 'text-slate-300'}`}>
                    {rule.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-8 mt-8 border-t border-slate-800">
              
              {!allRulesMet ? (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-400">
                  <AlertTriangle className="w-6 h-6 flex-shrink-0" />
                  <p className="font-medium">You cannot proceed until all safety conditions are verified.</p>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center gap-3 text-green-400">
                  <ShieldCheck className="w-6 h-6 flex-shrink-0" />
                  <p className="font-medium">All conditions met. This medicine qualifies for redistribution.</p>
                </div>
              )}

              <button 
                onClick={handleDonate}
                disabled={!allRulesMet}
                className={`w-full mt-6 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all transform ${allRulesMet ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/30 hover:-translate-y-1 hover:scale-[1.01]' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}`}
              >
                Confirm and Donate
                <ArrowRight className="w-6 h-6" />
              </button>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

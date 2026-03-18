"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldPlus } from "lucide-react";
import { auth, db } from "@/lib/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export default function NGOSignup() {
  const [orgName, setOrgName] = useState("");
  const [regNo, setRegNo] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await setDoc(doc(db, "users", userCredential.user.uid), {
        orgName,
        regNo,
        email,
        role: "ngo",
        verified: false, // Default to unverified until admin checks
        createdAt: new Date().toISOString()
      });
      router.push("/ngo-dashboard");
    } catch (err) {
      if (err.code === "auth/weak-password") setError("Password should be at least 6 characters.");
      else if (err.code === "auth/email-already-in-use") setError("This email is already registered. Please sign in.");
      else setError(err.message.replace("Firebase: ", ""));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-[10%] right-[20%] w-[30%] h-[30%] bg-emerald-600/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-[10%] left-[20%] w-[30%] h-[30%] bg-teal-600/20 rounded-full blur-[100px]" />
      
      <div className="z-10 w-full max-w-lg relative">
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/30 to-teal-500/30 rounded-3xl blur-md" />
        <div className="relative bg-slate-900/80 backdrop-blur-xl border border-slate-700 p-8 rounded-3xl shadow-2xl">
          
          <div className="flex justify-center mb-6">
            <div className="p-3 bg-emerald-900/50 rounded-2xl border border-emerald-500/30">
              <ShieldPlus className="w-10 h-10 text-emerald-400" />
            </div>
          </div>

          <h2 className="text-3xl font-bold text-center text-white mb-2">Partner Application</h2>
          <p className="text-slate-400 text-center mb-6">Register your NGO or Pharmacy</p>

          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-500 text-sm p-3 rounded-lg mb-6 text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSignup} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Organization Name</label>
                <input 
                  type="text" 
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                  placeholder="Health First NGO"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Registration No.</label>
                <input 
                  type="text" 
                  value={regNo}
                  onChange={(e) => setRegNo(e.target.value)}
                  className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                  placeholder="REG-123456"
                  required
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Official Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                placeholder="contact@healthfirst.org"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                placeholder="••••••••"
                required
              />
            </div>
            
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-600/50 text-white font-semibold py-3 mt-4 rounded-lg transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              {loading ? "Submitting..." : "Submit Application"}
            </button>
          </form>

          <p className="text-center text-slate-400 mt-8">
            Already verified?{" "}
            <Link href="/login/ngo" className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors">
              Access portal
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

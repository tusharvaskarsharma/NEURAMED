"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { HeartPulse, UserPlus } from "lucide-react";
import { auth, db } from "@/lib/firebase";
import { createUserWithEmailAndPassword, sendEmailVerification, signOut } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export default function UserSignup() {
  const [name, setName] = useState("");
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
        name,
        email,
        role: "household",
        createdAt: new Date().toISOString()
      });
      
      // Send Verification Email
      await sendEmailVerification(userCredential.user);
      
      alert("Account created successfully! A verification email has been sent to your inbox. Please log in to continue.");
      
      // Sign out so they have to log in on the login page
      await signOut(auth);
      
      router.push("/login/user");
    } catch (err) {
      console.error("SIGNUP ERROR DETAILS:", err);
      if (err.code === "auth/weak-password") setError("Password should be at least 6 characters.");
      else if (err.code === "auth/email-already-in-use") setError("This email is already registered. Please sign in.");
      else setError(err.message ? err.message.replace("Firebase: ", "") : "An unknown error occurred during signup.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-[10%] left-[20%] w-[30%] h-[30%] bg-blue-600/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-[10%] right-[20%] w-[30%] h-[30%] bg-purple-600/20 rounded-full blur-[100px]" />
      
      <div className="z-10 w-full max-w-md relative">
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/30 to-purple-500/30 rounded-3xl blur-md" />
        <div className="relative bg-slate-900/80 backdrop-blur-xl border border-slate-700 p-8 rounded-3xl shadow-2xl">
          
          <div className="flex justify-center mb-6">
            <div className="p-3 bg-blue-900/50 rounded-2xl border border-blue-500/30">
              <UserPlus className="w-10 h-10 text-blue-400" />
            </div>
          </div>

          <h2 className="text-3xl font-bold text-center text-white mb-2">Create Account</h2>
          <p className="text-slate-400 text-center mb-6">Join the NEURAMED community</p>

          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-500 text-sm p-3 rounded-lg mb-6 text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Full Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                placeholder="John Doe"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                placeholder="••••••••"
                required
              />
            </div>
            
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-600/50 text-white font-semibold py-3 mt-4 rounded-lg transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <p className="text-center text-slate-400 mt-8">
            Already have an account?{" "}
            <Link href="/login/user" className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Search, MapPin, Truck, CheckCircle, Clock } from "lucide-react";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

export default function NGODashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock Available Donations Data (With Zip Code logic)
  const [donations, setDonations] = useState([
    { id: 101, name: "Amoxicillin", qty: 15, expiry: "2024-05-10", location: "Downtown MedCenter", pincode: "110001", distance: "2.5 km", status: "available" },
    { id: 102, name: "Ibuprofen 400mg", qty: 45, expiry: "2024-08-20", location: "Westside Pharmacy", pincode: "110020", distance: "4.1 km", status: "available" },
    { id: 103, name: "Insulin Glargine", qty: 5, expiry: "2024-04-15", location: "North Clinic", pincode: "110054", distance: "7.8 km", status: "claimed" },
    { id: 104, name: "Paracetamol 500mg", qty: 20, expiry: "2024-06-01", location: "South Household", pincode: "400001", distance: "1400 km (Out of State)", status: "available", outOfState: true },
  ]);

  const [ngoPincode, setNgoPincode] = useState("110001");
  const [showOnlyLocal, setShowOnlyLocal] = useState(true);

  const filteredDonations = donations.filter(d => {
    if (showOnlyLocal && d.outOfState) return false;
    return true;
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        router.push("/login/ngo");
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push("/");
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-50 font-sans">
      
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-lg bg-slate-900/80 border-b border-slate-800">
        <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-600 to-teal-600 flex items-center justify-center">
              <span className="font-bold text-white text-sm">P</span>
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-teal-300">
              Partner Portal
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-emerald-400">
                {user?.email?.[0].toUpperCase() || "N"}
              </div>
              <span className="text-sm font-medium text-slate-300 mr-2">{user?.email}</span>
            </div>
            <button 
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:block">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        
        {/* NGO Metrics Header */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg flex items-center gap-4">
            <div className="p-4 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
              <CheckCircle className="w-8 h-8 text-emerald-400" />
            </div>
            <div>
              <p className="text-sm text-slate-400 font-medium font-medium mb-1">Available Donations</p>
              <h3 className="text-3xl font-bold text-white">
                {donations.filter(d => d.status === 'available').length}
              </h3>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg flex items-center gap-4">
            <div className="p-4 bg-teal-500/10 rounded-xl border border-teal-500/20">
              <Truck className="w-8 h-8 text-teal-400" />
            </div>
            <div>
              <p className="text-sm text-slate-400 font-medium mb-1">Active Pickups</p>
              <h3 className="text-3xl font-bold text-white">
                {donations.filter(d => d.status === 'claimed').length}
              </h3>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-emerald-900/40 to-teal-900/40 border border-emerald-500/20 rounded-2xl p-6 shadow-lg flex flex-col justify-center">
            <p className="text-sm text-emerald-200/80 font-medium mb-2">Total Medicine Redistributed</p>
            <h3 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
              1,240 <span className="text-lg font-medium text-emerald-400/60">units</span>
            </h3>
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
          <div>
            <h2 className="text-xl font-bold text-white whitespace-nowrap">Medicines Near You</h2>
            <p className="text-sm text-emerald-400 mt-1 flex items-center gap-1">
              <MapPin className="w-3 h-3" /> Showing donations closest to {ngoPincode}
            </p>
          </div>
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <label className="flex items-center gap-2 cursor-pointer text-sm text-slate-300">
              <input 
                type="checkbox" 
                checked={showOnlyLocal}
                onChange={(e) => setShowOnlyLocal(e.target.checked)}
                className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-emerald-500 focus:ring-emerald-500/30"
              />
              Restrict to Local Area
            </label>
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Donations List View */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-slate-800/50 text-xs uppercase font-semibold text-slate-400 border-b border-slate-700">
                <tr>
                  <th className="px-6 py-4">Medicine Info</th>
                  <th className="px-6 py-4">Quantity</th>
                  <th className="px-6 py-4">Expiry Date</th>
                  <th className="px-6 py-4">Location</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredDonations.map((donation) => (
                  <tr key={donation.id} className={`hover:bg-slate-800/30 transition-colors ${donation.outOfState ? 'opacity-50' : ''}`}>
                    <td className="px-6 py-4">
                      <div className="font-bold text-white text-base">{donation.name}</div>
                      <div className="text-xs text-slate-500 mt-1">Rule: Approaching Expiry</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 bg-slate-800 rounded-md font-mono text-emerald-400 border border-slate-700">
                        {donation.qty} Units
                      </span>
                    </td>
                    <td className="px-6 py-4 font-medium text-yellow-400">
                      {new Date(donation.expiry).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-slate-500" />
                        <span>{donation.location} <span className="text-slate-500 text-xs">({donation.pincode})</span></span>
                      </div>
                      <div className={`text-xs ml-6 mt-1 font-semibold ${donation.outOfState ? 'text-red-400' : 'text-emerald-400'}`}>{donation.distance} away</div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {donation.outOfState ? (
                        <button className="bg-red-500/10 text-red-400 border border-red-500/20 px-4 py-2 rounded-lg font-semibold cursor-not-allowed">
                          Too Far (Out of Area)
                        </button>
                      ) : donation.status === 'available' ? (
                        <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg font-semibold shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02]">
                          Claim Donation
                        </button>
                      ) : (
                        <button className="bg-slate-800 text-slate-400 border border-slate-700 px-4 py-2 rounded-lg font-semibold cursor-not-allowed flex items-center gap-2 ml-auto">
                          <Clock className="w-4 h-4" /> Pick-up Pending
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

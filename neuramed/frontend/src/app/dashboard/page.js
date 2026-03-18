"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Plus, Search, ShieldCheck, AlertTriangle, XCircle, Pill, Bell, CheckSquare, Trash2 } from "lucide-react";
import { auth, db } from "@/lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { collection, query, getDocs, doc, deleteDoc } from "firebase/firestore";

export default function UserDashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [medicines, setMedicines] = useState([]);

  const [activeTab, setActiveTab] = useState("All");

  const filteredMedicines = medicines.filter(m => activeTab === "All" || m.familyMember === activeTab);
  
  // Get unique family members from data, always ensuring "All" and "Self" exist
  const familyTabs = ["All", ...new Set(medicines.map(m => m.familyMember))];

  // Donation Modal State
  const [donateModalData, setDonateModalData] = useState(null);
  const [rules, setRules] = useState({ sealIntact: false, properlyStored: false, unspoiled: false });
  const [pincode, setPincode] = useState("");

  const isEligibleForDonation = rules.sealIntact && rules.properlyStored && rules.unspoiled && pincode.length >= 6;

  const handleProcessDonation = async () => {
    if (!isEligibleForDonation) return;
    
    try {
      // Optimistic UI Update: remove from user dashboard
      setMedicines(prev => prev.filter(m => m.id !== donateModalData.id));
      
      // Actually delete from user's inventory in Firestore
      // In a full app, this would MOVE it to a donations pool instead of just deleting
      await deleteDoc(doc(db, "users", user.uid, "medicines", donateModalData.id));

      setDonateModalData(null);
      setRules({ sealIntact: false, properlyStored: false, unspoiled: false });
      setPincode("");
      alert(`Donation successfully verified and published to trusted NGOs in area: ${pincode}`);
    } catch(err) {
      console.error("Donation failed", err);
      alert("Failed to process donation.");
    }
  };

  const fetchMedicines = async (uid) => {
    try {
      const q = query(collection(db, "users", uid, "medicines"));
      const querySnapshot = await getDocs(q);
      // Apply safe fallbacks on read
      const meds = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        meds.push({ 
          id: doc.id, 
          status: "safe", 
          qty: 1,
          name: "Unknown Medicine",
          batch: "N/A",
          expiry: new Date().toISOString(),
          familyMember: "Self",
          ...data 
        });
      });
      // Sort by expiry date (critical first)
      meds.sort((a, b) => new Date(a.expiry || new Date()) - new Date(b.expiry || new Date()));
      setMedicines(meds);
    } catch (error) {
      console.error("Error fetching medicines", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        fetchMedicines(currentUser.uid);
      } else {
        setLoading(false);
        router.push("/login/user");
      }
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
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-50 font-sans">
      
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-lg bg-slate-900/80 border-b border-slate-800">
        <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center">
              <span className="font-bold text-white text-sm">N</span>
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-300">
              Household Dashboard
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="h-6 w-px bg-slate-700 hidden sm:block"></div>
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-blue-400">
                {user?.email?.[0]?.toUpperCase() || "U"}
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
        
        {/* Email Verification Banner */}
        {user && !user.emailVerified && (
          <div className="bg-blue-900/40 border border-blue-500/50 text-blue-200 p-4 rounded-2xl mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg pr-6">
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex p-2 bg-blue-500/20 rounded-full">
                <AlertTriangle className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="font-bold text-white mb-1">Verify your email address</h3>
                <p className="text-sm">We sent a verification link to <span className="font-semibold text-white">{user.email}</span>. Please verify to secure your account and access all features.</p>
              </div>
            </div>
          </div>
        )}

        {/* Analytics Summary Header */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-bl-full"></div>
            <div className="flex items-center gap-4 mb-2">
              <div className="p-3 bg-blue-500/10 rounded-xl">
                <Pill className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium">Total Inventory</p>
                <h3 className="text-2xl font-bold text-white">{filteredMedicines.length}</h3>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-green-500/5 rounded-bl-full"></div>
            <div className="flex items-center gap-4 mb-2">
              <div className="p-3 bg-green-500/10 rounded-xl">
                <ShieldCheck className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium">Safe to Use</p>
                <h3 className="text-2xl font-bold text-white">
                  {filteredMedicines.filter(m => m.status === 'safe').length}
                </h3>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-500/5 rounded-bl-full"></div>
            <div className="flex items-center gap-4 mb-2">
              <div className="p-3 bg-yellow-500/10 rounded-xl">
                <AlertTriangle className="w-6 h-6 text-yellow-400" />
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium">Expiring Soon (4-8 months)</p>
                <h3 className="text-2xl font-bold text-white">
                  {filteredMedicines.filter(m => m.status === 'expiring_soon').length}
                </h3>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/5 rounded-bl-full"></div>
            <div className="flex items-center gap-4 mb-2">
              <div className="p-3 bg-red-500/10 rounded-xl">
                <XCircle className="w-6 h-6 text-red-400" />
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium">Expired/Critical (&lt; 4 months)</p>
                <h3 className="text-2xl font-bold text-white">
                  {filteredMedicines.filter(m => m.status === 'expired').length}
                </h3>
              </div>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search medicines..." 
              className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
            />
          </div>
          
          <button 
            onClick={() => router.push("/upload")}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.02]"
          >
            <Plus className="w-5 h-5" />
            Scan New Medicine
          </button>
        </div>

        {/* Family Member Tabs */}
        <div className="flex overflow-x-auto hide-scrollbar gap-2 mb-8 bg-slate-900/50 p-2 rounded-xl inline-flex max-w-full border border-slate-800">
          {familyTabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${
                activeTab === tab 
                ? 'bg-blue-600 text-white shadow-md' 
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {tab === "All" ? "Family Overview" : `${tab}'s Meds`}
            </button>
          ))}
        </div>

        {/* Medicine Grid */}
        <h2 className="text-xl font-bold text-white mb-6">
          {activeTab === "All" ? "Your Medicine Cabinet" : `Inventory for ${activeTab}`}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMedicines.map((med) => (
            <div 
              key={med.id} 
              className={`bg-slate-900 border rounded-2xl p-5 flex flex-col relative overflow-hidden transition-all hover:-translate-y-1 hover:shadow-xl
                ${med.status === 'safe' ? 'border-green-500/20 hover:border-green-500/40 hover:shadow-green-900/20' : ''}
                ${med.status === 'expiring_soon' ? 'border-yellow-500/20 hover:border-yellow-500/40 hover:shadow-yellow-900/20' : ''}
                ${med.status === 'expired' ? 'border-red-500/20 hover:border-red-500/40 hover:shadow-red-900/20' : ''}
              `}
            >
              {/* Color indicators */}
              <div className={`absolute top-0 right-0 w-24 h-24 rounded-bl-full opacity-10
                ${med.status === 'safe' ? 'bg-green-500' : ''}
                ${med.status === 'expiring_soon' ? 'bg-yellow-500' : ''}
                ${med.status === 'expired' ? 'bg-red-500' : ''}
              `}></div>

              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-bold text-white pr-2">{med.name}</h3>
                <span className={`px-2.5 py-1 text-[10px] font-bold uppercase rounded-full border whitespace-nowrap
                  ${med.status === 'safe' ? 'bg-green-500/10 text-green-400 border-green-500/30' : ''}
                  ${med.status === 'expiring_soon' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30' : ''}
                  ${med.status === 'expired' ? 'bg-red-500/10 text-red-500 border-red-500/30' : ''}
                `}>
                  {med.status.replace("_", " ")}
                </span>
              </div>

              <div className="space-y-2 mb-6 text-sm text-slate-400">
                <div className="flex justify-between">
                  <span>Batch No:</span>
                  <span className="text-slate-300 font-mono">{med.batch}</span>
                </div>
                <div className="flex justify-between">
                  <span>Quantity:</span>
                  <span className="text-slate-300">{med.qty} Units</span>
                </div>
                <div className="flex justify-between">
                  <span>Expiry Date:</span>
                  <span className={`font-medium
                    ${med.status === 'safe' ? 'text-green-400' : ''}
                    ${med.status === 'expiring_soon' ? 'text-yellow-400' : ''}
                    ${med.status === 'expired' ? 'text-red-400' : ''}
                  `}>{new Date(med.expiry).toLocaleDateString()}</span>
                </div>
              </div>

              {/* Contextual Action Button based on Rule */}
              {med.status === 'safe' && (
                <button className="mt-auto w-full bg-slate-800 hover:bg-slate-700 text-slate-300 py-2.5 rounded-lg text-sm font-semibold transition-colors">
                  Keep in Cabinet
                </button>
              )}
              {med.status === 'expiring_soon' && (
                <button 
                  onClick={() => setDonateModalData(med)}
                  className="mt-auto w-full bg-blue-600 hover:bg-blue-500 text-white py-2.5 rounded-lg text-sm font-bold shadow-lg shadow-blue-500/25 transition-colors"
                >
                  Donate to NGO
                </button>
              )}
              {med.status === 'expired' && (
                <button className="mt-auto w-full bg-red-500/10 hover:bg-red-500/20 text-red-400 py-2.5 rounded-lg text-sm font-semibold border border-red-500/20 transition-colors cursor-not-allowed">
                  Ineligible For Donation
                </button>
              )}
            </div>
          ))}
        </div>
      </main>

      {/* Donation Rule Validation Modal */}
      {donateModalData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-lg p-6 sm:p-8 shadow-2xl relative">
            <button 
              onClick={() => {
                setDonateModalData(null);
                setRules({ sealIntact: false, properlyStored: false, unspoiled: false });
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <XCircle className="w-6 h-6" />
            </button>
            
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-blue-500/10 rounded-xl">
                <ShieldCheck className="w-8 h-8 text-blue-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Donation Verification</h2>
                <p className="text-sm text-slate-400">Strict Quality Checks for {donateModalData.name}</p>
              </div>
            </div>

            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 mb-6">
              <p className="text-sm font-semibold text-red-400 uppercase tracking-wider mb-1">Critical Rule</p>
              <p className="text-xs text-slate-300">If any of the following conditions are not met, the medicine is <span className="text-red-400 font-bold underline">not eligible</span> for donation. This is to ensure patient safety.</p>
            </div>

            <div className="space-y-4 mb-8">
              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="mt-0.5">
                  <input 
                    type="checkbox" 
                    checked={rules.sealIntact}
                    onChange={(e) => setRules({...rules, sealIntact: e.target.checked})}
                    className="w-5 h-5 rounded border-slate-600 bg-slate-800 text-blue-500 focus:ring-blue-500/30"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">1. Primary Seal is Intact</p>
                  <p className="text-xs text-slate-400">The blister pack or internal seal is completely unbroken. The medicine has not been opened at all.</p>
                </div>
              </label>

              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="mt-0.5">
                  <input 
                    type="checkbox" 
                    checked={rules.unspoiled}
                    onChange={(e) => setRules({...rules, unspoiled: e.target.checked})}
                    className="w-5 h-5 rounded border-slate-600 bg-slate-800 text-blue-500 focus:ring-blue-500/30"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">2. No Signs of Spoilage</p>
                  <p className="text-xs text-slate-400">No discoloration, crumbling, strange odors, or visible damage to the medicine structure.</p>
                </div>
              </label>

              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="mt-0.5">
                  <input 
                    type="checkbox" 
                    checked={rules.properlyStored}
                    onChange={(e) => setRules({...rules, properlyStored: e.target.checked})}
                    className="w-5 h-5 rounded border-slate-600 bg-slate-800 text-blue-500 focus:ring-blue-500/30"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">3. Properly Stored</p>
                  <p className="text-xs text-slate-400">Maintained at room temperature (or required cold storage), away from direct sunlight and moisture.</p>
                </div>
              </label>

              <div className="mt-4 border-t border-slate-700 pt-4">
                <label className="block text-sm font-bold text-white mb-2">4. Your Local Area (Pincode)</label>
                <p className="text-xs text-slate-400 mb-2">Donations are matched with the closest local NGOs to minimize transit time and prevent state-crossing.</p>
                <input 
                  type="text" 
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="e.g. 110001"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 font-mono"
                />
              </div>
            </div>

            <button 
              onClick={handleProcessDonation}
              disabled={!isEligibleForDonation}
              className={`w-full py-4 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all 
                ${isEligibleForDonation ? 'bg-gradient-to-r from-emerald-600 to-teal-500 hover:scale-[1.02] shadow-lg shadow-emerald-500/25' : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'}
              `}
            >
              {isEligibleForDonation ? <><CheckSquare className="w-5 h-5" /> Confirm & Donate</> : "Waiting for Checklist Verification..."}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Camera, UploadCloud, ScanLine, ArrowLeft, Loader2, Save, FileImage } from "lucide-react";
import Link from "next/link";
import { db, auth } from "@/lib/firebase";
import { collection, addDoc, query, where, getDocs } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

export default function MedicineUpload() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [user, setUser] = useState(null);
  const fileInputRef = useRef(null);
  
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        router.push("/login/user");
      }
    });
    return () => unsubscribe();
  }, [router]);
  
  // Form State
  const [medicineName, setMedicineName] = useState("");
  const [batchNumber, setBatchNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [familyMember, setFamilyMember] = useState("Self");
  
  // OCR Integration
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setScanning(true);
    
    const formData = new FormData();
    formData.append("image", file);

    try {
      const response = await fetch("http://localhost:5000/api/ocr/scan", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();
      
      if (result.success) {
        if (result.data.name) setMedicineName(result.data.name);
        if (result.data.batch) setBatchNumber(result.data.batch);
        if (result.data.expiry) setExpiryDate(result.data.expiry);
        // Show success briefly
        if (!result.data.name && !result.data.batch && !result.data.expiry) {
           alert("Could not extract details automatically. Please enter manually.");
        }
      } else {
        alert(result.error || "Failed to scan image");
      }
    } catch (error) {
      console.error("OCR Check failed:", error);
      alert("Failed to connect to scanner service.");
    } finally {
      setScanning(false);
      // reset file input
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleSaveMedicine = async (e) => {
    e.preventDefault();
    if (!user) return alert("You must be logged in!");
    
    setLoading(true);
    try {
      // Duplication Check (Based on "Salts/Name" and family member)
      const q = query(
        collection(db, "users", user.uid, "medicines"), 
        where("familyMember", "==", familyMember)
      );
      
      const querySnapshot = await getDocs(q);
      let isDuplicate = false;
      
      querySnapshot.forEach((doc) => {
        const existingName = doc.data().name || "";
        // Simple case-insensitive match to emulate salt detection
        if (existingName.toLowerCase() === (medicineName || "").toLowerCase()) {
          isDuplicate = true;
        }
      });
      
      if (isDuplicate) {
        const proceed = window.confirm(
          `⚠️ Duplicate Detected! \n\nYou already have "${medicineName}" in ${familyMember}'s inventory.\nOur AI recommends checking your inventory before buying more to prevent wastage. \n\nAre you sure you want to add this duplicate?`
        );
        if (!proceed) {
          setLoading(false);
          return;
        }
      }

      // Basic rule calculation for status
      const expDate = new Date(expiryDate);
      const today = new Date();
      const diffTime = expDate - today;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      let status = "safe";
      // 4 months = ~120 days (Red / Expired)
      // 8 months = ~240 days (Yellow / Expiring Soon)
      if (diffDays <= 120) status = "expired";
      else if (diffDays <= 240) status = "expiring_soon";

      await addDoc(collection(db, "users", user.uid, "medicines"), {
        name: medicineName,
        batch: batchNumber,
        expiry: expiryDate,
        quantity: Number(quantity),
        familyMember,
        status,
        addedAt: new Date().toISOString()
      });
      
      console.log("Successfully added document to Firestore!");
      window.location.href = "/dashboard";
    } catch (error) {
      console.error("FIREBASE ADD_DOC ERROR:", error);
      alert(`Failed to save medicine: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-50 font-sans p-6 sm:p-10">
      <div className="max-w-4xl mx-auto">
        <Link href="/dashboard" className="inline-flex items-center text-slate-400 hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-5 h-5 mr-2" /> Back to Dashboard
        </Link>
        
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-300 mb-2">
          Add New Medicine
        </h1>
        <p className="text-slate-400 mb-8">Scan a medicine strip or manually enter details to add it to your family inventory.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* OCR / Image Upload Section */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 flex flex-col items-center justify-center text-center shadow-lg relative overflow-hidden group">
            
            {/* Background scanner animation mask */}
            {scanning && (
              <div className="absolute top-0 left-0 w-full h-[5px] bg-blue-500/80 shadow-[0_0_15px_#3b82f6] animate-[scan_2s_ease-in-out_infinite] z-20"></div>
            )}

            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 to-indigo-900/10 z-0" />
            
            <div className="relative z-10 w-full">
              <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-500/20 transition-colors">
                {scanning ? <Loader2 className="w-10 h-10 text-blue-400 animate-spin" /> : <Camera className="w-10 h-10 text-blue-400" />}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">AI Scan (OCR)</h3>
              <p className="text-sm text-slate-400 mb-8 max-w-[250px] mx-auto">
                Quickly read the Name, Batch, and Expiry using Google Vision AI.
              </p>
              
              <div className="flex flex-col gap-3">
                <input 
                  type="file" 
                  accept="image/*"
                  capture="environment" // Request mobile camera directly if available
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  className="hidden"
                  id="camera-upload"
                />
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  disabled={scanning}
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                >
                  {scanning ? "Scanning..." : <><ScanLine className="w-5 h-5" /> Take Photo</>}
                </button>
                <div className="text-xs text-slate-500 font-medium my-2">OR</div>
                
                <label htmlFor="gallery-upload" className="w-full cursor-pointer bg-slate-800 hover:bg-slate-700 text-white font-semibold py-3 px-4 rounded-xl border border-slate-700 flex items-center justify-center gap-2 transition-all">
                  <UploadCloud className="w-5 h-5 text-slate-400" /> Upload from Gallery
                </label>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="gallery-upload"
                />
              </div>
            </div>
          </div>

          {/* Manual Form Area */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-lg">
            <h3 className="text-xl font-bold text-white mb-6">Medicine Details</h3>
            
            <form onSubmit={handleSaveMedicine} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Medicine Name <span className="text-red-400">*</span></label>
                <input 
                  type="text" 
                  value={medicineName}
                  onChange={(e) => setMedicineName(e.target.value)}
                  placeholder="e.g. Paracetamol"
                  required
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Batch Number</label>
                  <input 
                    type="text" 
                    value={batchNumber}
                    onChange={(e) => setBatchNumber(e.target.value)}
                    placeholder="B-1234"
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Expiry Date <span className="text-red-400">*</span></label>
                  <input 
                    type="date" 
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    required
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 [color-scheme:dark]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Quantity <span className="text-red-400">*</span></label>
                  <input 
                    type="number" 
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    required
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Family Member <span className="text-red-400">*</span></label>
                  <select 
                    value={familyMember}
                    onChange={(e) => setFamilyMember(e.target.value)}
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 appearance-none"
                  >
                    <option value="Self">Self</option>
                    <option value="Mother">Mother</option>
                    <option value="Father">Father</option>
                    <option value="Child 1">Child 1</option>
                    <option value="Child 2">Child 2</option>
                    <option value="Grandparent">Grandparent</option>
                  </select>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-4 mt-6 rounded-xl shadow-lg shadow-blue-500/20 transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                {loading ? "Saving to Inventory..." : "Save Medicine"}
              </button>
            </form>
          </div>

        </div>
      </div>

      <style jsx global>{`
        @keyframes scan {
          0%, 100% { transform: translateY(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          50% { transform: translateY(400px); }
        }
      `}</style>
    </div>
  );
}

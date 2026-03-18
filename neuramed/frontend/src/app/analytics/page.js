"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, TrendingUp, Users, Package, Leaf, ShieldCheck } from "lucide-react";
import Link from "next/link";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Line, Bar, Doughnut } from "react-chartjs-2";

// Register ChartJS Components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export default function AnalyticsDashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  // Mock Analytics Data
  const impactData = {
    totalDonated: 12450,
    activeNGOs: 84,
    familiesHelped: 3200,
    carbonSaved: "1,450 kg", // Prevented medical waste
  };

  // Chart 1: Monthly Donations Trend (Line Chart)
  const monthlyTrendData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    datasets: [
      {
        label: "Medicines Rescued (Units)",
        data: [400, 600, 800, 1100, 1500, 2200, 3100],
        borderColor: "rgba(59, 130, 246, 1)", // Blue 500
        backgroundColor: "rgba(59, 130, 246, 0.2)",
        tension: 0.4,
        fill: true,
      },
      {
        label: "Medicines Expired (Waste)",
        data: [300, 280, 250, 210, 150, 90, 40],
        borderColor: "rgba(239, 68, 68, 1)", // Red 500
        backgroundColor: "rgba(239, 68, 68, 0.1)",
        tension: 0.4,
      },
    ],
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "top", labels: { color: "#94a3b8", font: { family: "'Inter', sans-serif" } } },
      tooltip: { mode: "index", intersect: false },
    },
    scales: {
      y: { grid: { color: "rgba(30, 41, 59, 0.5)" }, ticks: { color: "#64748b" } },
      x: { grid: { display: false }, ticks: { color: "#64748b" } },
    },
    interaction: { mode: "nearest", axis: "x", intersect: false },
  };

  // Chart 2: Top Distributed Medicine Types (Doughnut Chart)
  const categoryData = {
    labels: ["Antibiotics", "Painkillers", "Vitamins", "Diabetes", "Other"],
    datasets: [
      {
        data: [35, 25, 20, 12, 8],
        backgroundColor: [
          "rgba(59, 130, 246, 0.8)",   // Blue
          "rgba(16, 185, 129, 0.8)",   // Emerald
          "rgba(245, 158, 11, 0.8)",   // Amber
          "rgba(139, 92, 246, 0.8)",   // Violet
          "rgba(100, 116, 139, 0.8)",  // Slate
        ],
        borderColor: "#0f172a",
        borderWidth: 2,
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "right", labels: { color: "#94a3b8", padding: 20 } },
    },
    cutout: "70%",
  };

  // Chart 3: Regional Impact (Bar Chart)
  const regionalData = {
    labels: ["North", "South", "East", "West", "Central"],
    datasets: [
      {
        label: "Successful Deliveries",
        data: [850, 1200, 600, 950, 400],
        backgroundColor: "rgba(16, 185, 129, 0.8)", // Emerald
        borderRadius: 6,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { grid: { color: "rgba(30, 41, 59, 0.5)" }, ticks: { color: "#64748b" } },
      x: { grid: { display: false }, ticks: { color: "#64748b" } },
    },
  };

  useEffect(() => {
    // Simulate loading to ensure nice mounting animation
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500 mb-4"></div>
        <p className="text-indigo-400 font-medium animate-pulse">Aggregating Impact Data...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-50 font-sans relative overflow-x-hidden">
      
      {/* Background glow effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10 p-6 sm:p-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
          <div>
            <Link href="/" className="inline-flex items-center text-slate-400 hover:text-white mb-6 transition-colors">
              <ArrowLeft className="w-5 h-5 mr-2" /> Back to Home
            </Link>
            <h1 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 mb-2">
              Global Impact Analytics
            </h1>
            <p className="text-slate-400 text-lg">Real-time data on how NEURAMED is saving lives and the environment.</p>
          </div>
          
          <div className="bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-xl px-4 py-2 flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span className="text-sm font-medium text-emerald-400">Live Data Sync</span>
          </div>
        </div>

        {/* Top KPI Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          
          <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden group hover:-translate-y-1 transition-transform cursor-default">
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-blue-500/10 rounded-full group-hover:bg-blue-500/20 transition-colors"></div>
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-blue-500/10 rounded-2xl">
                <Package className="w-7 h-7 text-blue-400" />
              </div>
              <span className="flex items-center text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full">
                <TrendingUp className="w-3 h-3 mr-1" /> +24%
              </span>
            </div>
            <p className="text-sm text-slate-400 font-medium mb-1">Total Meds Rescued</p>
            <h3 className="text-3xl font-black text-white">{impactData.totalDonated.toLocaleString()}</h3>
          </div>

          <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden group hover:-translate-y-1 transition-transform cursor-default">
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-emerald-500/10 rounded-full group-hover:bg-emerald-500/20 transition-colors"></div>
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-emerald-500/10 rounded-2xl">
                <Users className="w-7 h-7 text-emerald-400" />
              </div>
              <span className="flex items-center text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full">
                <TrendingUp className="w-3 h-3 mr-1" /> +12%
              </span>
            </div>
            <p className="text-sm text-slate-400 font-medium mb-1">Families Helped</p>
            <h3 className="text-3xl font-black text-white">{impactData.familiesHelped.toLocaleString()}</h3>
          </div>

          <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden group hover:-translate-y-1 transition-transform cursor-default">
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-purple-500/10 rounded-full group-hover:bg-purple-500/20 transition-colors"></div>
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-purple-500/10 rounded-2xl">
                <ShieldCheck className="w-7 h-7 text-purple-400" />
              </div>
            </div>
            <p className="text-sm text-slate-400 font-medium mb-1">Active NGO Partners</p>
            <h3 className="text-3xl font-black text-white">{impactData.activeNGOs}</h3>
          </div>

          <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden group hover:-translate-y-1 transition-transform cursor-default">
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-amber-500/10 rounded-full group-hover:bg-amber-500/20 transition-colors"></div>
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-amber-500/10 rounded-2xl">
                <Leaf className="w-7 h-7 text-amber-400" />
              </div>
            </div>
            <p className="text-sm text-slate-400 font-medium mb-1">Medical Waste Prevented</p>
            <h3 className="text-3xl font-black text-white">{impactData.carbonSaved}</h3>
          </div>

        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Trend Line Chart */}
          <div className="lg:col-span-2 bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 shadow-xl">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-white">Donation vs Waste Trend</h3>
              <p className="text-sm text-slate-400">Comparing rescued medicines against those that expired.</p>
            </div>
            <div className="h-[300px] w-full relative">
              <Line data={monthlyTrendData} options={lineOptions} />
            </div>
          </div>

          {/* Doughnut Chart */}
          <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col">
            <div className="mb-2">
              <h3 className="text-xl font-bold text-white">Top Categories</h3>
              <p className="text-sm text-slate-400">Distribution by medicine type.</p>
            </div>
            <div className="flex-grow flex items-center justify-center relative min-h-[250px] w-full max-w-[300px] mx-auto">
              <Doughnut data={categoryData} options={doughnutOptions} />
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-3xl font-black text-white">35%</span>
                <span className="text-xs text-blue-400 font-bold uppercase tracking-wider mt-1">Antibiotics</span>
              </div>
            </div>
          </div>

          {/* Bar Chart */}
          <div className="lg:col-span-3 bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 shadow-xl">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-white">Regional Deliveries</h3>
              <p className="text-sm text-slate-400">Total successful local area redistributions by region.</p>
            </div>
            <div className="h-[250px] w-full">
              <Bar data={regionalData} options={barOptions} />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

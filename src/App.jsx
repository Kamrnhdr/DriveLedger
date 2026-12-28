import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Leaf, BarChart3, ShieldCheck, Download, Search, PlusCircle,
  UserCircle, LogOut, ArrowRight, Zap, TrendingDown, Wallet, TreePine
} from 'lucide-react';
import jsPDF from 'jspdf';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { carData, calculateEmissions, calculateTax } from './utils/carbonEngine';

const generateId = () => Math.random().toString(36).substr(2, 9);

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function App() {
  const [view, setView] = useState('home');
  const [currentUser, setCurrentUser] = useState(null);

  const startDemo = () => {
    setCurrentUser(previous => previous || { id: generateId(), username: 'Demo visitor', vehicles: [] });
    setView('dashboard');
  };

  const logoutUser = () => {
    setCurrentUser(null);
    setView('home');
  };

  const updateUserVehicles = (newVehicle) => {
    setCurrentUser(previous => ({ ...previous, vehicles: [...previous.vehicles, newVehicle] }));
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-emerald-500 selection:text-white overflow-hidden">
      {/* Background ambient glow */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[120px]"></div>
      </div>

      <nav className="fixed top-0 w-full z-50 bg-[#020617]/70 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => setView('home')}
          >
            <div className="p-2.5 bg-gradient-to-br from-emerald-400/20 to-emerald-600/5 rounded-xl border border-emerald-500/20 group-hover:border-emerald-500/40 transition-colors">
              <Leaf className="w-6 h-6 text-emerald-400" />
            </div>
            <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-white">DriveLedger</span>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2 sm:gap-6">
            {currentUser ? (
              <div className="flex items-center gap-4">
                <button onClick={() => setView('dashboard')} className={`text-sm font-semibold transition ${view === 'dashboard' ? 'text-emerald-400' : 'text-slate-400 hover:text-white'}`}>Dashboard</button>
                <div className="w-px h-6 bg-slate-800"></div>
                <div className="hidden sm:flex items-center gap-2 text-sm font-medium text-slate-300">
                  <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
                    <UserCircle className="w-5 h-5 text-emerald-400" />
                  </div>
                  <span>{currentUser.username}</span>
                </div>
                <button aria-label="End demo session" onClick={logoutUser} className="text-slate-500 hover:text-red-400 transition ml-2">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <button onClick={startDemo} className="bg-emerald-500 hover:bg-emerald-400 text-[#020617] px-5 py-2.5 rounded-lg text-sm font-bold transition shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                  Explore demo
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </nav>

      <main className="relative z-10 pt-20">
        <AnimatePresence mode="wait">
          {view === 'home' && <HomeView key="home" onStart={startDemo} />}
          {view === 'dashboard' && currentUser && <DashboardView key="dashboard" user={currentUser} onAddVehicle={updateUserVehicles} />}
        </AnimatePresence>
      </main>
    </div>
  );
}

// --- Home View ---
function HomeView({ onStart }) {
  return (
    <motion.div initial="hidden" animate="visible" exit={{ opacity: 0 }} className="pb-24">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-12">
        <div className="absolute inset-0 z-0">
          <img src="/hero-bg.png" alt="Futuristic City" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/50 via-[#020617]/80 to-[#020617]"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-bold mb-8 backdrop-blur-md">
            <Zap className="w-4 h-4" /> Student project · Sustainable finance
          </motion.div>

          <motion.h1 variants={fadeIn} className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter text-white leading-[1.1] mb-6">
            Explore the Financial Impact of<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Vehicle Emissions</span>
          </motion.h1>

          <motion.p variants={fadeIn} className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto mb-10 font-light">
            DriveLedger is a FAST-NUCES student FinTech prototype. Compare estimated vehicle emissions and hypothetical carbon costs using transparent model assumptions.
          </motion.p>

          <motion.div variants={fadeIn}>
            <button onClick={onStart} className="group relative inline-flex items-center justify-center gap-3 bg-emerald-500 text-[#020617] px-8 py-4 rounded-xl text-lg font-bold overflow-hidden transition-transform hover:scale-105 shadow-[0_0_40px_rgba(16,185,129,0.4)]">
              <span className="relative z-10">Open interactive demo</span>
              <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-emerald-300 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Project context, rather than unverified impact counters */}
      <section className="relative z-20 max-w-6xl mx-auto px-4 -mt-20">
        <div className="bg-slate-900 border border-emerald-500/30 rounded-3xl p-6 md:p-8">
          <div className="text-sm font-bold tracking-wide uppercase text-emerald-400 mb-2">Educational prototype</div>
          <p className="text-white text-lg font-semibold">A model for exploring financial and environmental scenarios, not a live commercial service.</p>
          <p className="text-slate-400 mt-2">No adoption, realized savings, or measured emissions reductions are claimed. The hypothetical carbon price is PKR 500 per tonne; the emission factors are illustrative, not verified local factors. Outputs are not tax advice or compliance certification.</p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-32 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Why DriveLedger?</h2>
          <p className="text-slate-400">A hands-on demonstration of financial modeling, analytics and product design.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <BenefitCard
            icon={<Wallet />} color="from-emerald-500 to-teal-500"
            title="Compare hypothetical carbon costs"
            desc="Apply an illustrative price per tonne of emissions to compare different vehicle and mileage scenarios."
          />
          <BenefitCard
            icon={<TrendingDown />} color="from-blue-500 to-cyan-500"
            title="Model emissions"
            desc="Explore how mileage and vehicle type affect estimated emissions under the model assumptions."
          />
          <BenefitCard
            icon={<ShieldCheck />} color="from-purple-500 to-pink-500"
            title="Export scenario reports"
            desc="Create a downloadable PDF summarizing modeled emissions and hypothetical costs. Not an audited or certified report."
          />
        </div>
      </section>

      {/* What-If Simulator */}
      <section className="py-20 bg-slate-900/50 border-y border-white/5">
        <WhatIfSimulator />
      </section>

      {/* Team Section */}
      <section className="py-32 max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Project team</h2>
          <p className="text-slate-400">Three students exploring the intersection of financial technology and sustainability.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <TeamCard name="Kamran Haider" role="Strategy & Vision" initials="KH" />
          <TeamCard name="Muhammad Zikria" role="Product & Development" initials="MZ" />
          <TeamCard name="Hashir Ali" role="Carbon Model" initials="HA" />
        </div>
      </section>

      <footer className="max-w-7xl mx-auto px-4 py-12 border-t border-white/10 text-center text-slate-500">
        <p className="font-medium text-white mb-2">DriveLedger · Student FinTech portfolio</p>
        <p className="text-sm">Educational use only · Model outputs are illustrative.</p><a className="inline-block mt-3 text-emerald-400 underline" href="https://github.com/Kamrnhdr/DriveLedger">Project documentation on GitHub</a>
      </footer>
    </motion.div>
  );
}

function AnimatedNumber({ end, duration = 2000, prefix = '', suffix = '', decimals = 0 }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);

      // Ease out expo
      const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const currentVal = end * easeOut;

      setVal(currentVal);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setVal(end);
      }
    };

    requestAnimationFrame(animate);
  }, [end, duration]);

  return <>{prefix}{val.toLocaleString(undefined, { maximumFractionDigits: decimals, minimumFractionDigits: decimals })}{suffix}</>;
}

function BenefitCard({ icon, title, desc, color }) {
  return (
    <motion.div variants={fadeIn} whileHover={{ y: -5 }} className="bg-slate-900/50 border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all group">
      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${color} p-0.5 mb-6 shadow-lg group-hover:shadow-emerald-500/20 transition-shadow`}>
        <div className="w-full h-full bg-[#020617] rounded-[10px] flex items-center justify-center text-white">
          {icon}
        </div>
      </div>
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{desc}</p>
    </motion.div>
  );
}

function TeamCard({ name, role, initials }) {
  return (
    <div className="bg-[#0f172a]/80 backdrop-blur-md border border-white/5 rounded-2xl p-8 text-center hover:bg-[#1e293b]/80 transition-colors">
      <div className="w-24 h-24 mx-auto bg-gradient-to-br from-slate-700 to-slate-900 rounded-full flex items-center justify-center text-2xl font-bold text-white mb-4 border-2 border-emerald-500/30 shadow-inner">
        {initials}
      </div>
      <h4 className="text-lg font-bold text-white">{name}</h4>
      <div className="text-sm text-emerald-400 font-medium mt-1">{role}</div>
    </div>
  );
}

function WhatIfSimulator() {
  const [miles, setMiles] = useState(15000);
  const baseTons = (miles * 0.192) / 1000;
  const evTons = (miles * 0.05) / 1000;
  const taxSaved = calculateTax(baseTons) - calculateTax(evTons);

  return (
    <div className="max-w-4xl mx-auto px-4 text-center">
      <h2 className="text-3xl font-bold text-white mb-2">The EV Impact Simulator</h2>
      <p className="text-slate-400 mb-10">Compare hypothetical annual carbon costs for petrol and electric scenarios. Assumptions: petrol 0.192 kg/km, EV 0.05 kg/km, carbon price PKR 500/tCO₂. Actual factors and costs vary.</p>

      <div className="bg-[#0f172a] border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[80px]"></div>

        <div className="mb-12 relative z-10">
          <label className="block text-sm font-medium text-slate-400 mb-4 uppercase tracking-wider">Annual Mileage: {miles.toLocaleString()} km</label>
          <input
            type="range" min="1000" max="50000" step="500" value={miles}
            onChange={(e) => setMiles(Number(e.target.value))}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-8 relative z-10">
          <div className="bg-[#020617] border border-slate-800 p-6 rounded-2xl">
            <div className="text-slate-500 text-sm mb-1">Petrol scenario cost</div>
            <div className="text-3xl font-bold text-red-400">PKR {calculateTax(baseTons).toLocaleString(undefined, {maximumFractionDigits:0})}</div>
            <div className="text-sm text-slate-500 mt-2">{baseTons.toFixed(2)} tCO₂ estimated</div>
          </div>
          <div className="bg-emerald-950/20 border border-emerald-500/30 p-6 rounded-2xl">
            <div className="text-emerald-500 text-sm mb-1 font-medium">Electric scenario cost</div>
            <div className="text-3xl font-bold text-emerald-400">PKR {calculateTax(evTons).toLocaleString(undefined, {maximumFractionDigits:0})}</div>
            <div className="text-sm text-emerald-500/70 mt-2">{evTons.toFixed(2)} tCO₂ estimated</div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/5 relative z-10">
          <div className="text-slate-400 text-sm">Modeled annual cost difference</div>
          <div className="text-5xl font-black text-white mt-2"><AnimatedNumber prefix="PKR " end={taxSaved} duration={500} /></div>
          <div className="text-emerald-400 text-sm font-medium mt-2 flex items-center justify-center gap-1">
            <TreePine className="w-4 h-4" /> {(baseTons - evTons).toFixed(2)} tCO₂ estimated difference
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Dashboard View ---
function DashboardView({ user, onAddVehicle }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCar, setSelectedCar] = useState(null);
  const [mileage, setMileage] = useState('');

  const filteredCars = carData.filter(car => `${car.company} ${car.model}`.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleAddVehicle = (e) => {
    e.preventDefault();
    if (!selectedCar || !mileage) return;
    const distance = parseFloat(mileage);
    if (!Number.isFinite(distance) || distance <= 0) return;
    const emData = calculateEmissions(distance, selectedCar.type, selectedCar.efficiencyFactor);
    const newVehicle = {
      id: generateId(), car: selectedCar, distance, emissions: emData, tax: calculateTax(emData.tons), timestamp: new Date().toISOString()
    };
    onAddVehicle(newVehicle);
    setSelectedCar(null); setSearchTerm(''); setMileage('');
  };

  const totalEmissions = user.vehicles.reduce((sum, v) => sum + v.emissions.tons, 0);
  const totalTax = user.vehicles.reduce((sum, v) => sum + v.tax, 0);
  const averageDriverTons = 4.6;
  const comparisonPercent = totalEmissions ? ((totalEmissions - averageDriverTons) / averageDriverTons * 100) : 0;
  const isGood = comparisonPercent <= 0;

  // Green Score (0-100) logic
  const maxScoreEmissions = 8; // >8 is score 0
  const rawScore = 100 - (totalEmissions / maxScoreEmissions) * 100;
  const greenScore = totalEmissions === 0 ? 100 : Math.max(0, Math.min(100, Math.round(rawScore)));

  const chartData = user.vehicles.map(v => ({
    name: `${v.car.company} ${v.car.model}`,
    Emissions: parseFloat(v.emissions.tons.toFixed(2)),
  }));

  const pieData = user.vehicles.map(v => ({
    name: v.car.model, value: v.emissions.tons
  }));
  const COLORS = ['#10b981', '#34d399', '#059669', '#047857', '#064e3b'];

  const exportReport = async () => {
    const doc = new jsPDF();
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.setTextColor(16, 185, 129); // emerald-500
    doc.text("DRIVELEDGER SCENARIO REPORT", 20, 20);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.setTextColor(50, 50, 50);
    doc.text(`Scenario: ${user.username}`, 20, 35);
    doc.text(`Date Generated: ${new Date().toLocaleDateString()}`, 20, 42);

    doc.setDrawColor(200, 200, 200);
    doc.line(20, 50, 190, 50);

    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(0, 0, 0);
    doc.text("EXECUTIVE SUMMARY", 20, 65);

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");

    // Generate fleet list string securely
    const fleetNames = user.vehicles.length > 0
      ? user.vehicles.map(v => `${v.car.company} ${v.car.model} (${v.car.type})`).join(', ')
      : 'no active vehicles';

    const professionalStatement = `Educational model only. The selected vehicles (${fleetNames}) have modeled annual emissions of ${totalEmissions.toFixed(2)} tCO2 and a hypothetical carbon cost of PKR ${totalTax.toFixed(0)} at PKR 500 per tonne. Inputs and factors are illustrative; this is not an official tax assessment or audited emissions report.`;

    // Wrap text to fit page width
    const splitStatement = doc.splitTextToSize(professionalStatement, 170);
    doc.text(splitStatement, 20, 75);

    // Calculate new Y position based on how many lines the paragraph took
    let currentY = 75 + (splitStatement.length * 6) + 10;

    doc.line(20, currentY, 190, currentY);

    currentY += 15;
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("VEHICLE FLEET LOG", 20, currentY);

    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    currentY += 10;

    if (user.vehicles.length === 0) {
      doc.text("No vehicles logged.", 20, currentY);
    } else {
      user.vehicles.forEach((v, i) => {
        if (currentY > 270) {
          doc.addPage();
          currentY = 20;
        }
        doc.setFont("helvetica", "bold");
        doc.text(`${i+1}. ${v.car.company} ${v.car.model} (${v.car.type})`, 20, currentY);
        doc.setFont("helvetica", "normal");
        doc.text(`Distance: ${v.distance.toLocaleString()} km`, 30, currentY + 6);
        doc.text(`Carbon Footprint: ${v.emissions.tons.toFixed(2)} tCO2`, 30, currentY + 12);
        doc.text(`Modeled cost: PKR ${v.tax.toFixed(0)}`, 30, currentY + 18);
        currentY += 28;
      });
    }

    if (currentY > 240) {
      doc.addPage();
      currentY = 20;
    }

    doc.line(20, currentY + 10, 190, currentY + 10);
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("MODEL ASSUMPTIONS", 20, currentY + 25);
    doc.setFontSize(10);
    doc.setFont("helvetica", "italic");
    doc.setTextColor(100, 100, 100);
    doc.text("Illustrative factors; no independent validation claimed.", 20, currentY + 33);
    doc.text("Formula: E = A × EF × (1 - ER)", 20, currentY + 39);
    doc.text("Carbon price assumption: PKR 500/tCO2. Not tax advice.", 20, currentY + 45);

    const fileName = `DriveLedger_Scenario_Report.pdf`;

    try {
      if (window.showSaveFilePicker) {
        const handle = await window.showSaveFilePicker({
          suggestedName: fileName,
          types: [{
            description: 'PDF Document',
            accept: { 'application/pdf': ['.pdf'] },
          }],
        });
        const writable = await handle.createWritable();
        await writable.write(doc.output('blob'));
        await writable.close();
      } else {
        doc.save(fileName);
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        doc.save(fileName);
      }
    }
  };

  return (
    <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="pt-6 pb-20 max-w-7xl mx-auto px-4">

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Carbon Wallet</h2>
          <p className="text-slate-400 mt-1">Temporary browser session · No account or personal details needed.</p>
        </div>
        <button onClick={exportReport} className="flex items-center gap-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-5 py-2.5 rounded-xl font-medium transition">
          <Download className="w-4 h-4" /> Download scenario report
        </button>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">

        {/* Left Column: KPI Cards & Form */}
        <div className="lg:col-span-4 space-y-6">

          {/* Main KPI Card */}
          <div className="bg-gradient-to-br from-[#0f172a] to-[#020617] border border-white/10 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-[60px] ${isGood ? 'bg-emerald-500/20' : 'bg-red-500/20'}`}></div>
            <div className="relative z-10">
              <div className="text-slate-400 text-sm font-medium mb-1">Modeled annual carbon cost</div>
              <div className="text-5xl font-black text-white tracking-tighter mb-4">
                <span className="text-2xl font-bold text-slate-500 mr-1">PKR</span>
                {totalTax.toLocaleString(undefined, {maximumFractionDigits:0})}
              </div>

              <div className="flex items-center justify-between py-3 border-t border-white/5">
                <div className="text-sm text-slate-400">Estimated emissions</div>
                <div className="text-lg font-bold text-white">{totalEmissions.toFixed(2)} tCO₂</div>
              </div>

              {totalEmissions > 0 && (
                <div className={`mt-2 p-3 rounded-xl border flex items-start gap-3 ${isGood ? 'bg-emerald-950/30 border-emerald-500/20 text-emerald-400' : 'bg-red-950/30 border-red-500/20 text-red-400'}`}>
                  {isGood ? <TrendingDown className="w-5 h-5 shrink-0" /> : <TrendingDown className="w-5 h-5 shrink-0 rotate-180" />}
                  <div className="text-sm">
                    <span className="font-bold">{Math.abs(comparisonPercent).toFixed(1)}% {isGood ? 'below' : 'above'}</span> illustrative 4.6 tCO₂ reference.
                    {' This is not a tax assessment.'}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Green Score Card */}
          <div className="bg-[#0f172a] border border-white/10 rounded-3xl p-6 flex items-center justify-between">
            <div>
              <div className="text-slate-400 text-sm font-medium mb-1">Illustrative score</div>
              <div className="text-3xl font-black text-white">{user.vehicles.length ? greenScore : "—"}<span className="text-sm text-slate-500">/100</span></div>
            </div>
            <div className="relative w-16 h-16 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="32" cy="32" r="28" stroke="#1e293b" strokeWidth="6" fill="none" />
                <circle cx="32" cy="32" r="28" stroke={isGood ? '#10b981' : '#ef4444'} strokeWidth="6" fill="none" strokeDasharray="175" strokeDashoffset={175 - (175 * greenScore) / 100} className="transition-all duration-1000" />
              </svg>
              <Leaf className={`absolute w-6 h-6 ${isGood ? 'text-emerald-400' : 'text-red-400'}`} />
            </div>
          </div>

          {/* Add Vehicle Form */}
          <div className="bg-[#0f172a] border border-white/10 rounded-3xl p-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <PlusCircle className="w-5 h-5 text-emerald-500" /> Log Activity
            </h3>
            <form onSubmit={handleAddVehicle} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">Vehicle Model</label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                  <input type="text" placeholder="Search (e.g. Tesla)" className="w-full bg-[#020617] border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" value={searchTerm} onChange={(e) => { setSearchTerm(e.target.value); setSelectedCar(null); }} />
                </div>
                {searchTerm && !selectedCar && (
                  <div className="mt-2 max-h-40 overflow-y-auto bg-slate-800 border border-slate-700 rounded-xl shadow-xl absolute z-20 w-64">
                    {filteredCars.map(car => (
                      <div key={car.id} className="px-4 py-2 hover:bg-slate-700 cursor-pointer text-sm flex justify-between items-center" onClick={() => { setSelectedCar(car); setSearchTerm(`${car.company} ${car.model}`); }}>
                        <span className="text-white">{car.company} {car.model}</span>
                        <span className="text-[10px] uppercase bg-slate-900 px-2 py-0.5 rounded text-emerald-400">{car.type}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">Annual distance (km)</label>
                <input type="number" min="1" step="any" required placeholder="e.g. 15000" className="w-full bg-[#020617] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" value={mileage} onChange={(e) => setMileage(e.target.value)} />
              </div>

              <button type="submit" disabled={!selectedCar || !mileage} className="w-full bg-slate-800 hover:bg-emerald-500 text-white hover:text-[#020617] font-bold py-3 rounded-xl transition duration-300 disabled:opacity-50 disabled:hover:bg-slate-800 disabled:hover:text-white">
                Process Record
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Charts */}
        <div className="lg:col-span-8 space-y-6">
          {user.vehicles.length === 0 ? (
            <div className="bg-[#0f172a] border border-white/10 rounded-3xl h-full min-h-[400px] flex flex-col items-center justify-center text-slate-500 p-8 text-center">
              <div className="w-20 h-20 bg-slate-800/50 rounded-full flex items-center justify-center mb-4">
                <BarChart3 className="w-10 h-10 text-slate-600" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">No vehicle scenarios yet</h3>
              <p className="max-w-sm">Add a vehicle and annual mileage to see modeled emissions, charts and a downloadable scenario report.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">

              {/* Bar Chart */}
              <div className="md:col-span-2 bg-[#0f172a] border border-white/10 rounded-3xl p-6 shadow-xl">
                <h3 className="font-bold text-white mb-6">Emissions Overview</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                      <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip cursor={{fill: '#1e293b'}} contentStyle={{ backgroundColor: '#020617', borderColor: '#1e293b', borderRadius: '12px' }} itemStyle={{ color: '#10b981', fontWeight: 'bold' }} />
                      <Bar dataKey="Emissions" fill="#10b981" radius={[6, 6, 0, 0]} barSize={40} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Doughnut Chart */}
              <div className="bg-[#0f172a] border border-white/10 rounded-3xl p-6 shadow-xl flex flex-col">
                <h3 className="font-bold text-white mb-4">Fleet Composition (tCO₂)</h3>
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={pieData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" stroke="none">
                        {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: '#020617', borderColor: '#1e293b', borderRadius: '12px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Suggestions */}
              <div className="bg-[#0f172a] border border-white/10 rounded-3xl p-6 shadow-xl">
                <h3 className="font-bold text-white mb-4">Scenario insights</h3>
                <div className="space-y-3">
                  {!isGood && (
                    <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl">
                      <div className="text-red-400 font-bold text-sm mb-1">Higher modeled emissions</div>
                      <div className="text-xs text-slate-400">A 15% mileage reduction lowers modeled cost by approx. PKR {(totalTax * 0.15).toFixed(0)} annually.</div>
                    </div>
                  )}
                  {user.vehicles.some(v => v.car.type === 'Petrol') && (
                    <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl">
                      <div className="text-emerald-400 font-bold text-sm mb-1">EV Transition Value</div>
                      <div className="text-xs text-slate-400">Under these illustrative factors, equal mileage in an EV has about 74% lower modeled emissions than petrol.</div>
                    </div>
                  )}
                  <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-xl">
                    <div className="text-blue-400 font-bold text-sm mb-1">Mileage sensitivity</div>
                    <div className="text-xs text-slate-400">A 10% mileage reduction gives a 10% modeled emissions reduction, all else equal.</div>
                  </div>
                </div>
              </div>

            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

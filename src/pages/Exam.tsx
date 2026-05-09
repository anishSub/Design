import React from 'react';
import { Link } from 'react-router-dom';

const Exam: React.FC = () => {
  return (
    <div className="text-on-background min-h-screen flex flex-col bg-[#f0f8ff]">
      {/* Progress Bar (Topmost) */}
      <div className="fixed top-0 left-0 w-full h-1 z-[60] bg-surface-container">
        <div className="h-full bg-gradient-to-r from-primary to-primary-container w-[15%] progress-glow"></div>
      </div>

      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl shadow-sm dark:shadow-none mt-1">
        <div className="flex justify-between items-center px-6 py-4 w-full">
          {/* Brand & Context */}
          <div className="flex flex-col">
            <span className="text-lg font-bold text-blue-900 dark:text-blue-100 tracking-tight">NCLEX Master</span>
            <span className="font-sans text-xs font-medium tracking-tight text-slate-500 uppercase">Adaptive CAT Exam</span>
          </div>

          {/* Exam Metadata (Central Anchor) */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3 px-4 py-2 bg-surface-container rounded-full">
              <span aria-hidden="true" className="material-symbols-outlined text-primary text-sm">timer</span>
              <span className="font-mono font-bold text-primary">4:32:15</span>
              <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Remaining</span>
            </div>
            <div className="hidden md:flex flex-col items-center">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Progress</span>
              <span className="text-sm font-bold text-primary">Question 23 of 150</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-full text-slate-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors scale-95 active:duration-150" title="Pause Exam">
              <span aria-hidden="true" className="material-symbols-outlined">pause_circle</span>
            </button>
            <Link to="/dashboard" className="flex items-center gap-2 px-4 py-2 rounded-full text-slate-500 hover:bg-red-50 hover:text-error transition-colors scale-95 active:duration-150" title="Exit">
              <span aria-hidden="true" className="material-symbols-outlined">logout</span>
              <span className="text-sm font-bold">Exit</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Exam Canvas */}
      <main className="flex-1 mt-24 mb-32 px-6 max-w-5xl mx-auto w-full">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* Left Side: Question Narrative */}
          <div className="w-full md:w-3/5 space-y-6">
            {/* Clinical Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container rounded-full">
              <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center">
                <span aria-hidden="true" className="material-symbols-outlined text-[14px] text-secondary">medical_information</span>
              </div>
              <span className="text-[11px] font-bold text-secondary uppercase tracking-widest">Clinical Judgment</span>
            </div>

            {/* Scenario Card */}
            <section className="bg-surface-container-lowest p-8 rounded-lg shadow-sm">
              <h2 className="text-2xl font-bold text-primary mb-6 leading-snug">Patient Assessment & Intervention</h2>
              <p className="text-[1.2rem] text-on-surface leading-[1.6] font-body">
                A nurse is caring for a 68-year-old client who was admitted with a diagnosis of acute decompensated heart failure. The client reports increasing shortness of breath and orthopnea. Upon assessment, the nurse notes bilateral 3+ pitting edema in the lower extremities and crackles in the lung bases.
                <br /><br />
                Which of the following nursing actions should be prioritized in the immediate plan of care?
                <span className="block mt-4 p-4 bg-surface-container-low rounded-md border-l-4 border-primary italic text-base">
                  Select all that apply.
                </span>
              </p>
            </section>
          </div>

          {/* Right Side: Interaction Area */}
          <aside className="w-full md:w-2/5 space-y-4">
            <div className="bg-surface-container-highest/30 p-6 rounded-lg backdrop-blur-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xs font-bold text-primary uppercase tracking-widest">Response Options</h3>
                <span className="px-2 py-1 bg-primary text-white text-[10px] font-bold rounded-full">3 Selected</span>
              </div>

              {/* SATA Options */}
              <div className="space-y-3">
                {/* Option 1 */}
                <label className="group flex items-center p-4 bg-surface-container-lowest rounded-xl cursor-pointer hover:bg-white transition-all border-2 border-transparent active:scale-[0.98]">
                  <div className="relative flex items-center justify-center w-6 h-6 border-2 border-outline-variant rounded group-hover:border-primary transition-colors">
                    <input type="checkbox" className="absolute opacity-0 w-full h-full cursor-pointer" />
                    <span aria-hidden="true" className="material-symbols-outlined text-primary text-lg hidden">check</span>
                  </div>
                  <span className="ml-4 text-sm font-medium text-on-surface">Administer prescribed intravenous furosemide.</span>
                </label>

                {/* Option 2 (Selected State) */}
                <label className="group flex items-center p-4 bg-primary-container text-white rounded-xl cursor-pointer transition-all border-2 border-primary active:scale-[0.98]">
                  <div className="relative flex items-center justify-center w-6 h-6 bg-white rounded transition-colors">
                    <input type="checkbox" defaultChecked className="absolute opacity-0 w-full h-full cursor-pointer" />
                    <span aria-hidden="true" className="material-symbols-outlined text-primary text-lg">check</span>
                  </div>
                  <span className="ml-4 text-sm font-bold">Elevate the head of the bed to high-Fowler's position.</span>
                </label>

                {/* Option 3 (Selected State) */}
                <label className="group flex items-center p-4 bg-primary-container text-white rounded-xl cursor-pointer transition-all border-2 border-primary active:scale-[0.98]">
                  <div className="relative flex items-center justify-center w-6 h-6 bg-white rounded transition-colors">
                    <input type="checkbox" defaultChecked className="absolute opacity-0 w-full h-full cursor-pointer" />
                    <span aria-hidden="true" className="material-symbols-outlined text-primary text-lg">check</span>
                  </div>
                  <span className="ml-4 text-sm font-bold">Monitor strict intake and output every hour.</span>
                </label>

                {/* Option 4 */}
                <label className="group flex items-center p-4 bg-surface-container-lowest rounded-xl cursor-pointer hover:bg-white transition-all border-2 border-transparent active:scale-[0.98]">
                  <div className="relative flex items-center justify-center w-6 h-6 border-2 border-outline-variant rounded group-hover:border-primary transition-colors">
                    <input type="checkbox" className="absolute opacity-0 w-full h-full cursor-pointer" />
                    <span aria-hidden="true" className="material-symbols-outlined text-primary text-lg hidden">check</span>
                  </div>
                  <span className="ml-4 text-sm font-medium text-on-surface">Encourage the client to increase oral fluid intake.</span>
                </label>

                {/* Option 5 (Selected State) */}
                <label className="group flex items-center p-4 bg-primary-container text-white rounded-xl cursor-pointer transition-all border-2 border-primary active:scale-[0.98]">
                  <div className="relative flex items-center justify-center w-6 h-6 bg-white rounded transition-colors">
                    <input type="checkbox" defaultChecked className="absolute opacity-0 w-full h-full cursor-pointer" />
                    <span aria-hidden="true" className="material-symbols-outlined text-primary text-lg">check</span>
                  </div>
                  <span className="ml-4 text-sm font-bold">Apply oxygen via nasal cannula as titrated to SaO2.</span>
                </label>
              </div>
            </div>

            {/* Accessibility Tip */}
            <div className="p-4 flex gap-3 text-slate-400">
              <span aria-hidden="true" className="material-symbols-outlined text-sm">info</span>
              <p className="text-[11px] font-medium leading-tight">Review all options carefully. SATA questions require identifying every correct intervention mentioned in the clinical guideline.</p>
            </div>
          </aside>
        </div>
      </main>

      {/* BottomNavBar (Footer Actions) */}
      <footer className="fixed bottom-0 left-0 w-full flex justify-between items-center px-8 py-6 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-[0_-4px_20px_0_rgba(0,0,0,0.05)] z-50">
        {/* Left: Navigation */}
        <div className="flex items-center gap-6">
          <button className="flex flex-col items-center justify-center text-slate-300 dark:text-slate-600 p-2 cursor-not-allowed transition-all opacity-50" disabled>
            <span aria-hidden="true" className="material-symbols-outlined mb-1">arrow_back</span>
            <span className="font-sans text-[10px] uppercase font-bold tracking-widest">Previous</span>
          </button>

          <label className="flex items-center gap-3 px-6 py-3 rounded-full hover:bg-surface-container transition-all cursor-pointer group">
            <div className="w-5 h-5 border-2 border-outline-variant rounded-full flex items-center justify-center group-hover:border-secondary transition-colors">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-2.5 h-2.5 bg-secondary rounded-full opacity-0 peer-checked:opacity-100 transition-opacity"></div>
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-slate-500">Flag</span>
              <span className="text-[9px] text-slate-400 font-medium">Review later</span>
            </div>
          </label>
        </div>

        {/* Right: Primary Action */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col items-end mr-4">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Confidence Score</span>
            <div className="flex gap-1 mt-1">
              <div className="w-3 h-1 bg-tertiary-fixed rounded-full"></div>
              <div className="w-3 h-1 bg-tertiary-fixed rounded-full"></div>
              <div className="w-3 h-1 bg-surface-container rounded-full"></div>
            </div>
          </div>

          <Link to="/exam/results" className="flex items-center gap-3 bg-gradient-to-br from-primary to-primary-container text-white rounded-full px-10 py-4 shadow-lg shadow-blue-200 transition-all hover:shadow-xl active:scale-95 group">
            <span className="font-sans text-xs uppercase font-bold tracking-widest">Submit Answer</span>
            <span aria-hidden="true" className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">check_circle</span>
          </Link>
        </div>
      </footer>

      {/* Decorative Clinical Element */}
      <div className="fixed top-1/2 -right-24 -translate-y-1/2 opacity-[0.03] pointer-events-none select-none">
        <span aria-hidden="true" className="material-symbols-outlined text-[400px]">monitor_heart</span>
      </div>
    </div>
  );
};

export default Exam;

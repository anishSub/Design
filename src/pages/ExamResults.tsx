import React from 'react';
import { Link } from 'react-router-dom';

const ExamResults: React.FC = () => {
  return (
    <div className="text-on-surface bg-surface min-h-screen flex flex-col">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-white/70 dark:bg-blue-950/70 backdrop-blur-xl shadow-sm dark:shadow-none font-sans antialiased text-sm tracking-tight">
        <div className="flex justify-between items-center w-full px-6 py-3 max-w-7xl mx-auto">
          <div className="text-xl font-bold tracking-tighter text-blue-900 dark:text-blue-100">NCLEX Prep</div>
          <div className="hidden md:flex items-center gap-8">
            <Link to="/dashboard" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors">Dashboard</Link>
            <Link to="/exam" className="text-blue-700 dark:text-blue-300 font-semibold border-b-2 border-blue-700 dark:border-blue-300 pb-1">Exams</Link>
            <Link to="/practice" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors">Study Hub</Link>
            <Link to="/profile" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors">Performance</Link>
          </div>
          <div className="flex items-center gap-4">
            <button
              aria-label="Notifications"
              title="Notifications"
              className="p-2 hover:bg-blue-50/50 dark:hover:bg-blue-900/30 rounded-lg transition-all duration-300 ease-in-out active:scale-95 focus-visible:ring-2 focus-visible:ring-primary outline-none"
            >
              <span className="material-symbols-outlined text-blue-900 dark:text-blue-200" aria-hidden="true">notifications</span>
            </button>
            <Link
              to="/profile"
              aria-label="User Profile"
              title="User Profile"
              className="p-2 hover:bg-blue-50/50 dark:hover:bg-blue-900/30 rounded-lg transition-all duration-300 ease-in-out active:scale-95 focus-visible:ring-2 focus-visible:ring-primary outline-none"
            >
              <span className="material-symbols-outlined text-blue-900 dark:text-blue-200" aria-hidden="true">account_circle</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-24 pb-20 px-6 max-w-7xl mx-auto w-full">

        {/* Header Badge Section */}
        <header className="flex flex-col md:flex-row items-center justify-between gap-12 mb-16">
          <div className="relative group">
            <div className="w-48 h-48 rounded-full border-[6px] border-tertiary-fixed flex items-center justify-center success-glow bg-surface-container-lowest">
              <div className="text-center">
                <span className="block text-5xl font-extrabold text-tertiary-container tracking-widest">PASS</span>
                <span className="text-xs font-bold uppercase tracking-tighter text-secondary opacity-60">Verified Result</span>
              </div>
            </div>
            <div className="absolute -bottom-2 -right-2 bg-primary text-white p-2 rounded-full shadow-lg">
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-primary mb-4 leading-tight">Exam Complete:<br /><span className="text-secondary">NCLEX-RN Diagnostic</span></h1>
            <div className="flex flex-wrap gap-8 justify-center md:justify-start items-center">
              <div>
                <div className="text-3xl font-bold text-on-surface">0.45</div>
                <div className="text-xs uppercase tracking-widest text-secondary font-semibold">Final Theta Score</div>
              </div>
              <div className="w-px h-10 bg-outline-variant/30 hidden sm:block"></div>
              <div className="max-w-xs">
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  95% Confidence Interval reached after 150 items. Performance significantly exceeds the required competence threshold.
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Bento Grid Analytics */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {/* Ability Trend (Mini Chart) */}
          <div className="col-span-1 md:col-span-1 bg-surface-container-lowest p-6 rounded-lg shadow-sm border border-outline-variant/10">
            <div className="flex justify-between items-start mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">Ability Trend</span>
              <span className="material-symbols-outlined text-secondary text-xl">trending_up</span>
            </div>
            <div className="h-16 w-full flex items-end gap-1">
              <div className="bg-surface-variant w-full h-[20%] rounded-t-sm"></div>
              <div className="bg-surface-variant w-full h-[35%] rounded-t-sm"></div>
              <div className="bg-surface-variant w-full h-[30%] rounded-t-sm"></div>
              <div className="bg-primary-container w-full h-[55%] rounded-t-sm"></div>
              <div className="bg-primary-container w-full h-[75%] rounded-t-sm"></div>
              <div className="bg-tertiary-fixed-dim w-full h-[90%] rounded-t-sm"></div>
            </div>
            <div className="mt-4 text-sm font-medium text-tertiary">Consistent Growth</div>
          </div>

          {/* Strongest Category */}
          <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm border border-outline-variant/10">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">Strongest</span>
              <div className="bg-tertiary/10 p-2 rounded-full">
                <span className="material-symbols-outlined text-tertiary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>trophy</span>
              </div>
            </div>
            <div className="text-xl font-bold text-on-surface mb-1">Fundamentals</div>
            <div className="text-xs text-on-surface-variant">88% Mastery Level</div>
          </div>

          {/* Weakest Category */}
          <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm border border-outline-variant/10">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">Focus Required</span>
              <div className="bg-error/10 p-2 rounded-full">
                <span className="material-symbols-outlined text-error text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>target</span>
              </div>
            </div>
            <div className="text-xl font-bold text-on-surface mb-1">Pharmacology</div>
            <div className="text-xs text-on-surface-variant">45% Mastery Level</div>
          </div>

          {/* Avg Time */}
          <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm border border-outline-variant/10">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">Avg. Pace</span>
              <div className="bg-secondary/10 p-2 rounded-full">
                <span className="material-symbols-outlined text-secondary text-lg">schedule</span>
              </div>
            </div>
            <div className="text-xl font-bold text-on-surface mb-1">1m 24s</div>
            <div className="text-xs text-on-surface-variant">Per Question</div>
          </div>
        </section>

        {/* Modern Ability Chart Section */}
        <section className="bg-surface-container-lowest p-8 rounded-lg shadow-sm border border-outline-variant/10 mb-12">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-xl font-bold text-primary">Ability Progression (Theta Analysis)</h2>
            <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-on-surface-variant">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-primary rounded-full"></span> Your Ability
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-[2px] bg-error"></span> Pass Threshold
              </div>
            </div>
          </div>

          <div className="relative h-[300px] w-full border-l border-b border-outline-variant/20">
            {/* Grid Lines */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
              <div className="w-full border-t border-outline-variant/5"></div>
              <div className="w-full border-t border-outline-variant/5"></div>
              <div className="w-full border-t border-error/40 z-10"></div> {/* 0.0 Threshold Line */}
              <div className="w-full border-t border-outline-variant/5"></div>
              <div className="w-full border-t border-outline-variant/5"></div>
            </div>

            {/* Chart Visual (SVG) */}
            <svg className="absolute inset-0 w-full h-full preserve-3d" preserveAspectRatio="none" viewBox="0 0 1000 300">
              <defs>
                <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-primary, #00346f)" stopOpacity="0.1"></stop>
                  <stop offset="100%" stopColor="var(--color-primary, #00346f)" stopOpacity="0"></stop>
                </linearGradient>
              </defs>
              <path d="M0,200 Q50,190 100,210 T200,180 T300,190 T400,150 T500,120 T600,130 T700,90 T800,100 T900,60 T1000,50 L1000,300 L0,300 Z" fill="url(#chartGradient)"></path>
              <path d="M0,200 Q50,190 100,210 T200,180 T300,190 T400,150 T500,120 T600,130 T700,90 T800,100 T900,60 T1000,50" fill="none" stroke="#00346f" strokeWidth="3"></path>
            </svg>

            <div className="absolute top-1/2 -left-12 -translate-y-1/2 text-[10px] font-bold uppercase -rotate-90 text-secondary">Theta Scale</div>
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase text-secondary">Items (1-150)</div>
          </div>
        </section>

        {/* AI Recommendations & Category Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* AI Recommendation Card */}
          <div className="bg-primary-container p-8 rounded-lg text-white flex flex-col justify-center relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <span className="material-symbols-outlined text-secondary-fixed">neurology</span>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-on-primary-container">Adaptive AI Insight</span>
              </div>
              <p className="text-xl font-medium leading-relaxed mb-8">
                "Based on your Rasch model analysis, focus your next 3 practice sessions on <span className="text-secondary-fixed font-bold">Pharmacology</span> and <span className="text-secondary-fixed font-bold">Med-Surg</span>. Your Fundamentals knowledge is high-grade."
              </p>
              <div className="flex gap-4">
                <Link to="/practice" className="bg-white text-primary px-6 py-3 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-surface-variant transition-colors">Start Targeted Drill</Link>
              </div>
            </div>
            {/* Decorative AI Pattern */}
            <div className="absolute top-0 right-0 opacity-10 scale-150">
              <span className="material-symbols-outlined text-[200px]">network_node</span>
            </div>
          </div>

          {/* Category Progress */}
          <div className="bg-surface-container-lowest p-8 rounded-lg shadow-sm border border-outline-variant/10">
            <h3 className="text-lg font-bold text-primary mb-8">Category Breakdown</h3>
            <div className="space-y-8">
              {/* Pharmacology */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider">
                  <span className="text-on-surface">Pharmacology</span>
                  <span className="text-error">45%</span>
                </div>
                <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                  <div className="h-full bg-error rounded-full" style={{ width: '45%' }}></div>
                </div>
              </div>

              {/* Med-Surg */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider">
                  <span className="text-on-surface">Med-Surg</span>
                  <span className="text-secondary-container text-secondary">62%</span>
                </div>
                <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                  <div className="h-full bg-secondary rounded-full" style={{ width: '62%' }}></div>
                </div>
              </div>

              {/* Fundamentals */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider">
                  <span className="text-on-surface">Fundamentals</span>
                  <span className="text-tertiary">88%</span>
                </div>
                <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                  <div className="h-full bg-tertiary rounded-full" style={{ width: '88%' }}></div>
                </div>
              </div>

              {/* Maternal-Newborn */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider">
                  <span className="text-on-surface">Maternal-Newborn</span>
                  <span className="text-tertiary">75%</span>
                </div>
                <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                  <div className="h-full bg-tertiary-fixed-variant rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Footer */}
        <footer className="flex flex-col sm:flex-row justify-center gap-4 py-8">
          <button className="bg-primary text-white px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest hover:shadow-xl transition-all flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-lg">download</span> Download PDF Report
          </button>
          <Link to="/exam" className="bg-surface-container-high text-primary px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-surface-variant transition-all flex items-center justify-center gap-2 border border-outline-variant/30">
            <span className="material-symbols-outlined text-lg">refresh</span> Retake Exam
          </Link>
          <Link to="/practice" className="bg-surface-container-high text-primary px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-surface-variant transition-all flex items-center justify-center gap-2 border border-outline-variant/30">
            <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span> Practice Weak Areas
          </Link>
        </footer>
      </main>

      {/* Global Footer */}
      <footer className="bg-slate-50 dark:bg-slate-900 w-full py-12 px-6 mt-auto border-t border-slate-200/50 dark:border-slate-800/50 font-sans text-xs uppercase tracking-widest">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 max-w-7xl mx-auto text-slate-600 dark:text-slate-400">
          <div>© 2024 Clinical Sanctuary. All rights reserved. Medical licensure preparation via editorial-grade analytics.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-blue-700 dark:hover:text-blue-300 underline underline-offset-4 transition-opacity">Privacy Policy</a>
            <a href="#" className="hover:text-blue-700 dark:hover:text-blue-300 underline underline-offset-4 transition-opacity">Terms of Service</a>
            <a href="#" className="hover:text-blue-700 dark:hover:text-blue-300 underline underline-offset-4 transition-opacity">Support</a>
            <a href="#" className="hover:text-blue-700 dark:hover:text-blue-300 underline underline-offset-4 transition-opacity">Institutional Access</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ExamResults;

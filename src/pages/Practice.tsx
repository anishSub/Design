import React from 'react';
import { Link } from 'react-router-dom';

const Practice: React.FC = () => {
  return (
    <div className="bg-surface font-body text-on-surface">
      {/* TopAppBar Shared Component */}
      <nav className="fixed top-0 w-full z-50 glass-header flex justify-between items-center px-8 h-20 max-w-full mx-auto shadow-sm shadow-blue-900/5 antialiased">
        <div className="text-2xl font-bold tracking-tighter text-blue-900">NCLEX-RN Prep</div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-tight">
          <Link to="/dashboard" className="text-slate-500 hover:text-blue-800 transition-colors">Dashboard</Link>
          <Link to="/exam" className="text-slate-500 hover:text-blue-800 transition-colors">Exam</Link>
          <Link to="/practice" className="text-blue-700 border-b-2 border-blue-700 pb-1">Practice</Link>
          <Link to="/planner" className="text-slate-500 hover:text-blue-800 transition-colors">Study Planner</Link>
          <Link to="/leaderboard" className="text-slate-500 hover:text-blue-800 transition-colors">Leaderboard</Link>
        </div>
        <div className="flex items-center gap-4">
          <button
            aria-label="View notifications"
            title="View notifications"
            className="p-2 hover:bg-blue-50/50 rounded-lg active:scale-95 duration-200 transition-all focus-visible:ring-2 focus-visible:ring-primary outline-none"
          >
            <span className="material-symbols-outlined text-blue-900" aria-hidden="true">notifications</span>
          </button>
          <Link
            to="/profile"
            aria-label="View profile"
            title="View profile"
            className="p-2 hover:bg-blue-50/50 rounded-lg active:scale-95 duration-200 transition-all focus-visible:ring-2 focus-visible:ring-primary outline-none"
          >
            <span className="material-symbols-outlined text-blue-900" aria-hidden="true">account_circle</span>
          </Link>
        </div>
      </nav>

      <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
        {/* Hero Header */}
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-primary mb-4">Practice by Category</h1>
            <p className="text-lg text-secondary leading-relaxed">
              Master specific clinical areas with targeted question banks designed to mimic the high-stakes NCLEX environment.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-surface-container-high px-6 py-3 rounded-full">
            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
            <span className="text-sm font-bold text-primary">Daily Mastery Goal: 50 Questions</span>
          </div>
        </header>

        {/* Filters Section */}
        <section className="mb-16 bg-surface-container-low p-8 rounded-lg shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-end">
            {/* Difficulty */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-secondary mb-4">Difficulty Level</label>
              <div className="flex gap-2">
                <button className="flex-1 py-2 px-4 rounded-full bg-surface-container-lowest text-primary text-sm font-medium border border-transparent hover:border-primary transition-all">Easy</button>
                <button className="flex-1 py-2 px-4 rounded-full bg-primary text-white text-sm font-medium shadow-md">Medium</button>
                <button className="flex-1 py-2 px-4 rounded-full bg-surface-container-lowest text-primary text-sm font-medium border border-transparent hover:border-primary transition-all">Hard</button>
              </div>
            </div>

            {/* Question Type */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-secondary mb-4">Question Type</label>
              <div className="flex gap-2">
                <button className="flex-1 py-2 px-4 rounded-full bg-primary text-white text-sm font-medium shadow-md">All</button>
                <button className="flex-1 py-2 px-4 rounded-full bg-surface-container-lowest text-primary text-sm font-medium border border-transparent hover:border-primary transition-all">SATA</button>
                <button className="flex-1 py-2 px-4 rounded-full bg-surface-container-lowest text-primary text-sm font-medium border border-transparent hover:border-primary transition-all">Matrix</button>
              </div>
            </div>

            {/* Slider */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <label className="text-xs font-bold uppercase tracking-widest text-secondary">Questions per Session</label>
                <span className="text-sm font-bold text-primary">25</span>
              </div>
              <input type="range" min="5" max="100" defaultValue="25" className="w-full h-2 bg-surface-variant rounded-lg appearance-none cursor-pointer accent-primary" />
            </div>
          </div>
        </section>

        {/* Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Fundamentals */}
          <Link to="/exam" className="lift-up bg-surface-container-lowest p-8 rounded-lg border border-transparent hover:border-primary-container/10 flex flex-col h-full">
            <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-secondary text-3xl">stethoscope</span>
            </div>
            <h3 className="text-xl font-bold text-on-surface mb-2">Fundamentals</h3>
            <p className="text-sm text-on-surface-variant mb-6">Basic nursing care and comfort, safety, and hygiene.</p>
            <div className="mt-auto">
              <div className="flex justify-between items-center text-xs font-medium text-secondary mb-2">
                <span>450 Questions</span>
                <span className="text-tertiary">82% Accuracy</span>
              </div>
              <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-tertiary rounded-full" style={{ width: '82%' }}></div>
              </div>
            </div>
          </Link>

          {/* Pharmacology */}
          <Link to="/exam" className="lift-up bg-surface-container-lowest p-8 rounded-lg border border-transparent hover:border-primary-container/10 flex flex-col h-full">
            <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-secondary text-3xl">pill</span>
            </div>
            <h3 className="text-xl font-bold text-on-surface mb-2">Pharmacology</h3>
            <p className="text-sm text-on-surface-variant mb-6">Drug classifications, side effects, and dosage calcs.</p>
            <div className="mt-auto">
              <div className="flex justify-between items-center text-xs font-medium text-secondary mb-2">
                <span>320 Questions</span>
                <span className="text-primary-container">64% Accuracy</span>
              </div>
              <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-primary-container rounded-full" style={{ width: '64%' }}></div>
              </div>
            </div>
          </Link>

          {/* Med-Surg */}
          <Link to="/exam" className="lift-up bg-surface-container-lowest p-8 rounded-lg border border-transparent hover:border-primary-container/10 flex flex-col h-full">
            <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-secondary text-3xl">monitor_heart</span>
            </div>
            <h3 className="text-xl font-bold text-on-surface mb-2">Med-Surg</h3>
            <p className="text-sm text-on-surface-variant mb-6">Physiological adaptation and complex care.</p>
            <div className="mt-auto">
              <div className="flex justify-between items-center text-xs font-medium text-secondary mb-2">
                <span>840 Questions</span>
                <span className="text-tertiary">71% Accuracy</span>
              </div>
              <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-tertiary rounded-full" style={{ width: '71%' }}></div>
              </div>
            </div>
          </Link>

          {/* Maternal-Newborn */}
          <Link to="/exam" className="lift-up bg-surface-container-lowest p-8 rounded-lg border border-transparent hover:border-primary-container/10 flex flex-col h-full">
            <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-secondary text-3xl">child_care</span>
            </div>
            <h3 className="text-xl font-bold text-on-surface mb-2">Maternal-Newborn</h3>
            <p className="text-sm text-on-surface-variant mb-6">Antepartum, labor, and neonatal nursing.</p>
            <div className="mt-auto">
              <div className="flex justify-between items-center text-xs font-medium text-secondary mb-2">
                <span>215 Questions</span>
                <span className="text-error">45% Accuracy</span>
              </div>
              <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-error rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>
          </Link>

          {/* Pediatrics */}
          <Link to="/exam" className="lift-up bg-surface-container-lowest p-8 rounded-lg border border-transparent hover:border-primary-container/10 flex flex-col h-full">
            <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-secondary text-3xl">toys</span>
            </div>
            <h3 className="text-xl font-bold text-on-surface mb-2">Pediatrics</h3>
            <p className="text-sm text-on-surface-variant mb-6">Growth, development, and pediatric illness.</p>
            <div className="mt-auto">
              <div className="flex justify-between items-center text-xs font-medium text-secondary mb-2">
                <span>290 Questions</span>
                <span className="text-tertiary">89% Accuracy</span>
              </div>
              <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-tertiary rounded-full" style={{ width: '89%' }}></div>
              </div>
            </div>
          </Link>

          {/* Mental Health */}
          <Link to="/exam" className="lift-up bg-surface-container-lowest p-8 rounded-lg border border-transparent hover:border-primary-container/10 flex flex-col h-full">
            <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-secondary text-3xl">psychology</span>
            </div>
            <h3 className="text-xl font-bold text-on-surface mb-2">Mental Health</h3>
            <p className="text-sm text-on-surface-variant mb-6">Psychosocial integrity and therapeutic communication.</p>
            <div className="mt-auto">
              <div className="flex justify-between items-center text-xs font-medium text-secondary mb-2">
                <span>180 Questions</span>
                <span className="text-primary-container">52% Accuracy</span>
              </div>
              <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-primary-container rounded-full" style={{ width: '52%' }}></div>
              </div>
            </div>
          </Link>

          {/* Leadership */}
          <Link to="/exam" className="lift-up bg-surface-container-lowest p-8 rounded-lg border border-transparent hover:border-primary-container/10 flex flex-col h-full">
            <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-secondary text-3xl">groups</span>
            </div>
            <h3 className="text-xl font-bold text-on-surface mb-2">Leadership</h3>
            <p className="text-sm text-on-surface-variant mb-6">Management of care, delegation, and ethics.</p>
            <div className="mt-auto">
              <div className="flex justify-between items-center text-xs font-medium text-secondary mb-2">
                <span>150 Questions</span>
                <span className="text-tertiary">94% Accuracy</span>
              </div>
              <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-tertiary rounded-full" style={{ width: '94%' }}></div>
              </div>
            </div>
          </Link>

          {/* Community Health */}
          <Link to="/exam" className="lift-up bg-surface-container-lowest p-8 rounded-lg border border-transparent hover:border-primary-container/10 flex flex-col h-full">
            <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-secondary text-3xl">public</span>
            </div>
            <h3 className="text-xl font-bold text-on-surface mb-2">Community Health</h3>
            <p className="text-sm text-on-surface-variant mb-6">Population-based care and epidemiology.</p>
            <div className="mt-auto">
              <div className="flex justify-between items-center text-xs font-medium text-secondary mb-2">
                <span>110 Questions</span>
                <span className="text-secondary">0% Attempted</span>
              </div>
              <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-outline-variant rounded-full" style={{ width: '0%' }}></div>
              </div>
            </div>
          </Link>
        </div>

        {/* Featured Section Asymmetric Layout */}
        <section className="mt-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 overflow-hidden rounded-lg shadow-2xl">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuKAOZnsY0G1bfFL1-HKsY9vhGu2QnhdWhrLw5KxB9xje1pmOOL_MPTMp0JPp2q-3244eKdlIyI-vkWvgs_V1rpWbJLUk1RBRIv_FYvBj_Ak3jCG5Q3LveE6AilwbJlkn8K66lU_yMlE6Dft9KT23ADdm3hK7eMSjKKFcXIS-p9GY7yNDVkPM3Z6cBcHFu0rNSevwQ-336k0Uy1bUCj91Oy3acHWjCOCb-FAV2R3KdMzCv2qGDFYXncvR7BogCMha7WxWzLruvlM19" alt="Modern clinical study environment" data-alt="modern clinical study environment with tablets and medical textbooks in a bright airy room with blue accents" className="w-full h-96 object-cover" />
          </div>
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-extrabold text-primary-container tracking-[0.2em] uppercase">Clinical Excellence</span>
            <h2 className="text-4xl font-bold text-primary leading-tight">Adaptive Learning Algorithms at Work.</h2>
            <p className="text-on-surface-variant leading-relaxed">
              Our platform tracks your performance in real-time across all 8 core clinical areas. By analyzing your incorrect answers, we prioritize questions that target your weakest points, ensuring no minute of your study time is wasted.
            </p>
            <div className="pt-4">
              <Link to="/exam" className="inline-block bg-primary text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform active:scale-95">
                Start Weakest Category First
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Shared Component */}
      <footer className="w-full py-12 px-8 border-t border-slate-200 bg-slate-50 mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 max-w-7xl mx-auto">
          <div className="text-xs font-normal leading-relaxed text-slate-500">© 2024 Clinical Sanctuary NCLEX Prep. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-slate-500 hover:text-blue-600 transition-colors">Terms of Service</a>
            <a href="#" className="text-xs text-slate-500 hover:text-blue-600 transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-slate-500 hover:text-blue-600 transition-colors">Institutional Access</a>
            <a href="#" className="text-xs text-slate-500 hover:text-blue-600 transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Practice;

import React from 'react';
import { Link } from 'react-router-dom';

const Badges: React.FC = () => {
  return (
    <div className="bg-surface font-body text-on-surface antialiased">
      {/* Top Navigation Shell */}
      <nav className="fixed top-0 w-full z-50 bg-slate-50/70 dark:bg-slate-900/70 backdrop-blur-xl shadow-sm dark:shadow-none flex justify-between items-center px-6 py-3 max-w-full">
        <div className="flex items-center gap-8">
          <span className="text-xl font-bold tracking-tight text-blue-900 dark:text-blue-100">NCLEX XAV</span>
          <div className="hidden md:flex gap-6">
            <Link to="/planner" className="text-slate-500 dark:text-slate-400 hover:text-blue-800 font-medium text-sm transition-colors">Study</Link>
            <Link to="/practice" className="text-slate-500 dark:text-slate-400 hover:text-blue-800 font-medium text-sm transition-colors">Practice</Link>
            <Link to="/exam" className="text-slate-500 dark:text-slate-400 hover:text-blue-800 font-medium text-sm transition-colors">Exams</Link>
            <Link to="/profile" className="text-slate-500 dark:text-slate-400 hover:text-blue-800 font-medium text-sm transition-colors">Stats</Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-blue-50/50 dark:hover:bg-blue-900/30 rounded-full transition-all focus-visible:ring-2 focus-visible:ring-primary outline-none" aria-label="Notifications" title="Notifications">
            <span aria-hidden="true" className="material-symbols-outlined text-slate-600">notifications</span>
          </button>
          <Link to="/profile" className="p-2 hover:bg-blue-50/50 dark:hover:bg-blue-900/30 rounded-full transition-all">
            <span aria-hidden="true" className="material-symbols-outlined text-slate-600">settings</span>
          </Link>
          <div className="w-8 h-8 rounded-full bg-surface-container overflow-hidden">
            <img className="w-full h-full object-cover" data-alt="professional portrait of a confident female medical student in white coat with soft studio lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXjqY94Be8ZBBRkMsIQHkyE0s1I-WBqdgqY4GQK8NqAnAFu6-0GVqk3Ob6DB1rN2LGo-leNqS-gkWsjYGwajkZeplzPGxb1p83ZEPS_Hg4XH8xYf2yoTJvCb1zV_ulPXbWhB_XbDmfqPjk8HXPmNHoNr932gQ02EUEqQb4wpu_j7mGq4y-F58K6Tv_J_DyJjMr5iLIE2SUCfiR8NnutBlEg-z-53-CZtRu_m0wGFbN4e-T-pG_CAK8akheROYfSQIFR2EHmvs8ZSSY" alt="Profile" />
          </div>
        </div>
      </nav>

      {/* Side Navigation Shell (Desktop Only) */}
      <aside className="fixed left-0 top-0 bottom-0 p-4 h-screen w-64 hidden lg:flex flex-col bg-slate-100 dark:bg-slate-950 bg-slate-200/50 dark:bg-slate-800/50 z-40">
        <div className="mt-16 mb-8 px-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
              <span aria-hidden="true" className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>medical_services</span>
            </div>
            <div>
              <h2 className="text-lg font-black text-blue-900 dark:text-blue-50 leading-tight">Clinical Suite</h2>
              <p className="text-xs text-slate-500">NCLEX Prep</p>
            </div>
          </div>
        </div>

        <nav className="space-y-2 flex-1">
          <Link to="/dashboard" className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-xl transition-transform hover:translate-x-1">
            <span aria-hidden="true" className="material-symbols-outlined">dashboard</span>
            <span className="text-sm font-medium">Dashboard</span>
          </Link>
          <Link to="/badges" className="flex items-center gap-3 px-4 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-xl shadow-lg shadow-blue-200/50">
            <span aria-hidden="true" className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>military_tech</span>
            <span className="text-sm font-medium">Badges</span>
          </Link>
          <Link to="/practice" className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-xl transition-transform hover:translate-x-1">
            <span aria-hidden="true" className="material-symbols-outlined">menu_book</span>
            <span className="text-sm font-medium">Library</span>
          </Link>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-xl transition-transform hover:translate-x-1">
            <span aria-hidden="true" className="material-symbols-outlined">style</span>
            <span className="text-sm font-medium">Flashcards</span>
          </a>
          <Link to="/profile" className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-xl transition-transform hover:translate-x-1">
            <span aria-hidden="true" className="material-symbols-outlined">leaderboard</span>
            <span className="text-sm font-medium">Performance</span>
          </Link>
        </nav>

        <div className="mt-auto pt-6">
          <Link to="/practice" className="w-full py-3 bg-primary-container text-white font-semibold rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2">
            <span aria-hidden="true" className="material-symbols-outlined text-sm">play_circle</span>
            Resume Study
          </Link>
        </div>
      </aside>

      {/* Main Content Canvas */}
      <main className="lg:ml-64 pt-24 pb-12 px-6 md:px-12 min-h-screen">
        {/* Progress Summary Header */}
        <header className="mb-12 relative overflow-hidden bg-primary rounded-lg p-8 md:p-12 text-white">
          <div className="absolute right-0 top-0 w-1/3 h-full opacity-10 pointer-events-none">
            <span aria-hidden="true" className="material-symbols-outlined text-[200px]" style={{ fontVariationSettings: "'FILL' 1" }}>military_tech</span>
          </div>

          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">Your Clinical Mastery</h1>
              <p className="text-primary-fixed max-w-lg text-lg opacity-90">Every milestone achieved brings you one step closer to your RN licensure. Keep pushing, Nurse.</p>
            </div>
            <div className="flex gap-8 items-end">
              <div className="text-right">
                <p className="text-primary-fixed-dim text-xs uppercase tracking-widest font-bold mb-1">Badges Earned</p>
                <p className="text-4xl font-black">12<span className="text-primary-fixed-dim text-xl font-medium">/30</span></p>
              </div>
              <div className="text-right">
                <p className="text-primary-fixed-dim text-xs uppercase tracking-widest font-bold mb-1">Total Points</p>
                <p className="text-4xl font-black">1,200 <span className="text-xl font-medium">pts</span></p>
              </div>
            </div>
          </div>

          <div className="mt-10 relative">
            <div className="flex justify-between text-xs font-bold mb-2 uppercase tracking-tighter text-primary-fixed-dim">
              <span>Current Level: Advanced Practitioner</span>
              <span>Next Reward: Elite Clinical Badge</span>
            </div>
            <div className="w-full bg-white/20 h-4 rounded-full overflow-hidden">
              <div className="bg-tertiary-fixed h-full rounded-full" style={{ width: '40%' }}></div>
            </div>
          </div>
        </header>

        {/* Streak Badges */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-surface-container flex items-center justify-center rounded-full text-secondary">
              <span aria-hidden="true" className="material-symbols-outlined">local_fire_department</span>
            </div>
            <h2 className="text-2xl font-bold text-primary">Streak Badges</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {/* Badge Card: Earned */}
            <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
              <div className="w-24 h-24 mb-4 bg-tertiary-fixed/20 rounded-full flex items-center justify-center">
                <span aria-hidden="true" className="material-symbols-outlined text-tertiary text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
              </div>
              <h3 className="text-lg font-bold text-on-surface mb-1">7-Day Streak</h3>
              <p className="text-sm text-on-surface-variant mb-4 px-2">Maintained daily focus for a full week.</p>
              <div className="mt-auto pt-4 w-full flex justify-between items-center text-xs border-t border-surface-container">
                <span className="text-on-surface-variant">Earned: Oct 12</span>
                <span className="font-bold text-tertiary">+150 pts</span>
              </div>
            </div>

            {/* Badge Card: Locked */}
            <div className="bg-surface-container-low p-6 rounded-lg flex flex-col items-center text-center opacity-60 relative group">
              <div className="absolute inset-0 flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="bg-on-surface/80 text-white px-3 py-1 rounded-full text-xs font-bold">LOCKED</span>
              </div>
              <div className="w-24 h-24 mb-4 grayscale flex items-center justify-center">
                <span aria-hidden="true" className="material-symbols-outlined text-outline text-5xl">lock</span>
              </div>
              <h3 className="text-lg font-bold text-on-surface mb-1">30-Day Legend</h3>
              <p className="text-sm text-on-surface-variant mb-4 px-2 italic">Practice every day for one month.</p>
              <div className="mt-auto pt-4 w-full flex justify-center items-center text-xs font-bold text-outline uppercase tracking-widest">
                4/30 Days Complete
              </div>
            </div>

            {/* Badge Card: Earned */}
            <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center border-l-4 border-tertiary">
              <div className="w-24 h-24 mb-4 bg-orange-100 rounded-full flex items-center justify-center">
                <span aria-hidden="true" className="material-symbols-outlined text-orange-600 text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
              </div>
              <h3 className="text-lg font-bold text-on-surface mb-1">Speed Runner</h3>
              <p className="text-sm text-on-surface-variant mb-4 px-2">Completed 10 questions in under 5 minutes.</p>
              <div className="mt-auto pt-4 w-full flex justify-between items-center text-xs border-t border-surface-container">
                <span className="text-on-surface-variant">Earned: Oct 15</span>
                <span className="font-bold text-tertiary">+200 pts</span>
              </div>
            </div>

            {/* Badge Card: Locked */}
            <div className="bg-surface-container-low p-6 rounded-lg flex flex-col items-center text-center opacity-60">
              <div className="w-24 h-24 mb-4 grayscale flex items-center justify-center">
                <span aria-hidden="true" className="material-symbols-outlined text-outline text-5xl">timer_3</span>
              </div>
              <h3 className="text-lg font-bold text-on-surface mb-1">Weekend Warrior</h3>
              <p className="text-sm text-on-surface-variant mb-4 px-2 italic">Practice for 3 hours over any weekend.</p>
              <div className="mt-auto pt-4 w-full flex justify-center items-center text-xs font-bold text-outline uppercase tracking-widest">
                Locked
              </div>
            </div>
          </div>
        </section>

        {/* Question Badges */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-surface-container flex items-center justify-center rounded-full text-secondary">
              <span aria-hidden="true" className="material-symbols-outlined">quiz</span>
            </div>
            <h2 className="text-2xl font-bold text-primary">Question Badges</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {/* Earned: Pharma Expert */}
            <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
              <div className="w-24 h-24 mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <span aria-hidden="true" className="material-symbols-outlined text-blue-600 text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>medical_information</span>
              </div>
              <h3 className="text-lg font-bold text-on-surface mb-1">Pharma Expert</h3>
              <p className="text-sm text-on-surface-variant mb-4 px-2">Answered 100 Pharmacology questions correctly.</p>
              <div className="mt-auto pt-4 w-full flex justify-between items-center text-xs border-t border-surface-container">
                <span className="text-on-surface-variant">Earned: Sep 28</span>
                <span className="font-bold text-tertiary">+300 pts</span>
              </div>
            </div>

            {/* Locked: Half-Grand */}
            <div className="bg-surface-container-low p-6 rounded-lg flex flex-col items-center text-center opacity-60">
              <div className="w-24 h-24 mb-4 grayscale flex items-center justify-center">
                <span aria-hidden="true" className="material-symbols-outlined text-outline text-5xl">counter_5</span>
              </div>
              <h3 className="text-lg font-bold text-on-surface mb-1">Half-Grand Club</h3>
              <p className="text-sm text-on-surface-variant mb-4 px-2 italic">Answer 500 total questions.</p>
              <div className="mt-auto pt-4 w-full flex justify-center items-center text-xs font-bold text-outline uppercase tracking-widest">
                312/500
              </div>
            </div>

            {/* Earned: Critical Thinker */}
            <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
              <div className="w-24 h-24 mb-4 bg-purple-100 rounded-full flex items-center justify-center">
                <span aria-hidden="true" className="material-symbols-outlined text-purple-600 text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
              </div>
              <h3 className="text-lg font-bold text-on-surface mb-1">Critical Thinker</h3>
              <p className="text-sm text-on-surface-variant mb-4 px-2">Solved 50 high-difficulty SATA questions.</p>
              <div className="mt-auto pt-4 w-full flex justify-between items-center text-xs border-t border-surface-container">
                <span className="text-on-surface-variant">Earned: Oct 05</span>
                <span className="font-bold text-tertiary">+400 pts</span>
              </div>
            </div>

            {/* Locked: Anatomist */}
            <div className="bg-surface-container-low p-6 rounded-lg flex flex-col items-center text-center opacity-60">
              <div className="w-24 h-24 mb-4 grayscale flex items-center justify-center">
                <span aria-hidden="true" className="material-symbols-outlined text-outline text-5xl">body_system</span>
              </div>
              <h3 className="text-lg font-bold text-on-surface mb-1">Anatomist</h3>
              <p className="text-sm text-on-surface-variant mb-4 px-2 italic">Score 90% in Anatomy & Physio.</p>
              <div className="mt-auto pt-4 w-full flex justify-center items-center text-xs font-bold text-outline uppercase tracking-widest">
                LOCKED
              </div>
            </div>
          </div>
        </section>

        {/* Exam Badges */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-surface-container flex items-center justify-center rounded-full text-secondary">
              <span aria-hidden="true" className="material-symbols-outlined">assignment_turned_in</span>
            </div>
            <h2 className="text-2xl font-bold text-primary">Exam Badges</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {/* Earned: CAT Master */}
            <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center ring-2 ring-tertiary/20">
              <div className="w-24 h-24 mb-4 bg-tertiary-container rounded-full flex items-center justify-center">
                <span aria-hidden="true" className="material-symbols-outlined text-tertiary-fixed text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>trending_up</span>
              </div>
              <h3 className="text-lg font-bold text-on-surface mb-1">CAT Master</h3>
              <p className="text-sm text-on-surface-variant mb-4 px-2">Passed your first Computerized Adaptive Test.</p>
              <div className="mt-auto pt-4 w-full flex justify-between items-center text-xs border-t border-surface-container">
                <span className="text-on-surface-variant">Earned: Oct 18</span>
                <span className="font-bold text-tertiary">+500 pts</span>
              </div>
            </div>

            {/* Locked: Mock Champion */}
            <div className="bg-surface-container-low p-6 rounded-lg flex flex-col items-center text-center opacity-60">
              <div className="w-24 h-24 mb-4 grayscale flex items-center justify-center">
                <span aria-hidden="true" className="material-symbols-outlined text-outline text-5xl">filter_arrow_right</span>
              </div>
              <h3 className="text-lg font-bold text-on-surface mb-1">Mock Champion</h3>
              <p className="text-sm text-on-surface-variant mb-4 px-2 italic">Complete 5 Full-Length Mock Exams.</p>
              <div className="mt-auto pt-4 w-full flex justify-center items-center text-xs font-bold text-outline uppercase tracking-widest">
                2/5 Complete
              </div>
            </div>

            {/* Locked: First Attempt */}
            <div className="bg-surface-container-low p-6 rounded-lg flex flex-col items-center text-center opacity-60">
              <div className="w-24 h-24 mb-4 grayscale flex items-center justify-center">
                <span aria-hidden="true" className="material-symbols-outlined text-outline text-5xl">trophy</span>
              </div>
              <h3 className="text-lg font-bold text-on-surface mb-1">First Attempt Elite</h3>
              <p className="text-sm text-on-surface-variant mb-4 px-2 italic">Pass a 150-question mock with 0 wrong answers.</p>
              <div className="mt-auto pt-4 w-full flex justify-center items-center text-xs font-bold text-outline uppercase tracking-widest">
                LOCKED
              </div>
            </div>

            {/* Locked: Clinical Pro */}
            <div className="bg-surface-container-low p-6 rounded-lg flex flex-col items-center text-center opacity-60">
              <div className="w-24 h-24 mb-4 grayscale flex items-center justify-center">
                <span aria-hidden="true" className="material-symbols-outlined text-outline text-5xl">stethoscope</span>
              </div>
              <h3 className="text-lg font-bold text-on-surface mb-1">Clinical Strategist</h3>
              <p className="text-sm text-on-surface-variant mb-4 px-2 italic">Correctly triage 50 simulated ER cases.</p>
              <div className="mt-auto pt-4 w-full flex justify-center items-center text-xs font-bold text-outline uppercase tracking-widest">
                LOCKED
              </div>
            </div>
          </div>
        </section>

        {/* Special Badges / Bento Grid Style */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-surface-container flex items-center justify-center rounded-full text-secondary">
              <span aria-hidden="true" className="material-symbols-outlined">stars</span>
            </div>
            <h2 className="text-2xl font-bold text-primary">Special Achievements</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Large Feature Card */}
            <div className="md:col-span-2 bg-white p-8 rounded-lg shadow-sm flex flex-col md:flex-row items-center gap-8 border-l-8 border-secondary">
              <div className="w-40 h-40 shrink-0 bg-secondary/10 rounded-full flex items-center justify-center border-4 border-dashed border-secondary/30">
                <span aria-hidden="true" className="material-symbols-outlined text-secondary text-7xl" style={{ fontVariationSettings: "'FILL' 1" }}>health_and_safety</span>
              </div>
              <div>
                <span className="bg-secondary/10 text-secondary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4 inline-block">Active Challenge</span>
                <h3 className="text-2xl font-bold text-primary mb-2">Patient Safety Vanguard</h3>
                <p className="text-on-surface-variant mb-6 leading-relaxed">Demonstrate consistent excellence in prioritizing patient safety across 10 different clinical domains. You have completed 7/10 domains.</p>
                <button className="px-6 py-2 bg-secondary text-white rounded-full font-bold hover:bg-secondary/90 transition-all text-sm">Review Progress</button>
              </div>
            </div>

            {/* Smaller Side Card */}
            <div className="bg-primary text-white p-8 rounded-lg shadow-lg flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold mb-2">Night Owl</h3>
                <p className="text-primary-fixed text-sm opacity-80">Practice for 2 hours between 11PM and 4AM.</p>
              </div>
              <div className="mt-8 flex items-center gap-4">
                <span aria-hidden="true" className="material-symbols-outlined text-4xl opacity-50">dark_mode</span>
                <div className="flex-1 bg-white/20 h-2 rounded-full">
                  <div className="bg-tertiary-fixed h-full rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="lg:ml-64 w-full py-8 border-t border-slate-200/50 dark:border-slate-800/50 bg-slate-50 dark:bg-slate-900 flex flex-col md:flex-row justify-between items-center px-8 gap-4">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <span className="font-bold text-blue-800">NCLEX XAV</span>
          <p className="text-xs font-normal font-sans tracking-wide text-slate-600 dark:text-slate-400">© 2024 XAV Technology. Clinical Excellence System.</p>
        </div>
        <div className="flex gap-6">
          <a href="#" className="text-xs text-slate-600 hover:text-blue-800 transition-colors">Privacy Policy</a>
          <a href="#" className="text-xs text-slate-600 hover:text-blue-800 transition-colors">Terms of Service</a>
          <a href="#" className="text-xs text-slate-600 hover:text-blue-800 transition-colors">Help Center</a>
          <a href="#" className="text-xs text-slate-600 hover:text-blue-800 transition-colors">Institutional Access</a>
        </div>
      </footer>
    </div>
  );
};

export default Badges;

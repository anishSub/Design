import React from 'react';
import { Link } from 'react-router-dom';

const Planner: React.FC = () => {
  return (
    <div className="bg-surface text-on-background min-h-screen selection:bg-primary-fixed">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl shadow-sm shadow-blue-900/5 transition-all">
        <div className="flex justify-between items-center w-full px-8 h-16 max-w-screen-2xl mx-auto">
          <div className="text-xl font-bold tracking-tighter text-blue-900">NCLEX Academy</div>
          <div className="hidden md:flex items-center space-x-8 font-sans tracking-tight antialiased text-sm font-medium">
            <Link to="/dashboard" className="text-slate-500 hover:text-blue-700 transition-colors">Dashboard</Link>
            <Link to="/exam" className="text-slate-500 hover:text-blue-700 transition-colors">Exam</Link>
            <Link to="/practice" className="text-slate-500 hover:text-blue-700 transition-colors">Practice</Link>
            <Link to="/planner" className="text-blue-700 font-bold border-b-2 border-blue-700 pb-1">Study Planner</Link>
            <Link to="/leaderboard" className="text-slate-500 hover:text-blue-700 transition-colors">Leaderboard</Link>
          </div>
          <div className="flex items-center space-x-4">
            <button
              className="p-2 text-blue-900 hover:bg-blue-50/50 rounded-lg transition-all active:opacity-80 focus-visible:ring-2 focus-visible:ring-primary outline-none"
              aria-label="View notifications"
              title="View notifications"
            >
              <span className="material-symbols-outlined" aria-hidden="true">notifications</span>
            </button>
            <Link to="/profile" className="h-10 w-10 rounded-full overflow-hidden border-2 border-primary-container shadow-sm">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDE8q5UkpIGDcOSIXvcSu02x-fqntD2O8RidAUIwCikKGPBDiVu_y3u3uCfg7fb94rF4Aj3h1pi0Eep-xcOCVS-txoX0rOTyk3YqS2p4SjF3YNZViGjGB_Q2LiuGIBCtWfB3wktx8jwTx4oeHpyQ2ECcSneHisXkX3F4Xh0m7c9JD5CKGOiwAuRTFqbboNtdGcTRnPuNiL6oIZVgYDsQ0pCZbPq7dmPlaEuxLhKOwha9fnqMx3cdkh0bB3Pz5NBsUmwmlP_Wm9bL8b" alt="User profile avatar" data-alt="professional portrait of a healthcare worker smiling in a clean hospital environment with soft lighting" className="h-full w-full object-cover" />
            </Link>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-20 px-8 max-w-screen-2xl mx-auto">
        {/* Top Section: Stats & Hero */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          {/* Countdown Hero */}
          <div className="md:col-span-4 flex flex-col justify-center p-10 bg-primary-container text-white rounded-lg relative overflow-hidden shadow-xl shadow-primary/10">
            <div className="relative z-10">
              <span className="text-xs font-bold uppercase tracking-widest opacity-80 block mb-2">Final Countdown</span>
              <h1 className="text-6xl font-extrabold tracking-tighter mb-1">45</h1>
              <p className="text-lg font-medium opacity-90">days until NCLEX</p>
            </div>
            <div className="absolute -right-12 -bottom-12 opacity-10 scale-150">
              <span className="material-symbols-outlined text-9xl">event</span>
            </div>
          </div>

          {/* Streak Card */}
          <div className="md:col-span-4 bg-surface-container-lowest p-10 rounded-lg shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-medium uppercase tracking-widest text-secondary block mb-1">Current Momentum</span>
                <h2 className="text-4xl font-bold text-primary tracking-tight">7 days 🔥</h2>
              </div>
              <div className="bg-surface-container p-3 rounded-full">
                <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
              </div>
            </div>
            <div className="mt-4 h-2 w-full bg-surface-container rounded-full overflow-hidden">
              <div className="h-full bg-tertiary-fixed-dim w-4/5"></div>
            </div>
            <p className="mt-4 text-xs text-on-surface-variant font-medium">Keep it up! You're in the top 5% of learners this week.</p>
          </div>

          {/* Progress Gauge */}
          <div className="md:col-span-4 bg-surface-container-lowest p-10 rounded-lg shadow-sm flex items-center space-x-8">
            <div className="relative flex items-center justify-center">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle className="text-surface-container" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" strokeWidth="10"></circle>
                <circle className="text-primary-container" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" strokeDasharray="364.4" strokeDashoffset="91.1" strokeWidth="10"></circle>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-extrabold text-primary">75%</span>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-primary leading-tight">Overall Completion</h3>
              <p className="text-sm text-on-surface-variant mt-1">12 modules remaining to achieve 100% readiness.</p>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Content: Kanban Board */}
          <section className="lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
              {/* To Do Column */}
              <div className="space-y-6">
                <div className="flex items-center justify-between px-2">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-primary flex items-center">
                    <span className="w-2 h-2 rounded-full bg-primary-container mr-2"></span>
                    To Do
                  </h4>
                  <span className="text-xs font-bold text-on-surface-variant bg-surface-container px-2 py-0.5 rounded-full">3</span>
                </div>

                {/* Task Card 1 */}
                <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="bg-surface-container p-2 rounded-full">
                      <span className="material-symbols-outlined text-secondary text-sm" aria-hidden="true">medication</span>
                    </div>
                    <button
                      className="opacity-0 group-hover:opacity-100 transition-opacity focus-visible:ring-2 focus-visible:ring-primary outline-none rounded"
                      aria-label="More options for Practice Pharmacology"
                      title="More options"
                    >
                      <span className="material-symbols-outlined text-on-surface-variant text-lg" aria-hidden="true">more_vert</span>
                    </button>
                  </div>
                  <h5 className="font-bold text-primary mb-2">Practice Pharmacology</h5>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-error-container text-error uppercase">High Priority</span>
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-surface-container text-secondary uppercase">45 mins</span>
                  </div>
                </div>

                {/* Task Card 2 */}
                <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="bg-surface-container p-2 rounded-full">
                      <span className="material-symbols-outlined text-secondary text-sm" aria-hidden="true">science</span>
                    </div>
                    <button
                      className="opacity-0 group-hover:opacity-100 transition-opacity focus-visible:ring-2 focus-visible:ring-primary outline-none rounded"
                      aria-label="More options for Review Lab Values"
                      title="More options"
                    >
                      <span className="material-symbols-outlined text-on-surface-variant text-lg" aria-hidden="true">more_vert</span>
                    </button>
                  </div>
                  <h5 className="font-bold text-primary mb-2">Review Lab Values</h5>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container uppercase">Medium Priority</span>
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-surface-container text-secondary uppercase">30 mins</span>
                  </div>
                </div>
              </div>

              {/* In Progress Column */}
              <div className="space-y-6">
                <div className="flex items-center justify-between px-2">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-primary flex items-center">
                    <span className="w-2 h-2 rounded-full bg-secondary-container mr-2"></span>
                    In Progress
                  </h4>
                  <span className="text-xs font-bold text-on-surface-variant bg-surface-container px-2 py-0.5 rounded-full">1</span>
                </div>

                <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm border-l-4 border-primary-container">
                  <div className="flex justify-between items-start mb-4">
                    <div className="bg-surface-container p-2 rounded-full">
                      <span className="material-symbols-outlined text-secondary text-sm" aria-hidden="true">stethoscope</span>
                    </div>
                    <button
                      className="focus-visible:ring-2 focus-visible:ring-primary outline-none rounded"
                      aria-label="More options for Mental Health Assessment"
                      title="More options"
                    >
                      <span className="material-symbols-outlined text-on-surface-variant text-lg" aria-hidden="true">more_vert</span>
                    </button>
                  </div>
                  <h5 className="font-bold text-primary mb-2">Mental Health Assessment</h5>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container uppercase">Medium Priority</span>
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-surface-container text-secondary uppercase">1h 15m</span>
                  </div>
                  <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                    <div className="h-full bg-primary-container w-2/5"></div>
                  </div>
                </div>
              </div>

              {/* Completed Column */}
              <div className="space-y-6">
                <div className="flex items-center justify-between px-2">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-primary flex items-center">
                    <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim mr-2"></span>
                    Completed
                  </h4>
                  <span className="text-xs font-bold text-on-surface-variant bg-surface-container px-2 py-0.5 rounded-full">8</span>
                </div>

                <div className="bg-surface-container-lowest/60 p-6 rounded-lg shadow-sm opacity-80">
                  <div className="flex justify-between items-start mb-4">
                    <div className="bg-tertiary-container p-2 rounded-full">
                      <span className="material-symbols-outlined text-white text-sm">check</span>
                    </div>
                  </div>
                  <h5 className="font-bold text-primary mb-2 line-through">Fluid & Electrolytes</h5>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-surface-container text-slate-400 uppercase">20 mins</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-12">
            {/* Today's Insights */}
            <div className="bg-surface-container-high p-8 rounded-lg shadow-sm">
              <h4 className="text-sm font-bold uppercase tracking-widest text-primary mb-6">Today's Insights</h4>

              <div className="bg-surface-container-lowest p-6 rounded-lg border border-primary/5">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="p-2 bg-secondary-container rounded-full shrink-0">
                    <span className="material-symbols-outlined text-primary">smart_toy</span>
                  </div>
                  <p className="text-sm text-on-surface leading-relaxed">
                    You’ve missed 3 questions on <span className="font-bold">Beta Blockers</span> today. Recommendation:
                  </p>
                </div>
                <h5 className="font-bold text-primary mb-4">Practice Pharmacology - 20 questions</h5>
                <button
                  className="w-full py-3 bg-primary-container text-on-primary rounded-full text-xs font-bold flex items-center justify-center space-x-2 active:scale-95 transition-transform focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary outline-none"
                  aria-label="Add Practice Pharmacology to Planner"
                >
                  <span>Add to Planner</span>
                  <span className="material-symbols-outlined text-sm" aria-hidden="true">add</span>
                </button>
              </div>
            </div>

            {/* Mini Calendar */}
            <div className="bg-surface-container-lowest p-8 rounded-lg shadow-sm">
              <h4 className="text-sm font-bold uppercase tracking-widest text-primary mb-6">Study Schedule</h4>
              <div className="space-y-4">
                <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-bold text-on-surface-variant mb-4">
                  <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
                </div>
                <div className="grid grid-cols-7 gap-2">
                  {/* Simple representation of a calendar row */}
                  <div className="h-10 flex items-center justify-center text-xs font-medium text-slate-400">12</div>
                  <div className="h-10 flex items-center justify-center text-xs font-bold text-primary bg-surface-container rounded-lg relative">
                    13
                    <span className="absolute bottom-1 w-1 h-1 bg-error rounded-full"></span>
                  </div>
                  <div className="h-10 flex items-center justify-center text-xs font-bold text-primary bg-surface-container rounded-lg">14</div>
                  <div className="h-10 flex items-center justify-center text-xs font-bold text-primary bg-primary-container text-white rounded-lg">15</div>
                  <div className="h-10 flex items-center justify-center text-xs font-bold text-primary bg-surface-container rounded-lg relative">
                    16
                    <span className="absolute bottom-1 w-1 h-1 bg-yellow-500 rounded-full"></span>
                  </div>
                  <div className="h-10 flex items-center justify-center text-xs font-bold text-primary bg-surface-container rounded-lg">17</div>
                  <div className="h-10 flex items-center justify-center text-xs font-bold text-primary bg-surface-container rounded-lg">18</div>
                </div>
                <div className="pt-6 space-y-3">
                  <div className="flex items-center text-xs font-medium text-on-surface-variant">
                    <span className="w-2 h-2 rounded-full bg-error mr-2"></span>
                    Mock Exam (Nov 13)
                  </div>
                  <div className="flex items-center text-xs font-medium text-on-surface-variant">
                    <span className="w-2 h-2 rounded-full bg-yellow-500 mr-2"></span>
                    Review Session (Nov 16)
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* FAB */}
      <button
        className="fixed bottom-10 right-10 w-16 h-16 bg-primary-container text-on-primary rounded-full shadow-2xl shadow-primary/40 flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-40 group focus-visible:ring-4 focus-visible:ring-primary outline-none"
        aria-label="Create new planner event"
        title="Create new event"
      >
        <span className="material-symbols-outlined text-3xl group-hover:rotate-90 transition-transform" aria-hidden="true">add</span>
      </button>

      {/* Footer */}
      <footer className="bg-slate-100 w-full py-12 mt-20 border-t border-slate-200">
        <div className="flex flex-col md:flex-row justify-between items-center px-12 max-w-screen-2xl mx-auto space-y-6 md:space-y-0">
          <div className="text-xs font-medium uppercase tracking-widest text-slate-500">
            © 2024 Clinical Sanctuary. Institutional Access via Nightingale Medical University.
          </div>
          <div className="flex space-x-8 text-xs font-medium uppercase tracking-widest text-slate-500">
            <a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Institutional Login</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Support</a>
            <a href="#" className="hover:text-blue-600 transition-colors">NCLEX-RN Resources</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Planner;

import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="bg-surface font-body text-on-surface antialiased overflow-x-hidden min-h-screen">
      {/* TopNavBar */}
      <header className="fixed top-0 w-full z-50 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md shadow-sm shadow-blue-900/5 transition-all">
        <nav className="flex justify-between items-center h-16 px-6 max-w-screen-2xl mx-auto">
          <div className="text-xl font-bold tracking-tight text-blue-900 dark:text-blue-100">NCLEX XAV Technology</div>
          <div className="hidden md:flex items-center space-x-8 font-sans antialiased text-sm font-medium">
            <Link to="/dashboard" className="text-blue-700 dark:text-blue-400 border-b-2 border-blue-700 dark:border-blue-400 pb-1">Dashboard</Link>
            <Link to="/exam" className="text-slate-600 dark:text-slate-400 hover:text-blue-800 dark:hover:text-blue-200 transition-colors">Exam</Link>
            <Link to="/practice" className="text-slate-600 dark:text-slate-400 hover:text-blue-800 dark:hover:text-blue-200 transition-colors">Practice</Link>
            <Link to="/planner" className="text-slate-600 dark:text-slate-400 hover:text-blue-800 dark:hover:text-blue-200 transition-colors">Study Planner</Link>
            <Link to="/leaderboard" className="text-slate-600 dark:text-slate-400 hover:text-blue-800 dark:hover:text-blue-200 transition-colors">Leaderboard</Link>
          </div>
          <div className="flex items-center space-x-4">
            <button
              aria-label="Notifications"
              title="Notifications"
              className="p-2 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 rounded-lg active:scale-95 transition-transform duration-200 focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-primary"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-blue-900 dark:text-blue-400">notifications</span>
            </button>
            <Link
              to="/login"
              aria-label="User Account"
              title="User Account"
              className="p-2 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 rounded-lg active:scale-95 transition-transform duration-200 focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-primary"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-blue-900 dark:text-blue-400">account_circle</span>
            </Link>
          </div>
        </nav>
      </header>

      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative min-h-[921px] flex items-center bg-gradient-to-br from-[#D6F3F4] via-[#D6F3F4] to-white py-24 px-6 overflow-hidden">
          {/* Background Decorative Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #00346f 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>

          <div className="max-w-screen-2xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative z-10 text-left">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary-container/10 text-primary font-bold text-xs tracking-widest uppercase mb-6">NCLEX Prep Reimagined</span>
              <h1 className="text-5xl md:text-7xl font-black text-primary leading-[1.1] mb-8 tracking-tight">
                Pass Your NCLEX-RN <br /><span className="text-secondary">with Confidence</span>
              </h1>
              <p className="text-lg md:text-xl text-on-surface-variant max-w-xl mb-12 leading-relaxed">
                Experience Computerized Adaptive Testing (CAT) with Rasch Model. Our proprietary engine mirrors the actual NCLEX environment for unparalleled preparation.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-gradient-to-r from-primary to-primary-container text-white font-bold rounded-full shadow-lg shadow-primary/20 hover:shadow-xl hover:-translate-y-0.5 transition-all">
                  Get Started Free
                </button>
                <Link to="/login" className="px-8 py-4 border-2 border-primary text-primary text-center font-bold rounded-full hover:bg-primary/5 transition-all">
                  Login
                </Link>
              </div>
            </div>

            <div className="relative flex justify-center items-center">
              {/* Main Hero Visual */}
              <div className="relative w-72 h-72 md:w-[480px] md:h-[480px] rounded-full bg-white/40 border border-white/60 backdrop-blur-sm shadow-2xl flex items-center justify-center p-12">
                <div className="w-full h-full rounded-full bg-primary-container/5 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[120px] md:text-[200px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>laptop_mac</span>
                </div>

                {/* Floating Badges */}
                <div className="absolute -top-4 right-0 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce shadow-blue-900/10">
                  <div className="w-10 h-10 rounded-full bg-tertiary/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-tertiary">verified</span>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Success Rate</p>
                    <p className="text-sm font-black text-primary">99.2% Certified</p>
                  </div>
                </div>

                <div className="absolute bottom-8 -left-8 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 shadow-blue-900/10">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-secondary">clinical_notes</span>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Clinical Cases</p>
                    <p className="text-sm font-black text-primary">5,000+ Items</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-32 px-6 bg-surface">
          <div className="max-w-screen-2xl mx-auto">
            <div className="mb-20 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black text-primary mb-4 tracking-tight">Precision Training Features</h2>
              <p className="text-on-surface-variant max-w-2xl">Advanced tools designed to bridge the gap between academic knowledge and clinical application.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="bg-surface-container-lowest p-8 rounded-lg shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
                <div className="w-14 h-14 rounded-2xl bg-surface-container flex items-center justify-center mb-6 group-hover:bg-primary-container transition-colors">
                  <span className="material-symbols-outlined text-secondary group-hover:text-white">bar_chart</span>
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">Adaptive Testing</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">Our AI-driven CAT engine adjusts difficulty in real-time based on your performance, mimicking the actual NCLEX exam logic.</p>
              </div>

              {/* Feature 2 */}
              <div className="bg-surface-container-lowest p-8 rounded-lg shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
                <div className="w-14 h-14 rounded-2xl bg-surface-container flex items-center justify-center mb-6 group-hover:bg-primary-container transition-colors">
                  <span className="material-symbols-outlined text-secondary group-hover:text-white">assignment</span>
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">Next-Gen Questions</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">Master the new NGN item types: case studies, drag-and-drop, and trend questions with expert rationales for every answer.</p>
              </div>

              {/* Feature 3 */}
              <div className="bg-surface-container-lowest p-8 rounded-lg shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
                <div className="w-14 h-14 rounded-2xl bg-surface-container flex items-center justify-center mb-6 group-hover:bg-primary-container transition-colors">
                  <span className="material-symbols-outlined text-secondary group-hover:text-white">trophy</span>
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">Performance Tracking</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">Visualize your progress across all clinical areas. Identify weak points with granular data analysis and percentile rankings.</p>
              </div>

              {/* Feature 4 */}
              <div className="bg-surface-container-lowest p-8 rounded-lg shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
                <div className="w-14 h-14 rounded-2xl bg-surface-container flex items-center justify-center mb-6 group-hover:bg-primary-container transition-colors">
                  <span className="material-symbols-outlined text-secondary group-hover:text-white">menu_book</span>
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">Clinical Scenarios</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">Immerse yourself in high-fidelity clinical scenarios that require critical thinking and prioritization skills needed for nursing.</p>
              </div>

              {/* Feature 5 */}
              <div className="bg-surface-container-lowest p-8 rounded-lg shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
                <div className="w-14 h-14 rounded-2xl bg-surface-container flex items-center justify-center mb-6 group-hover:bg-primary-container transition-colors">
                  <span className="material-symbols-outlined text-secondary group-hover:text-white">schedule</span>
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">Timed Practice</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">Build your stamina with full-length timed exams. Learn to manage your pace while maintaining clinical accuracy under pressure.</p>
              </div>

              {/* Feature 6 */}
              <div className="bg-surface-container-lowest p-8 rounded-lg shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
                <div className="w-14 h-14 rounded-2xl bg-surface-container flex items-center justify-center mb-6 group-hover:bg-primary-container transition-colors">
                  <span className="material-symbols-outlined text-secondary group-hover:text-white">description</span>
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">PDF Reports</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">Generate comprehensive study reports. Track your historical data and print summaries for institutional or individual review.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Preview */}
        <section className="py-32 px-6 bg-surface-container-low relative overflow-hidden">
          <div className="max-w-screen-xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-black text-primary mb-6 tracking-tight">Simple Institutional & Personal Pricing</h2>
              <p className="text-on-surface-variant max-w-xl mx-auto">Choose the path that fits your clinical journey. No hidden fees, just excellence.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
              {/* Free Tier */}
              <div className="glass-card p-10 rounded-xl border border-white relative group overflow-hidden shadow-2xl shadow-blue-900/5">
                <div className="absolute top-4 right-4 bg-slate-200 text-slate-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Free</div>
                <div className="text-4xl mb-6">🌱</div>
                <h3 className="text-2xl font-black text-primary mb-2">परिचय (Parichaya)</h3>
                <p className="text-slate-500 text-sm mb-8">Begin your journey with essential clinical assessments.</p>
                <div className="mb-10">
                  <span className="text-5xl font-black text-primary">Rs. 0</span>
                  <span className="text-slate-400 font-medium">/forever</span>
                </div>
                <ul className="space-y-4 mb-10 text-sm font-medium text-on-surface-variant">
                  <li className="flex items-center gap-3"><span className="material-symbols-outlined text-tertiary text-lg">check_circle</span> 50 CAT Simulation Items</li>
                  <li className="flex items-center gap-3"><span className="material-symbols-outlined text-tertiary text-lg">check_circle</span> Basic Performance Analytics</li>
                  <li className="flex items-center gap-3"><span className="material-symbols-outlined text-tertiary text-lg">check_circle</span> Community Support Access</li>
                </ul>
                <button className="w-full py-4 rounded-full border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-all">Start Now</button>
              </div>

              {/* Premium Tier */}
              <div className="glass-card p-10 rounded-xl border-2 border-primary-container relative group overflow-hidden shadow-2xl shadow-primary/10">
                <div className="absolute top-4 right-4 bg-primary-container text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Popular</div>
                <div className="text-4xl mb-6">🚀</div>
                <h3 className="text-2xl font-black text-primary mb-2">आगमन (Aagaman)</h3>
                <p className="text-slate-500 text-sm mb-8">The complete suite for students who demand excellence.</p>
                <div className="mb-10">
                  <span className="text-5xl font-black text-primary">Rs. 999+</span>
                  <span className="text-slate-400 font-medium">/term</span>
                </div>
                <ul className="space-y-4 mb-10 text-sm font-medium text-on-surface-variant">
                  <li className="flex items-center gap-3"><span className="material-symbols-outlined text-tertiary text-lg">check_circle</span> Unlimited CAT Simulations</li>
                  <li className="flex items-center gap-3"><span className="material-symbols-outlined text-tertiary text-lg">check_circle</span> Full NGN Case Study Library</li>
                  <li className="flex items-center gap-3"><span className="material-symbols-outlined text-tertiary text-lg">check_circle</span> Advanced Predictive Reporting</li>
                  <li className="flex items-center gap-3"><span className="material-symbols-outlined text-tertiary text-lg">check_circle</span> 24/7 Clinical Expert Mentoring</li>
                </ul>
                <Link to="/pricing" className="block text-center w-full py-4 rounded-full bg-primary text-white font-bold hover:bg-primary-container transition-all shadow-lg shadow-primary/20">Upgrade to Pro</Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* SideNavBar (Hidden on Mobile) */}
      <aside className="hidden lg:flex fixed left-0 top-16 h-[calc(100vh-64px)] w-64 flex-col p-4 space-y-2 bg-slate-50 dark:bg-slate-950 border-r-0 tonal-shift bg-slate-100 dark:bg-slate-900 z-40">
        <div className="mb-8 p-4">
          <h4 className="text-lg font-black text-blue-900 dark:text-white">NCLEX XAV</h4>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Clinical Portal</p>
        </div>
        <div className="flex-grow space-y-1">
          <Link to="/dashboard" className="flex items-center gap-4 bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-200 rounded-xl px-4 py-3 font-sans text-sm font-semibold active:translate-x-1 transition-transform">
            <span className="material-symbols-outlined">dashboard</span> Dashboard
          </Link>
          <Link to="/exam" className="flex items-center gap-4 text-slate-500 dark:text-slate-400 px-4 py-3 hover:text-blue-700 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-all font-sans text-sm font-semibold">
            <span className="material-symbols-outlined">quiz</span> Exam
          </Link>
          <Link to="/practice" className="flex items-center gap-4 text-slate-500 dark:text-slate-400 px-4 py-3 hover:text-blue-700 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-all font-sans text-sm font-semibold">
            <span className="material-symbols-outlined">menu_book</span> Practice
          </Link>
          <Link to="/planner" className="flex items-center gap-4 text-slate-500 dark:text-slate-400 px-4 py-3 hover:text-blue-700 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-all font-sans text-sm font-semibold">
            <span className="material-symbols-outlined">calendar_today</span> Planner
          </Link>
          <Link to="/leaderboard" className="flex items-center gap-4 text-slate-500 dark:text-slate-400 px-4 py-3 hover:text-blue-700 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-all font-sans text-sm font-semibold">
            <span className="material-symbols-outlined">leaderboard</span> Leaderboard
          </Link>
        </div>
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-1">
          <Link to="/profile" className="flex items-center gap-4 text-slate-500 dark:text-slate-400 px-4 py-3 hover:text-blue-700 transition-all font-sans text-sm font-semibold">
            <span className="material-symbols-outlined">settings</span> Settings
          </Link>
          <button className="w-full flex items-center gap-4 text-slate-500 dark:text-slate-400 px-4 py-3 hover:text-blue-700 transition-all font-sans text-sm font-semibold">
            <span className="material-symbols-outlined">help</span> Support
          </button>
        </div>
      </aside>

      {/* BottomNavBar (Mobile Only) */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-end px-4 pb-6 pt-2 lg:hidden bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl shadow-[0_-8px_30px_rgb(0,0,0,0.04)] rounded-t-[2.5rem] no-border tonal-layering">
        <Link to="/" className="flex flex-col items-center justify-center bg-blue-600 dark:bg-blue-500 text-white rounded-2xl px-5 py-2 mb-1 tap-highlight-transparent transition-all duration-300 ease-out">
          <span className="material-symbols-outlined">home</span>
          <span className="text-[10px] font-bold uppercase tracking-wider">Home</span>
        </Link>
        <Link to="/exam" className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 px-4 py-2">
          <span className="material-symbols-outlined">edit_note</span>
          <span className="text-[10px] font-bold uppercase tracking-wider">Exam</span>
        </Link>
        <Link to="/practice" className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 px-4 py-2">
          <span className="material-symbols-outlined">history_edu</span>
          <span className="text-[10px] font-bold uppercase tracking-wider">Practice</span>
        </Link>
        <Link to="/planner" className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 px-4 py-2">
          <span className="material-symbols-outlined">event_note</span>
          <span className="text-[10px] font-bold uppercase tracking-wider">Planner</span>
        </Link>
        <Link to="/profile" className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 px-4 py-2">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[10px] font-bold uppercase tracking-wider">Profile</span>
        </Link>
      </nav>

      {/* Footer */}
      <footer className="w-full py-12 px-8 bg-slate-950 dark:bg-black border-t border-slate-900 lg:pl-72">
        <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col gap-2">
            <div className="text-blue-500 font-bold text-xl">NCLEX XAV Technology</div>
            <p className="text-xs font-light tracking-wide text-slate-400">Clinical Excellence Guaranteed.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#" className="text-slate-500 hover:text-slate-300 text-xs font-light tracking-wide transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-500 hover:text-slate-300 text-xs font-light tracking-wide transition-colors">Terms of Service</a>
            <a href="#" className="text-slate-500 hover:text-slate-300 text-xs font-light tracking-wide transition-colors">Contact Support</a>
            <a href="#" className="text-slate-500 hover:text-slate-300 text-xs font-light tracking-wide transition-colors">Institutional Access</a>
          </div>
          <div className="flex gap-4">
            <a
              href="#"
              aria-label="Share"
              title="Share"
              className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-blue-400 opacity-80 hover:opacity-100 transition-all focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <span aria-hidden="true" className="material-symbols-outlined !text-sm">share</span>
            </a>
            <a
              href="#"
              aria-label="Community Forum"
              title="Community Forum"
              className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-blue-400 opacity-80 hover:opacity-100 transition-all focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <span aria-hidden="true" className="material-symbols-outlined !text-sm">forum</span>
            </a>
          </div>
        </div>
        <div className="mt-8 text-center text-[10px] text-slate-600 border-t border-slate-900 pt-8">
          © 2024 NCLEX XAV Technology. Clinical Excellence Guaranteed. All rights reserved. Registered under Medical Education Digital Standards.
        </div>
      </footer>
    </div>
  );
};

export default Home;

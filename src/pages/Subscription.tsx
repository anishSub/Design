import React from 'react';
import { Link } from 'react-router-dom';

const Subscription: React.FC = () => {
  return (
    <div className="text-on-surface antialiased bg-[#f7f9ff] min-h-screen">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-[#ffffff]/70 dark:bg-slate-900/70 backdrop-blur-md shadow-[0_32px_64px_-15px_rgba(0,0,0,0.06)] h-16">
        <div className="flex justify-between items-center px-8 h-16 w-full max-w-screen-2xl mx-auto">
          <div className="flex items-center gap-8">
            <span className="text-xl font-bold tracking-tighter text-[#00346f] dark:text-white">NCLEX Sanctuary</span>
            <div className="hidden md:flex gap-6">
              <Link to="/planner" className="text-slate-500 dark:text-slate-400 hover:text-[#00346f] font-medium text-sm tracking-tight transition-colors duration-300">Study Plan</Link>
              <Link to="/practice" className="text-slate-500 dark:text-slate-400 hover:text-[#00346f] font-medium text-sm tracking-tight transition-colors duration-300">Question Bank</Link>
              <Link to="/profile" className="text-slate-500 dark:text-slate-400 hover:text-[#00346f] font-medium text-sm tracking-tight transition-colors duration-300">Performance</Link>
              <Link to="/subscription" className="text-[#004a99] dark:text-blue-400 border-b-2 border-[#004a99] pb-1 font-medium text-sm tracking-tight">Subscriptions</Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full hover:bg-slate-50 transition-colors focus-visible:ring-2 focus-visible:ring-primary outline-none" aria-label="Notifications" title="Notifications">
              <span aria-hidden="true" className="material-symbols-outlined text-slate-600">notifications</span>
            </button>
            <button className="p-2 rounded-full hover:bg-slate-50 transition-colors focus-visible:ring-2 focus-visible:ring-primary outline-none" aria-label="Help" title="Help">
              <span aria-hidden="true" className="material-symbols-outlined text-slate-600">help_outline</span>
            </button>
            <Link to="/profile">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_UAO7_iruYPp1tm4u5mlCjTyJ2caBQoCQKX-bFqzqwz8BFTspt8RyOxFxkPmEBajKBMit8d7y2UmiNFQY2rUhVTJ3Lx2cQ5hU0Owe9QRmXhrgflNkgMrKVWydNwqSpO05PzJlssHz6LwGTXTuG0W_lwNjrGcQvM83kOyfPoT-tE3Q1CESQHpahQt1vgEui_hs4DLBOzJAGLyAygEq0Mt3bVjTvC3OgFQ5kvJCqbOWcp2YvWPBaJWGzHwUUCDcHU1BaX7tbC9R5sdM" alt="User clinical profile" data-alt="Professional headshot of a healthcare worker in clean medical scrubs against a neutral clinical background with soft lighting" className="w-8 h-8 rounded-full object-cover ring-2 ring-surface-container" />
            </Link>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-20 px-8 max-w-screen-2xl mx-auto">
        <div className="flex flex-col gap-10">
          {/* Header Section */}
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight text-primary">Subscription Dashboard</h1>
              <p className="text-secondary mt-2 font-medium">Manage your clinical excellence journey and billing preferences.</p>
            </div>
            <div className="flex gap-4">
              <button className="px-6 py-3 bg-surface-container-high text-primary font-semibold rounded-full hover:bg-surface-variant transition-all scale-95 active:scale-90">
                Update Payment Method
              </button>
              <Link to="/pricing" className="px-6 py-3 bg-primary text-on-primary font-semibold rounded-full shadow-lg hover:bg-primary-container transition-all scale-95 active:scale-90">
                Upgrade Plan
              </Link>
            </div>
          </header>

          {/* Top Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Current Plan Card (Bento Focus) */}
            <div className="lg:col-span-7 bg-surface-container-lowest rounded-lg p-8 shadow-[0_32px_64px_-15px_rgba(0,0,0,0.06)] relative overflow-hidden flex flex-col justify-between min-h-[320px]">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>

              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center">
                    <span aria-hidden="true" className="material-symbols-outlined text-primary">workspace_premium</span>
                  </div>
                  <span className="px-4 py-1 rounded-full bg-tertiary/10 text-tertiary text-xs font-bold uppercase tracking-wider">Active</span>
                </div>
                <h2 className="text-3xl font-bold text-on-surface mb-2">Aagaman (Monthly) 🚀</h2>
                <p className="text-slate-500 font-medium">Your subscription renews on <span className="text-on-surface font-bold">Nov 15, 2024</span></p>
              </div>

              <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1">Status</span>
                  <span className="text-sm font-semibold text-tertiary flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-tertiary"></span> Premium
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1">Price</span>
                  <span className="text-sm font-semibold text-on-surface">$29.99/mo</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1">Members</span>
                  <span className="text-sm font-semibold text-on-surface">1 Clinician</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1">Method</span>
                  <span className="text-sm font-semibold text-on-surface">•••• 4242</span>
                </div>
              </div>
            </div>

            {/* Feature Checklist */}
            <div className="lg:col-span-5 bg-surface-container rounded-lg p-8">
              <h3 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
                <span aria-hidden="true" className="material-symbols-outlined">verified</span>
                Feature Access
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 bg-surface-container-lowest p-4 rounded-xl">
                  <span aria-hidden="true" className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  <span className="font-medium text-on-surface">Adaptive CAT Exams</span>
                </div>
                <div className="flex items-center gap-4 bg-surface-container-lowest p-4 rounded-xl">
                  <span aria-hidden="true" className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  <span className="font-medium text-on-surface">Detailed Analytics</span>
                </div>
                <div className="flex items-center gap-4 bg-surface-container-lowest p-4 rounded-xl">
                  <span aria-hidden="true" className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  <span className="font-medium text-on-surface">Clinical Scenarios</span>
                </div>
                <div className="flex items-center gap-4 bg-surface-container-lowest p-4 rounded-xl">
                  <span aria-hidden="true" className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  <span className="font-medium text-on-surface">Priority Support</span>
                </div>
              </div>
            </div>
          </div>

          {/* Usage Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm border-b-4 border-primary">
              <div className="flex justify-between items-start mb-4">
                <span className="text-slate-500 font-bold text-xs uppercase tracking-widest">Exams Taken</span>
                <span aria-hidden="true" className="material-symbols-outlined text-secondary">assignment</span>
              </div>
              <div className="text-4xl font-extrabold text-primary">12</div>
              <div className="mt-2 text-xs text-secondary font-medium">84th Percentile</div>
            </div>

            <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm border-b-4 border-primary-container">
              <div className="flex justify-between items-start mb-4">
                <span className="text-slate-500 font-bold text-xs uppercase tracking-widest">Questions Practiced</span>
                <span aria-hidden="true" className="material-symbols-outlined text-secondary">quiz</span>
              </div>
              <div className="text-4xl font-extrabold text-primary-container">450</div>
              <div className="mt-2 text-xs text-secondary font-medium">+12% from last week</div>
            </div>

            <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm border-b-4 border-secondary">
              <div className="flex justify-between items-start mb-4">
                <span className="text-slate-500 font-bold text-xs uppercase tracking-widest">Study Time</span>
                <span aria-hidden="true" className="material-symbols-outlined text-secondary">timer</span>
              </div>
              <div className="text-4xl font-extrabold text-secondary">24h 15m</div>
              <div className="mt-2 text-xs text-secondary font-medium">Focused clinical review</div>
            </div>
          </div>

          {/* Billing History Table */}
          <section className="bg-surface-container-lowest rounded-lg p-8 shadow-[0_32px_64px_-15px_rgba(0,0,0,0.06)]">
            <h3 className="text-xl font-bold text-on-surface mb-8">Billing History</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-surface-container-high">
                    <th className="pb-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Date</th>
                    <th className="pb-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Plan</th>
                    <th className="pb-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Amount</th>
                    <th className="pb-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Status</th>
                    <th className="pb-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container">
                  <tr className="hover:bg-surface-container/30 transition-colors">
                    <td className="py-5 font-medium text-on-surface">Oct 15, 2024</td>
                    <td className="py-5 text-secondary">Aagaman Monthly</td>
                    <td className="py-5 font-bold text-on-surface">$29.99</td>
                    <td className="py-5"><span className="px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold rounded-full">PAID</span></td>
                    <td className="py-5 text-right">
                      <button className="text-primary hover:underline font-bold text-sm flex items-center justify-end gap-1 ml-auto">
                        <span aria-hidden="true" className="material-symbols-outlined text-sm">download</span>
                        Download Invoice
                      </button>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container/30 transition-colors">
                    <td className="py-5 font-medium text-on-surface">Sep 15, 2024</td>
                    <td className="py-5 text-secondary">Aagaman Monthly</td>
                    <td className="py-5 font-bold text-on-surface">$29.99</td>
                    <td className="py-5"><span className="px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold rounded-full">PAID</span></td>
                    <td className="py-5 text-right">
                      <button className="text-primary hover:underline font-bold text-sm flex items-center justify-end gap-1 ml-auto">
                        <span aria-hidden="true" className="material-symbols-outlined text-sm">download</span>
                        Download Invoice
                      </button>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container/30 transition-colors">
                    <td className="py-5 font-medium text-on-surface">Aug 15, 2024</td>
                    <td className="py-5 text-secondary">Aagaman Monthly</td>
                    <td className="py-5 font-bold text-on-surface">$29.99</td>
                    <td className="py-5"><span className="px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold rounded-full">PAID</span></td>
                    <td className="py-5 text-right">
                      <button className="text-primary hover:underline font-bold text-sm flex items-center justify-end gap-1 ml-auto">
                        <span aria-hidden="true" className="material-symbols-outlined text-sm">download</span>
                        Download Invoice
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Quick Actions / Danger Zone */}
          <section className="flex flex-col md:flex-row gap-6 p-8 border-2 border-dashed border-outline-variant/30 rounded-lg bg-surface-dim/20">
            <div className="flex-1">
              <h4 className="text-lg font-bold text-primary">Need a break?</h4>
              <p className="text-secondary text-sm">You can cancel your subscription at any time. You will maintain access until the end of the current billing cycle.</p>
            </div>
            <div className="flex items-center">
              <button className="px-6 py-3 text-error font-bold text-sm uppercase tracking-widest hover:bg-error-container rounded-full transition-colors">
                Cancel Subscription
              </button>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 dark:bg-slate-950 w-full py-12 px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 w-full border-t border-slate-200/50 dark:border-slate-800/50 pt-8 max-w-screen-2xl mx-auto">
          <p className="font-sans text-xs uppercase tracking-widest font-semibold text-slate-400">© 2024 NCLEX Sanctuary. Clinical Excellence Guaranteed.</p>
          <div className="flex flex-wrap justify-center gap-8">
            <a href="#" className="font-sans text-xs uppercase tracking-widest font-semibold text-slate-400 hover:text-[#004a99] underline decoration-2 underline-offset-4 transition-all opacity-80 hover:opacity-100">Terms of Service</a>
            <a href="#" className="font-sans text-xs uppercase tracking-widest font-semibold text-slate-400 hover:text-[#004a99] underline decoration-2 underline-offset-4 transition-all opacity-80 hover:opacity-100">Privacy Policy</a>
            <a href="#" className="font-sans text-xs uppercase tracking-widest font-semibold text-slate-400 hover:text-[#004a99] underline decoration-2 underline-offset-4 transition-all opacity-80 hover:opacity-100">Institutional Licensing</a>
            <a href="#" className="font-sans text-xs uppercase tracking-widest font-semibold text-slate-400 hover:text-[#004a99] underline decoration-2 underline-offset-4 transition-all opacity-80 hover:opacity-100">Support Center</a>
            <a href="#" className="font-sans text-xs uppercase tracking-widest font-semibold text-slate-400 hover:text-[#004a99] underline decoration-2 underline-offset-4 transition-all opacity-80 hover:opacity-100">ADA Compliance</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Subscription;

import React from 'react';
import { Link } from 'react-router-dom';

const Scenarios: React.FC = () => {
  return (
    <div className="bg-surface text-on-surface antialiased min-h-screen flex flex-col">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl shadow-sm shadow-blue-900/5">
        <div className="flex justify-between items-center w-full px-6 py-3 max-w-8xl mx-auto">
          <div className="text-xl font-bold tracking-tight text-blue-900 dark:text-blue-400">
            NCLEX Master
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/dashboard" className="text-slate-500 dark:text-slate-400 hover:text-blue-800 dark:hover:text-blue-200 transition-colors">Dashboard</Link>
            <Link to="/practice" className="text-slate-500 dark:text-slate-400 hover:text-blue-800 dark:hover:text-blue-200 transition-colors">Practice</Link>
            <Link to="/scenarios" className="text-blue-700 dark:text-blue-400 font-semibold border-b-2 border-blue-700 dark:border-blue-400 pb-1">Simulations</Link>
            <Link to="/profile" className="text-slate-500 dark:text-slate-400 hover:text-blue-800 dark:hover:text-blue-200 transition-colors">Analysis</Link>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 rounded-lg transition-all duration-300 ease-in-out active:scale-95 focus-visible:ring-2 focus-visible:ring-primary outline-none" aria-label="Notifications" title="Notifications">
              <span aria-hidden="true" className="material-symbols-outlined text-blue-900 dark:text-blue-300">notifications</span>
            </button>
            <button className="p-2 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 rounded-lg transition-all duration-300 ease-in-out active:scale-95 focus-visible:ring-2 focus-visible:ring-primary outline-none" aria-label="Help" title="Help">
              <span aria-hidden="true" className="material-symbols-outlined text-blue-900 dark:text-blue-300">help_outline</span>
            </button>
            <Link to="/profile" className="h-8 w-8 rounded-full bg-surface-container-highest overflow-hidden border border-outline-variant/30">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaEbS-FiGIiXT613qxN9RyRsDyaqzWvbOvvAEDk3gGNA1qJV_ITi-rH7JafLtkuEBFdY-WWmHIwgNw7DP_INtDKA4BE7rL35GIeo7pCWAYtpuWV4j4wIjJRX-5e3t1_s8XnsFCoUCt97HwUT-r-WWGuSbZ7FPifyZFIhsWqgjMqSCJlmCPXAw3N5VbaOA4Eqb14HTR9qoERp7Pr9JjC49iEts_IN18vo5rd4YRQuMJ3xieN1hPmVEl9VuleCZZS9LeBxZXWLjNAY4X" alt="User clinical profile" data-alt="professional portrait of a medical practitioner in a clean clinical environment with soft natural lighting" />
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-1 pt-24 pb-20 px-6 max-w-7xl mx-auto">
        {/* Hero Header */}
        <header className="mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-secondary font-semibold tracking-wider text-xs uppercase mb-3 block">Next-Generation NCLEX (NGN)</span>
              <h1 className="text-5xl font-extrabold tracking-tight text-primary mb-4">Clinical Scenario Practice</h1>
              <p className="text-lg text-on-surface-variant leading-relaxed">
                Master complex cases with exhibit-based sequential questions. Develop clinical judgment through immersive patient simulations designed for nursing excellence.
              </p>
            </div>
            <div className="hidden lg:flex flex-col items-end">
              <div className="bg-surface-container p-4 rounded-lg flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-tertiary-container/10 flex items-center justify-center text-tertiary">
                  <span aria-hidden="true" className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-primary">84% Readiness</p>
                  <p className="text-[0.7rem] text-on-surface-variant uppercase tracking-tighter">Current Mastery Level</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Bento Grid for Categories/Featured */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-2xl font-bold text-primary">Available Scenarios</h2>
              <div className="flex items-center gap-2 bg-surface-container-low px-3 py-1.5 rounded-full">
                <span aria-hidden="true" className="material-symbols-outlined text-sm text-secondary">filter_list</span>
                <span className="text-xs font-medium text-secondary">All Specialties</span>
              </div>
            </div>

            {/* Scenario Card 1 */}
            <div className="group bg-surface-container-lowest rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-transparent hover:border-primary/5">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="w-full md:w-48 h-32 rounded-md overflow-hidden bg-surface-container-high shrink-0">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfcIz84A5CzCUaKaQZE9N4JJJz5bjXTXWXl8Z_M_rAT6SxPPQFp2SscpFRORp-FfqQ83UI9Z1GmqWGZdSKbe93wzGtGERTgfaFhcPlmFRtlOuxGg9n4FgspE2p9EFYT6WxEx6LV9CFYelB3seKHmk5v-qh6M2W7pE3GxtY5aEz2_NFyBc7ss2V5cSECcDAJtrKA0XnGugXxeQknQNYXwV_aPgmxxu-osHXqH-U0fVY1h8yPSj5gB8eKxnd6q6ZHG26stnPZ8G71OL8" alt="Clinical illustration" data-alt="Modern medical facility room with surgical equipment and orthopedic patient model focused on hip replacement details" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-2.5 py-0.5 bg-error-container text-on-error-container text-[0.65rem] font-bold uppercase rounded-full">High</span>
                      <span className="text-xs font-medium text-on-surface-variant">6 questions</span>
                    </div>
                    <h3 className="text-xl font-bold text-primary mb-1">Post-Operative Care - Hip Replacement</h3>
                    <p className="text-sm text-on-surface-variant mb-4">Manage a 72-year-old male 4 hours post-THA. Assess neurovascular status and implement appropriate safety protocols.</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Link to="/exam" className="bg-primary-container text-on-primary px-6 py-2 rounded-full text-sm font-semibold hover:bg-primary transition-colors shadow-sm active:scale-95 inline-block">
                        Start Scenario
                      </Link>
                      <div className="flex items-center gap-1.5 text-secondary">
                        <span aria-hidden="true" className="material-symbols-outlined text-lg">history</span>
                        <span className="text-xs font-medium">New</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Scenario Card 2 */}
            <div className="group bg-surface-container-lowest rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-transparent hover:border-primary/5">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="w-full md:w-48 h-32 rounded-md overflow-hidden bg-surface-container-high shrink-0">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuY91VBCqFl9Lqi8KE2QvpttVH2hMVokqF4DTT6FUZyQ-l2XzPjONUrih9a0l_WVEhFPabMzxmUSjHh0UkH5y4CsffRdVLyeyAo-AXApkcbxOcJ8U-j9hcGDLAER5bOWSd9FoVbmYnwosZwoWXKoXMP-TjMaxcGynjMdKm8rl-MkUU7Q1qEWxKWAgsaXEYSsIhBZNRwCcHFgdTa2XGBGyAuTvZXuAK9OOM7CTeq1ndN_3haoR-fo8PAoAJZRX4IOS1Vti38QtRFAHi" alt="Clinical illustration" data-alt="Abstract medical visualization of pulmonary system with soft teal and blue lighting, clean and professional clinical aesthetic" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-2.5 py-0.5 bg-surface-container-high text-primary text-[0.65rem] font-bold uppercase rounded-full">Medium</span>
                      <span className="text-xs font-medium text-on-surface-variant">8 questions</span>
                    </div>
                    <h3 className="text-xl font-bold text-primary mb-1">Acute Respiratory Distress Syndrome</h3>
                    <p className="text-sm text-on-surface-variant mb-4">Prioritize interventions for a patient exhibiting sudden onset of dyspnea and decreasing SpO2 levels.</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 w-full">
                      <Link to="/exam/results" className="bg-surface-container-high text-primary px-6 py-2 rounded-full text-sm font-semibold hover:bg-surface-container-highest transition-colors active:scale-95 inline-block">
                        Review
                      </Link>
                      <div className="flex-grow max-w-[120px]">
                        <div className="flex justify-between text-[0.65rem] mb-1 font-bold text-tertiary">
                          <span>Accuracy</span>
                          <span>92%</span>
                        </div>
                        <div className="w-full h-1.5 bg-surface-container-high rounded-full overflow-hidden">
                          <div className="h-full bg-tertiary-fixed-dim" style={{ width: '92%' }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Scenario Card 3 */}
            <div className="group bg-surface-container-lowest rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-transparent hover:border-primary/5">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="w-full md:w-48 h-32 rounded-md overflow-hidden bg-surface-container-high shrink-0">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZTSGl1Nzk5zzrM4kBnCrchBU62tUtpY1Tf7n-bnmIklBU_lZQH0GUngRskiQuNt3bl_ZXFQuqCpZGI6wLB62-BMhkdUApV1ww3MN_9Xeey_2Cu7Sac4dA5kOLqjBJCZZjPvjWDwUL-Wrg23Lvi2kTBg1dhPsYDKWbuJIzwcNnkeS2b4_sxXxkibTdkkUJfgwhnkH421BW0uoGbngMjkSFkhJcuhW4HIuhIapTvhtrLvabrWs7ZpL6vQgF10tuA4XSyNM2qsMQYHz5" alt="Clinical illustration" data-alt="Laboratory equipment with micro-pipettes and chemical flasks under clinical blue light, high precision research atmosphere" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-2.5 py-0.5 bg-surface-container-high text-primary text-[0.65rem] font-bold uppercase rounded-full">Low</span>
                      <span className="text-xs font-medium text-on-surface-variant">5 questions</span>
                    </div>
                    <h3 className="text-xl font-bold text-primary mb-1">Diabetes Management & Education</h3>
                    <p className="text-sm text-on-surface-variant mb-4">Evaluate patient teaching and insulin administration techniques for a newly diagnosed Type 2 Diabetic.</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Link to="/exam" className="bg-primary-container text-on-primary px-6 py-2 rounded-full text-sm font-semibold hover:bg-primary transition-colors shadow-sm active:scale-95 inline-block">
                        Start Scenario
                      </Link>
                      <div className="flex items-center gap-1.5 text-secondary">
                        <span aria-hidden="true" className="material-symbols-outlined text-lg">history</span>
                        <span className="text-xs font-medium">Attempted 2d ago</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Sidebar / Progress Tracking */}
          <aside className="lg:col-span-4 space-y-8">
            {/* Clinical Badge UI */}
            <div className="bg-primary p-8 rounded-lg text-white shadow-xl relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
              <div className="relative z-10">
                <h4 className="text-sm font-medium text-primary-fixed uppercase tracking-widest mb-6">Expert Performance</h4>
                <div className="flex items-center gap-6 mb-8">
                  <div className="relative flex items-center justify-center">
                    <svg className="w-20 h-20 transform -rotate-90">
                      <circle className="text-white/20" cx="40" cy="40" fill="transparent" r="36" stroke="currentColor" strokeWidth="6"></circle>
                      <circle className="text-tertiary-fixed" cx="40" cy="40" fill="transparent" r="36" stroke="currentColor" strokeDasharray="226.2" strokeDashoffset="45.24" strokeWidth="6"></circle>
                    </svg>
                    <span className="absolute text-xl font-bold">80%</span>
                  </div>
                  <div>
                    <p className="text-2xl font-bold leading-tight">Scenario Mastery</p>
                    <p className="text-xs text-primary-fixed opacity-80">12 of 15 Scenarios Passed</p>
                  </div>
                </div>
                <Link to="/profile" className="block text-center w-full py-3 bg-white text-primary rounded-full text-sm font-bold shadow-lg hover:bg-blue-50 transition-colors">
                  View Detailed Analysis
                </Link>
              </div>
            </div>

            {/* Skill Breakdown */}
            <div className="bg-surface-container rounded-lg p-6">
              <h4 className="text-sm font-bold text-primary mb-4 uppercase tracking-wider">Skill Distribution</h4>
              <div className="space-y-4">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-on-surface-variant">Pharmacology</span>
                    <span className="text-primary">88%</span>
                  </div>
                  <div className="w-full h-1 bg-white rounded-full">
                    <div className="h-full bg-primary rounded-full" style={{ width: '88%' }}></div>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-on-surface-variant">Surgical Prep</span>
                    <span className="text-primary">64%</span>
                  </div>
                  <div className="w-full h-1 bg-white rounded-full">
                    <div className="h-full bg-primary rounded-full" style={{ width: '64%' }}></div>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-on-surface-variant">Triage Prioritization</span>
                    <span className="text-primary">95%</span>
                  </div>
                  <div className="w-full h-1 bg-white rounded-full">
                    <div className="h-full bg-primary rounded-full" style={{ width: '95%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Tips Card */}
            <div className="bg-surface-container-low border border-outline-variant/20 rounded-lg p-6">
              <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center text-secondary mb-4">
                <span aria-hidden="true" className="material-symbols-outlined">lightbulb</span>
              </div>
              <h4 className="font-bold text-primary mb-2">Scenario Pro-Tip</h4>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                NGN scenarios are sequential. Your response to one question may influence the information provided in the next exhibit. Read all findings carefully.
              </p>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center w-full px-8 py-12 space-y-4 md:space-y-0 max-w-8xl mx-auto">
          <div className="text-xs font-medium tracking-wide uppercase text-slate-500 dark:text-slate-400">
            © 2024 Clinical Sanctuary Medical Education. Institutional Access.
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#" className="text-xs font-medium tracking-wide uppercase text-slate-400 hover:text-blue-500 transition-colors">Terms of Service</a>
            <a href="#" className="text-xs font-medium tracking-wide uppercase text-slate-400 hover:text-blue-500 transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs font-medium tracking-wide uppercase text-slate-400 hover:text-blue-500 transition-colors">Institutional Login</a>
            <a href="#" className="text-xs font-medium tracking-wide uppercase text-slate-400 hover:text-blue-500 transition-colors">Support</a>
            <a href="#" className="text-xs font-medium tracking-wide uppercase text-slate-400 hover:text-blue-500 transition-colors">Faculty Portal</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Scenarios;

import React from 'react';
import { Link } from 'react-router-dom';

const Pricing: React.FC = () => {
  return (
    <div className="bg-[#D6F3F4] text-on-surface selection:bg-primary-fixed min-h-screen flex flex-col">
      {/* TopNavBar Shell */}
      <header className="fixed top-0 w-full z-50 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md shadow-sm shadow-blue-900/5">
        <nav className="flex justify-between items-center px-8 h-20 w-full max-w-7xl mx-auto">
          <div className="text-2xl font-black text-blue-900 dark:text-blue-200 tracking-tighter">NCLEX XAV</div>
          <div className="hidden md:flex items-center gap-8 font-sans text-sm font-medium tracking-tight">
            <Link to="/practice" className="text-slate-600 dark:text-slate-400 hover:text-blue-900 transition-colors">Practice</Link>
            <Link to="/exam" className="text-slate-600 dark:text-slate-400 hover:text-blue-900 transition-colors">Assessments</Link>
            <Link to="/profile" className="text-slate-600 dark:text-slate-400 hover:text-blue-900 transition-colors">Performance</Link>
            <Link to="/planner" className="text-slate-600 dark:text-slate-400 hover:text-blue-900 transition-colors">Study Plans</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login" className="px-6 py-2.5 rounded-full text-sm font-semibold text-slate-600 hover:bg-blue-50/50 transition-all">Login</Link>
            <button className="px-6 py-2.5 rounded-full text-sm font-semibold bg-primary text-on-primary shadow-lg shadow-primary/20 hover:scale-95 duration-200 ease-in-out">Sign Up</button>
          </div>
        </nav>
      </header>

      <main className="pt-20 flex-grow">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-24 px-8">
          <div className="absolute inset-0 opacity-5 pointer-events-none flex justify-center items-center">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGnY8WwMu3DoBSb9Yzfap33JthN0uqOpiIB8j97hkki3lr3YnXg34Dxvt0ZKsX9P1G0oUe2G5BR2nI8uSi_LA5kqPrAonO0xo0mKokvjt3uBE2BEfhyP8zStMO3medQhsppMFv5suRKo90Wh54N6tRE3rhS1sAwwTEiUVLFfM3Gooyy6GVl2u_xpUHfav_3ZvVTieck40YM5AF7A_XaylPXZIr7AAiU_0S0wjeFtS8czLqiT5I-pAXgSgibOY3mrt6lcZ2VVfQ4rEI" alt="" data-alt="Abstract medical background featuring a subtle stethoscope and DNA double helix motifs in soft blue and white tones" className="w-full h-full object-cover scale-110 blur-sm" />
          </div>
          <div className="max-w-7xl mx-auto relative z-10 text-center">
            <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-primary-fixed text-primary text-xs font-bold tracking-widest uppercase">Pricing & Plans</span>
            <h1 className="text-5xl md:text-7xl font-black text-primary tracking-tighter mb-8 leading-tight">
              Choose Your Path <br />to Success
            </h1>
            <p className="max-w-2xl mx-auto text-xl text-secondary font-medium leading-relaxed opacity-80">
              Start free, upgrade anytime. All plans are designed to help you pass the NCLEX-RN on your first attempt.
            </p>
          </div>
        </section>

        {/* Pricing Cards Section */}
        <section className="max-w-7xl mx-auto px-8 pb-32">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {/* Free Tier */}
            <div className="bg-surface-container-lowest p-10 rounded-lg shadow-sm hover:shadow-xl transition-shadow duration-500 flex flex-col h-full border border-white/50">
              <div className="flex items-center justify-between mb-8">
                <span className="text-4xl">🌱</span>
                <span className="font-bold text-slate-400 tracking-tighter uppercase text-xs">Tier 1</span>
              </div>
              <h3 className="text-3xl font-black text-primary mb-2 tracking-tight">परिचय (Parichaya)</h3>
              <div className="flex items-baseline mb-8">
                <span className="text-4xl font-black text-primary tracking-tighter">Rs. 0</span>
              </div>
              <ul className="space-y-4 mb-12 flex-grow">
                <li className="flex items-center text-slate-600 font-medium text-sm">
                  <span aria-hidden="true" className="material-symbols-outlined text-tertiary mr-3" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  Unlimited practice questions
                </li>
                <li className="flex items-center text-slate-600 font-medium text-sm">
                  <span aria-hidden="true" className="material-symbols-outlined text-tertiary mr-3" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  Basic performance tracking
                </li>
                <li className="flex items-center text-slate-400 font-medium text-sm">
                  <span aria-hidden="true" className="material-symbols-outlined text-error mr-3">cancel</span>
                  No adaptive CAT exams
                </li>
                <li className="flex items-center text-slate-400 font-medium text-sm">
                  <span aria-hidden="true" className="material-symbols-outlined text-error mr-3">cancel</span>
                  No detailed analytics
                </li>
              </ul>
              <Link to="/checkout" className="block text-center w-full py-4 rounded-full font-bold text-primary bg-surface-container-high hover:bg-surface-container-highest transition-colors">Start Free</Link>
            </div>

            {/* Monthly Tier (Popular) */}
            <div className="relative bg-surface-container-lowest p-10 rounded-lg shadow-2xl shadow-primary/10 flex flex-col h-full scale-105 z-10 border-2 border-primary/10">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-primary text-on-primary px-6 py-1.5 rounded-full text-xs font-black tracking-widest uppercase">Popular</div>
              <div className="flex items-center justify-between mb-8">
                <span className="text-4xl">🚀</span>
                <span className="font-bold text-primary tracking-tighter uppercase text-xs">Tier 2</span>
              </div>
              <h3 className="text-3xl font-black text-primary mb-2 tracking-tight">आगमन (Aagaman)</h3>
              <div className="flex items-baseline mb-8">
                <span className="text-4xl font-black text-primary tracking-tighter">Rs. 999</span>
                <span className="text-slate-500 font-bold text-sm ml-2">/month</span>
              </div>
              <ul className="space-y-4 mb-12 flex-grow">
                <li className="flex items-center text-slate-600 font-medium text-sm">
                  <span aria-hidden="true" className="material-symbols-outlined text-tertiary mr-3" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                  Everything in Free
                </li>
                <li className="flex items-center text-slate-600 font-medium text-sm">
                  <span aria-hidden="true" className="material-symbols-outlined text-tertiary mr-3" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  Full adaptive CAT exams
                </li>
                <li className="flex items-center text-slate-600 font-medium text-sm">
                  <span aria-hidden="true" className="material-symbols-outlined text-tertiary mr-3" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  Detailed analytics & charts
                </li>
                <li className="flex items-center text-slate-600 font-medium text-sm">
                  <span aria-hidden="true" className="material-symbols-outlined text-tertiary mr-3" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  PDF reports & Scenarios
                </li>
                <li className="flex items-center text-slate-600 font-medium text-sm">
                  <span aria-hidden="true" className="material-symbols-outlined text-tertiary mr-3" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  Priority support
                </li>
              </ul>
              <Link to="/checkout" className="block text-center w-full py-4 rounded-full font-bold text-on-primary bg-gradient-to-br from-primary to-primary-container shadow-xl shadow-primary/30 hover:scale-[1.02] transition-transform">Get Started</Link>
            </div>

            {/* Lifetime Tier */}
            <div className="bg-surface-container-lowest p-10 rounded-lg shadow-sm hover:shadow-xl transition-shadow duration-500 flex flex-col h-full border border-white/50">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-tertiary text-white px-6 py-1.5 rounded-full text-xs font-black tracking-widest uppercase md:hidden">Best Value</div>
              <div className="flex items-center justify-between mb-8">
                <div className="flex flex-col">
                  <span className="text-4xl mb-2">👑</span>
                  <span className="bg-tertiary/10 text-tertiary px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase self-start">Best Value</span>
                </div>
                <span className="font-bold text-slate-400 tracking-tighter uppercase text-xs">Tier 3</span>
              </div>
              <h3 className="text-3xl font-black text-primary mb-2 tracking-tight">सिद्धि (Siddhi)</h3>
              <div className="flex items-baseline mb-8">
                <span className="text-4xl font-black text-primary tracking-tighter">Rs. 4,999</span>
              </div>
              <ul className="space-y-4 mb-12 flex-grow">
                <li className="flex items-center text-slate-600 font-medium text-sm">
                  <span aria-hidden="true" className="material-symbols-outlined text-tertiary mr-3" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                  Everything in Monthly
                </li>
                <li className="flex items-center text-slate-600 font-medium text-sm">
                  <span aria-hidden="true" className="material-symbols-outlined text-tertiary mr-3" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  Lifetime access
                </li>
                <li className="flex items-center text-slate-600 font-medium text-sm">
                  <span aria-hidden="true" className="material-symbols-outlined text-tertiary mr-3" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  All future updates
                </li>
                <li className="flex items-center text-slate-600 font-medium text-sm">
                  <span aria-hidden="true" className="material-symbols-outlined text-tertiary mr-3" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  VIP support
                </li>
              </ul>
              <Link to="/checkout" className="block text-center w-full py-4 rounded-full font-bold text-primary bg-surface-container-high hover:bg-surface-container-highest transition-colors">Get Lifetime Access</Link>
            </div>
          </div>
        </section>

        {/* Comparison Table Section */}
        <section className="bg-surface-container py-32 px-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-16">
              <h2 className="text-4xl font-black text-primary tracking-tighter mb-4">Compare Features</h2>
              <p className="text-secondary font-medium opacity-70">Deep dive into what makes our plans the industry standard.</p>
            </div>

            <div className="overflow-hidden rounded-lg bg-surface-container-lowest shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-high">
                    <th className="p-8 text-primary font-black uppercase tracking-widest text-xs">Core Feature</th>
                    <th className="p-8 text-center text-primary font-black uppercase tracking-widest text-xs">Parichaya</th>
                    <th className="p-8 text-center text-primary font-black uppercase tracking-widest text-xs">Aagaman</th>
                    <th className="p-8 text-center text-primary font-black uppercase tracking-widest text-xs">Siddhi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container">
                  <tr className="hover:bg-blue-50/30 transition-colors">
                    <td className="p-8 text-sm font-semibold text-slate-700">Adaptive CAT Exams</td>
                    <td className="p-8 text-center text-slate-400">—</td>
                    <td className="p-8 text-center text-tertiary"><span aria-hidden="true" className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>check</span></td>
                    <td className="p-8 text-center text-tertiary"><span aria-hidden="true" className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>check</span></td>
                  </tr>
                  <tr className="hover:bg-blue-50/30 transition-colors">
                    <td className="p-8 text-sm font-semibold text-slate-700">AI Performance Insights</td>
                    <td className="p-8 text-center text-slate-400">Basic</td>
                    <td className="p-8 text-center text-tertiary"><span aria-hidden="true" className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>check</span></td>
                    <td className="p-8 text-center text-tertiary"><span aria-hidden="true" className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>check</span></td>
                  </tr>
                  <tr className="hover:bg-blue-50/30 transition-colors">
                    <td className="p-8 text-sm font-semibold text-slate-700">Case Study Scenarios</td>
                    <td className="p-8 text-center text-slate-400">—</td>
                    <td className="p-8 text-center text-tertiary"><span aria-hidden="true" className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>check</span></td>
                    <td className="p-8 text-center text-tertiary"><span aria-hidden="true" className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>check</span></td>
                  </tr>
                  <tr className="hover:bg-blue-50/30 transition-colors">
                    <td className="p-8 text-sm font-semibold text-slate-700">PDF Score Reports</td>
                    <td className="p-8 text-center text-slate-400">—</td>
                    <td className="p-8 text-center text-tertiary"><span aria-hidden="true" className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>check</span></td>
                    <td className="p-8 text-center text-tertiary"><span aria-hidden="true" className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>check</span></td>
                  </tr>
                  <tr className="hover:bg-blue-50/30 transition-colors">
                    <td className="p-8 text-sm font-semibold text-slate-700">Support Level</td>
                    <td className="p-8 text-center text-slate-500 text-xs font-bold">COMMUNITY</td>
                    <td className="p-8 text-center text-primary text-xs font-bold">PRIORITY</td>
                    <td className="p-8 text-center text-tertiary text-xs font-bold">VIP 24/7</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-32 px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black text-primary tracking-tighter mb-4">Frequently Asked Questions</h2>
              <p className="text-secondary font-medium opacity-70">Everything you need to know about our plans and services.</p>
            </div>

            <div className="space-y-4">
              {/* Question 1 */}
              <details className="group bg-surface-container-lowest rounded-lg overflow-hidden border border-transparent open:border-primary/10 transition-all">
                <summary className="flex justify-between items-center p-6 cursor-pointer list-none focus:outline-none">
                  <span className="font-bold text-primary">Can I cancel my subscription anytime?</span>
                  <span aria-hidden="true" className="material-symbols-outlined text-primary group-open:rotate-180 transition-transform">expand_more</span>
                </summary>
                <div className="px-6 pb-6 text-slate-600 text-sm leading-relaxed">
                  Yes, absolutely. You can cancel your monthly subscription at any time from your account settings. You will continue to have access to premium features until the end of your current billing cycle.
                </div>
              </details>

              {/* Question 2 */}
              <details className="group bg-surface-container-lowest rounded-lg overflow-hidden border border-transparent open:border-primary/10 transition-all">
                <summary className="flex justify-between items-center p-6 cursor-pointer list-none focus:outline-none">
                  <span className="font-bold text-primary">What payment methods do you accept?</span>
                  <span aria-hidden="true" className="material-symbols-outlined text-primary group-open:rotate-180 transition-transform">expand_more</span>
                </summary>
                <div className="px-6 pb-6 text-slate-600 text-sm leading-relaxed">
                  We accept all major credit cards, debit cards, UPI, and net banking options. All transactions are processed through a secure clinical-grade encrypted payment gateway.
                </div>
              </details>

              {/* Question 3 */}
              <details className="group bg-surface-container-lowest rounded-lg overflow-hidden border border-transparent open:border-primary/10 transition-all">
                <summary className="flex justify-between items-center p-6 cursor-pointer list-none focus:outline-none">
                  <span className="font-bold text-primary">Is the NCLEX simulation updated for the latest exam format?</span>
                  <span aria-hidden="true" className="material-symbols-outlined text-primary group-open:rotate-180 transition-transform">expand_more</span>
                </summary>
                <div className="px-6 pb-6 text-slate-600 text-sm leading-relaxed">
                  Our questions and CAT (Computerized Adaptive Testing) simulation are updated bi-weekly to reflect the latest NGN (Next Generation NCLEX) format, including case studies and new item types.
                </div>
              </details>

              {/* Question 4 */}
              <details className="group bg-surface-container-lowest rounded-lg overflow-hidden border border-transparent open:border-primary/10 transition-all">
                <summary className="flex justify-between items-center p-6 cursor-pointer list-none focus:outline-none">
                  <span className="font-bold text-primary">How does the money-back guarantee work?</span>
                  <span aria-hidden="true" className="material-symbols-outlined text-primary group-open:rotate-180 transition-transform">expand_more</span>
                </summary>
                <div className="px-6 pb-6 text-slate-600 text-sm leading-relaxed">
                  We offer a "Pass Guarantee." If you complete 100% of our course and fail the NCLEX within 30 days, we will provide a full refund or extend your access for free until you pass.
                </div>
              </details>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Shell */}
      <footer className="w-full py-12 px-8 bg-slate-100 dark:bg-slate-950 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 w-full">
          <div className="text-lg font-bold text-blue-900 dark:text-blue-200">NCLEX XAV</div>
          <div className="flex flex-wrap justify-center gap-6 font-sans text-xs uppercase tracking-widest font-semibold">
            <a href="#" className="text-slate-500 hover:text-blue-800 transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-500 hover:text-blue-800 transition-colors">Terms of Service</a>
            <a href="#" className="text-slate-500 hover:text-blue-800 transition-colors">Support Center</a>
            <a href="#" className="text-slate-500 hover:text-blue-800 transition-colors">Clinical Methodology</a>
            <a href="#" className="text-slate-500 hover:text-blue-800 transition-colors">Institutional Licensing</a>
          </div>
          <div className="text-[10px] text-slate-500 font-medium text-center md:text-right">
            © 2024 NCLEX XAV Technology. All rights reserved. Precision in Medical Licensure Prep.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Pricing;

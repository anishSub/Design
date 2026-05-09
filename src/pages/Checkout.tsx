import React from 'react';
import { Link } from 'react-router-dom';

const Checkout: React.FC = () => {
  return (
    <div className="text-on-surface antialiased bg-[#f7f9ff] min-h-screen">
      {/* Top Navigation Bar */}
      <header className="fixed top-0 w-full z-50 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl shadow-sm">
        <nav className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
          <div className="text-xl font-bold tracking-tight text-blue-900 dark:text-blue-50">
            NCLEX XAV Technology
          </div>
          <div className="hidden md:flex items-center space-gap-8 gap-6 text-sm font-medium">
            <span className="text-slate-500">Subscription Step 2 of 3</span>
            <div className="flex items-center gap-2 text-blue-900 dark:text-blue-300">
              <span aria-hidden="true" className="material-symbols-outlined text-sm">lock</span>
              <span>Secure Checkout</span>
            </div>
          </div>
        </nav>
      </header>

      <main className="pt-28 pb-20 px-4 md:px-8 max-w-7xl mx-auto min-h-screen">
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-12 items-start">
          {/* Left Column: Order Summary (60%) */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-2">
              <h1 className="text-3xl font-extrabold tracking-tight text-primary">Review your order</h1>
              <p className="text-secondary font-medium">Join thousands of nurses mastering the NCLEX.</p>
            </div>

            {/* Plan Card */}
            <div className="bg-surface-container-lowest rounded-lg p-8 shadow-[0_32px_64px_-15px_rgba(10,29,43,0.06)] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16"></div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center shrink-0">
                    <span className="text-2xl">🚀</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-on-surface">Aagaman (Monthly)</h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed">Full access to clinical question banks, simulated CAT exams, and performance analytics.</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary">Rs. 999</div>
                  <div className="text-sm font-medium text-on-surface-variant">per month</div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-surface-container">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input type="text" placeholder="Discount code" className="flex-grow bg-surface-container-low border-none rounded-full px-6 py-3 text-sm focus:ring-2 focus:ring-primary transition-all" />
                  <button className="bg-surface-container-high text-primary font-bold px-8 py-3 rounded-full hover:bg-surface-container-highest transition-colors text-sm">Apply</button>
                </div>
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="bg-surface-container rounded-lg p-8 space-y-4">
              <div className="flex justify-between text-sm font-medium text-on-surface-variant">
                <span>Subtotal</span>
                <span>Rs. 999.00</span>
              </div>
              <div className="flex justify-between text-sm font-medium text-on-surface-variant">
                <span>Tax (GST 18%)</span>
                <span>Rs. 179.82</span>
              </div>
              <div className="pt-4 border-t border-outline-variant/20 flex justify-between items-end">
                <div>
                  <span className="block text-sm font-bold text-primary uppercase tracking-wider">Total amount</span>
                  <span className="text-4xl font-extrabold text-primary tracking-tighter">Rs. 1,178.82</span>
                </div>
                <div className="text-right pb-1">
                  <span className="text-xs font-semibold text-tertiary bg-tertiary-fixed/30 px-3 py-1 rounded-full">Renews monthly</span>
                </div>
              </div>
            </div>

            {/* Testimonial/Trust snippet */}
            <div className="flex items-center gap-4 p-4 bg-white/50 rounded-lg">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsxSy4Q_jwBGWvaUEAcR5mA79GS0HnLc_JgxVkhNXMFMfhC4tVcNH3IpXIVFCb4_JNpy7kA1Fn4expTUz3zYE0lVLO8hbtlRAgqFZ5DH8JNSdD6uCPx1Z_4BUVfdNXCWjPPg5u7QrLc7k7dSMvtxjPHcmsBRxBZpRUIWUFzX4_PTrA3Vd83wVNJQEcGl0FVcdLQQLlHzErKa22cZgE27_lcoccht21d0hyWqTVtKk47sCaZ0NEO9BYj58RDc5CjWtciEFl6nYzIPxb" alt="Close-up portrait of a smiling young female nurse in light blue scrubs against a soft blurred hospital hallway background" className="w-12 h-12 rounded-full object-cover" />
              <p className="text-xs italic text-secondary leading-snug">"The Aagaman plan gave me exactly the focus I needed for the last 30 days of my prep. Highly recommended for busy students!" — Sarah K., RN</p>
            </div>
          </div>

          {/* Right Column: Payment Form (40%) */}
          <aside className="lg:col-span-4 bg-surface-container-lowest rounded-lg shadow-[0_32px_64px_-15px_rgba(10,29,43,0.06)] overflow-hidden">
            {/* Tabs */}
            <div className="flex border-b border-surface-container">
              <button className="flex-1 py-4 text-sm font-bold text-primary border-b-2 border-primary bg-surface-container-low">Card</button>
              <button className="flex-1 py-4 text-sm font-bold text-slate-400 hover:text-primary transition-colors">UPI</button>
              <button className="flex-1 py-4 text-sm font-bold text-slate-400 hover:text-primary transition-colors">Net Banking</button>
            </div>

            <div className="p-8 space-y-6">
              {/* Secure Badge */}
              <div className="flex items-center justify-center gap-2 bg-surface-container-low py-2 rounded-full">
                <span aria-hidden="true" className="material-symbols-outlined text-sm text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-secondary">Secure Encrypted Payment</span>
              </div>

              {/* Card Fields */}
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-on-surface-variant uppercase ml-1">Card Number</label>
                  <div className="relative">
                    <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-white border border-outline-variant/30 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-primary focus:border-transparent transition-all" />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-1">
                      <span aria-hidden="true" className="material-symbols-outlined text-slate-400 text-lg">credit_card</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-on-surface-variant uppercase ml-1">Expiry Date</label>
                    <input type="text" placeholder="MM / YY" className="w-full bg-white border border-outline-variant/30 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-primary transition-all" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-on-surface-variant uppercase ml-1">CVV</label>
                    <input type="password" placeholder="•••" className="w-full bg-white border border-outline-variant/30 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-primary transition-all" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-on-surface-variant uppercase ml-1">Cardholder Name</label>
                  <input type="text" placeholder="Full Name as on Card" className="w-full bg-white border border-outline-variant/30 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-primary transition-all" />
                </div>
              </div>

              {/* Billing Address */}
              <div className="pt-4 space-y-4">
                <h4 className="text-xs font-bold text-primary uppercase tracking-wider">Billing Address</h4>
                <div className="space-y-1.5">
                  <input type="text" placeholder="Street Address" className="w-full bg-white border border-outline-variant/30 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-primary transition-all" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="City" className="w-full bg-white border border-outline-variant/30 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-primary transition-all" />
                  <input type="text" placeholder="ZIP Code" className="w-full bg-white border border-outline-variant/30 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-primary transition-all" />
                </div>
              </div>

              {/* CTA */}
              <Link to="/dashboard" className="w-full bg-gradient-to-br from-primary to-primary-container text-on-primary font-bold py-4 rounded-full shadow-lg hover:shadow-xl hover:scale-[1.01] transition-all flex items-center justify-center gap-3 mt-4">
                <span>Complete Purchase</span>
                <span aria-hidden="true" className="material-symbols-outlined">arrow_forward</span>
              </Link>

              {/* Trust Indicators */}
              <div className="space-y-6 pt-6 border-t border-surface-container">
                <div className="flex justify-between items-center px-2">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMeyMsbHX1wMfd5yAShYqh4DF3awF8xZHGL-OGdsvtKHPjzJm7KR6YnTqKiScz2Bhi0J2EcgWhKgnqA7Fczifr8H7stSdJo-0xDNMjmcHY8biKkSZo7XNuO2WqsoBL1eGipgTWFc4nGjNafaXkzwKJ41ouTRHvx-pSVk8hvX_g5GLJCrx1vaHyTDLv8hKhwLVMAwJgAaA0-We1jckY4Zq5f2dWOiLR1sj6pD4EDrMdLI7zHrMTxK_lDr7D2oouRkjeqQD29fPfZwa9" alt="Stripe" className="h-5 opacity-60 grayscale hover:grayscale-0 transition-all cursor-default" />
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNmZtU6i_p5vper4f-kpvFSsN6VoFp28Yvbw6Ok-yL6kBH5eNsRWsnOyqNhTTqYW_GsRTvd-1mCo16OzeXal7YQSMB7loQf9KbWEXbta1nBH03nIR2YQYeu5zEmwHX6UgGpnJIG2eDgRAeJK9ZqZXrDQJbhID7d0AZzYKm3a7OuqsIMPX4GrWL4Td6yhuYUbUTdGbmyr2yl2yR9b9KX4bk1S2cmqMib30ognBxCv1UEEMgwd7kPDgR4XotNFJPx0IoQmcYGidXDgtD" alt="Razorpay" className="h-4 opacity-60 grayscale hover:grayscale-0 transition-all cursor-default" />
                </div>

                <div className="flex items-start gap-3 bg-surface-container-low p-4 rounded-lg">
                  <span aria-hidden="true" className="material-symbols-outlined text-tertiary">verified_user</span>
                  <div className="text-[10px] leading-relaxed text-secondary font-medium">
                    <strong>100% Money-Back Guarantee.</strong> If you don't find value within 7 days of purchase, we will refund your entire amount—no questions asked.
                  </div>
                </div>

                <div className="flex justify-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <div className="flex items-center gap-1">
                    <span aria-hidden="true" className="material-symbols-outlined text-sm">security</span>
                    SSL SECURE
                  </div>
                  <div className="flex items-center gap-1">
                    <span aria-hidden="true" className="material-symbols-outlined text-sm">gpp_good</span>
                    PCI COMPLIANT
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <div className="flex flex-col md:flex-row justify-between items-center px-8 py-12 w-full max-w-7xl mx-auto">
          <div className="mb-6 md:mb-0">
            <div className="text-lg font-semibold text-slate-800 dark:text-slate-200">NCLEX XAV Technology</div>
            <p className="text-xs font-normal leading-loose text-slate-600 dark:text-slate-400">© 2024 NCLEX XAV Technology. All rights reserved. Your privacy and security are our priority.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#" className="text-xs font-normal text-slate-500 hover:text-blue-900 transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs font-normal text-slate-500 hover:text-blue-900 transition-colors">Terms of Service</a>
            <a href="#" className="text-xs font-normal text-slate-500 hover:text-blue-900 transition-colors">Trust Center</a>
            <a href="#" className="text-xs font-normal text-slate-500 hover:text-blue-900 transition-colors">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Checkout;

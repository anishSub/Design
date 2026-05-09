import React from 'react';
import { Link } from 'react-router-dom';

const HomeAlt: React.FC = () => {
  return (
    <div className="bg-white font-body text-on-surface antialiased overflow-x-hidden">
      {/* TopNavBar */}
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 transition-all">
        <nav className="flex justify-between items-center h-20 px-8 max-w-7xl mx-auto">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span aria-hidden="true" className="material-symbols-outlined text-white text-xl">medical_services</span>
            </div>
            <div className="text-xl font-bold tracking-tight text-primary">NCLEX XAV</div>
          </div>
          <div className="hidden md:flex items-center space-x-10 text-sm font-semibold tracking-wide uppercase text-slate-500">
            <Link to="/dashboard" className="text-primary border-b-2 border-primary pb-1">Dashboard</Link>
            <Link to="/exam" className="hover:text-primary transition-colors">Exam</Link>
            <Link to="/practice" className="hover:text-primary transition-colors">Practice</Link>
            <Link to="/planner" className="hover:text-primary transition-colors">Study Planner</Link>
            <Link to="/leaderboard" className="hover:text-primary transition-colors">Leaderboard</Link>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2.5 hover:bg-slate-100 rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-primary outline-none" aria-label="Notifications" title="Notifications">
              <span aria-hidden="true" className="material-symbols-outlined text-slate-600">notifications</span>
            </button>
            <Link to="/login" className="px-6 py-2.5 bg-primary text-white text-sm font-bold rounded-full hover:bg-primary/90 transition-all">
              Login
            </Link>
          </div>
        </nav>
      </header>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[800px] flex items-center bg-white overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-surface-container-low -skew-x-6 origin-top-right transform translate-x-20 hidden lg:block"></div>

          <div className="max-w-7xl mx-auto px-8 w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="text-left py-12 lg:py-24">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 text-primary font-bold text-xs tracking-widest uppercase mb-8 border border-primary/10">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                NCLEX Prep Reimagined
              </div>

              <h1 className="text-6xl lg:text-7xl font-extrabold text-primary leading-[1.05] mb-8 tracking-tight">
                Pass Your NCLEX-RN <br /><span className="text-secondary">with Confidence</span>
              </h1>

              <p className="text-xl text-slate-500 max-w-xl mb-12 leading-relaxed">
                Experience Computerized Adaptive Testing (CAT) with Rasch Model. Our proprietary engine mirrors the actual NCLEX environment for unparalleled preparation.
              </p>

              <div className="flex flex-col sm:flex-row gap-5">
                <button className="px-10 py-5 bg-primary text-white font-bold rounded-full shadow-2xl shadow-primary/30 hover:scale-105 transition-all">
                  Get Started Free
                </button>
                <button className="px-10 py-5 border-2 border-slate-200 text-slate-700 font-bold rounded-full hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                  <span aria-hidden="true" className="material-symbols-outlined text-xl">play_circle</span>
                  How it works
                </button>
              </div>

              <div className="mt-16 flex items-center gap-6">
                <div className="flex -space-x-4">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAToICXC87LAaFYcgChNzzv03RkubZzy4aSVKMVC61i3rVGAA2SbO6s7JB46GCA57Ptxd79UCZGrCbUpM_KqElU1uUTZNO8tY_D7xHRWumKezBx1rSGgbl7eT8ydcQfiA6wy2dBuLS8ESpNP7AK9z53yfViIT8wB0x8C1i9sb2w8dOXwq3WjxqGZC-_NsBOkwp5oh07Rba1tRaCrYajgl6QxoTFoKLFA_E-ZDY7dW931WI1EjLmBTxYxGf_ABnBgCuYoNpNS3rVUpmB" alt="Nurse" className="w-12 h-12 rounded-full border-4 border-white" />
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiaBEORXP9tZwfawhkU_R0MpoYXc36u_x_rIbcUo1vxsiGkpmyRr1eNvJ4tTT23gyJPRl1TP6ZrG3Hs401O4UogFF5uWWbF91urfmx784ze3wt6Ym1RuHFyoqp88mW8Fo2ovzpcd7PByvMzNxKyykvWvDIXYsaevsKrKcIjEvHYI6j8mUf5o1uK4-QGcMIaTZB8Iol3qWw42Nw-zEvUOcSmxOtM-MTrV4XxOWHVRYNOtkTmKG6vn01NKYK0foD2BriONboi8L47Vvb" alt="Nurse" className="w-12 h-12 rounded-full border-4 border-white" />
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuATzeIrP41EN9dpDcQZ5HV6vb2yCPzpDz9sbZKBwP2Oh7JrJ-pM5E6NQ187eQiiLxGggQaFdElyVlDtDGEBQrVV1P_MCec_md8At9vmkPzHJ9wXdvcAtGieOvmJazF795RkOG_60nk8YNT5diUlxPV84-DpCLUbV2a1EFY5_HrkIiGusMQOktr1pzQU6dWpP-utTP9aenKzlOqZnUQ6598ojup_0aTHvpEfVPAbzY2ynmtYcJT3TzAvzKRMmPVdr6-amezg6dRH0WU5" alt="Doctor" className="w-12 h-12 rounded-full border-4 border-white" />
                </div>
                <div>
                  <p className="text-sm font-bold text-primary">Trusted by 10,000+ Students</p>
                  <p className="text-xs text-slate-400">99.2% Success Rate in 2023</p>
                </div>
              </div>
            </div>

            <div className="relative hidden lg:flex justify-end items-center h-[700px]">
              <div className="relative w-[500px] h-[650px] rounded-3xl overflow-hidden shadow-2xl">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAz5TmfVw0JHeHZauHeHfCmpC6uOWZ2HzIn07Z51MYWvjbvKuGNM58KGwk4KiABu1IMJP4Gakofg_rvAPB_VUljkemjvcLktWmLuKprSCTXGAtgrGToTPY2eYVgMlIcmMfJGqyShSogllaBsyMPxBbvbsxNZ-ppFmo7rpWmhh_qNhRJnCBGPhrlIINAmcDJR0ka69GrZj1LFKgvXAuCI_l1HA41kCAokCeuqa62MBHwMULZh8wO0WTtZP_-9ejbOSzjlHTXvqWs3VQq" alt="Professional Nurse" className="w-full h-full object-cover object-center" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>

                {/* Floating Data Points */}
                <div className="absolute top-12 -left-12 glass-card p-5 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce">
                  <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center">
                    <span aria-hidden="true" className="material-symbols-outlined text-green-600" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Confidence Score</p>
                    <p className="text-lg font-black text-primary">98% Match</p>
                  </div>
                </div>

                <div className="absolute bottom-12 -right-6 glass-card p-5 rounded-2xl shadow-xl flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
                    <span aria-hidden="true" className="material-symbols-outlined text-blue-600" style={{ fontVariationSettings: "'FILL' 1" }}>clinical_notes</span>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Database Size</p>
                    <p className="text-lg font-black text-primary">5,000+ Items</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-32 px-8 bg-surface-container-low">
          <div className="max-w-7xl mx-auto">
            <div className="mb-20 text-center">
              <span className="text-primary font-bold text-xs tracking-widest uppercase mb-4 block">Our Excellence</span>
              <h2 className="text-4xl md:text-5xl font-black text-primary mb-6 tracking-tight">Precision Training Features</h2>
              <p className="text-slate-500 max-w-2xl mx-auto text-lg">Advanced tools designed to bridge the gap between academic knowledge and clinical application.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {/* Feature 1 */}
              <div className="feature-card bg-white p-10 rounded-2xl border border-slate-100 transition-all duration-300 group">
                <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center mb-8 group-hover:bg-primary transition-colors">
                  <span aria-hidden="true" className="material-symbols-outlined text-primary group-hover:text-white text-3xl">bar_chart</span>
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">Adaptive Testing</h3>
                <p className="text-slate-500 leading-relaxed">Our AI-driven CAT engine adjusts difficulty in real-time based on your performance, mimicking the actual NCLEX exam logic.</p>
              </div>

              {/* Feature 2 */}
              <div className="feature-card bg-white p-10 rounded-2xl border border-slate-100 transition-all duration-300 group">
                <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center mb-8 group-hover:bg-primary transition-colors">
                  <span aria-hidden="true" className="material-symbols-outlined text-primary group-hover:text-white text-3xl">assignment</span>
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">Next-Gen Questions</h3>
                <p className="text-slate-500 leading-relaxed">Master the new NGN item types: case studies, drag-and-drop, and trend questions with expert rationales for every answer.</p>
              </div>

              {/* Feature 3 */}
              <div className="feature-card bg-white p-10 rounded-2xl border border-slate-100 transition-all duration-300 group">
                <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center mb-8 group-hover:bg-primary transition-colors">
                  <span aria-hidden="true" className="material-symbols-outlined text-primary group-hover:text-white text-3xl">trophy</span>
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">Performance Tracking</h3>
                <p className="text-slate-500 leading-relaxed">Visualize your progress across all clinical areas. Identify weak points with granular data analysis and percentile rankings.</p>
              </div>

              {/* Feature 4 */}
              <div className="feature-card bg-white p-10 rounded-2xl border border-slate-100 transition-all duration-300 group">
                <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center mb-8 group-hover:bg-primary transition-colors">
                  <span aria-hidden="true" className="material-symbols-outlined text-primary group-hover:text-white text-3xl">menu_book</span>
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">Clinical Scenarios</h3>
                <p className="text-slate-500 leading-relaxed">Immerse yourself in high-fidelity clinical scenarios that require critical thinking and prioritization skills needed for nursing.</p>
              </div>

              {/* Feature 5 */}
              <div className="feature-card bg-white p-10 rounded-2xl border border-slate-100 transition-all duration-300 group">
                <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center mb-8 group-hover:bg-primary transition-colors">
                  <span aria-hidden="true" className="material-symbols-outlined text-primary group-hover:text-white text-3xl">schedule</span>
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">Timed Practice</h3>
                <p className="text-slate-500 leading-relaxed">Build your stamina with full-length timed exams. Learn to manage your pace while maintaining clinical accuracy.</p>
              </div>

              {/* Feature 6 */}
              <div className="feature-card bg-white p-10 rounded-2xl border border-slate-100 transition-all duration-300 group">
                <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center mb-8 group-hover:bg-primary transition-colors">
                  <span aria-hidden="true" className="material-symbols-outlined text-primary group-hover:text-white text-3xl">description</span>
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">PDF Reports</h3>
                <p className="text-slate-500 leading-relaxed">Generate comprehensive study reports. Track your historical data and print summaries for institutional review.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonial Section */}
        <section className="py-32 px-8 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-surface-container overflow-hidden">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDp6AAXjPNWJYp1aM_UD3zz34rwGQ6bGsHuXzNc9R8jEtryaStSR_VLfhPRcUSkMRtLoV-POE6PxDHCyMa6RCtZvV-og1SD5hROQ5enH_Gh35pkp4tyixHGwE4hQKzVXkJ6mdJThS9gYYuV5EWdqUIGtDG2zcdXZcyyYFfYzCJPSOG76u7tbITZ7rcBdTD_offzyoUPgDPBS_tEE3Mx7C-GcCwhYf9fizy7liogtknOafZUI6SXYfDqytH9dNP-htiVaen0bDIwY49F" alt="Successful Student" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-8 -right-8 glass-card p-8 rounded-2xl shadow-2xl max-w-xs">
                <div className="flex items-center gap-1 mb-2">
                  <span aria-hidden="true" className="material-symbols-outlined text-yellow-400 fill-1">star</span>
                  <span aria-hidden="true" className="material-symbols-outlined text-yellow-400 fill-1">star</span>
                  <span aria-hidden="true" className="material-symbols-outlined text-yellow-400 fill-1">star</span>
                  <span aria-hidden="true" className="material-symbols-outlined text-yellow-400 fill-1">star</span>
                  <span aria-hidden="true" className="material-symbols-outlined text-yellow-400 fill-1">star</span>
                </div>
                <p className="text-sm font-bold text-primary">"The best investment for my nursing career. Passed on the first try!"</p>
              </div>
            </div>

            <div>
              <span className="text-primary font-bold text-xs tracking-widest uppercase mb-4 block">Testimonial</span>
              <h2 className="text-4xl font-black text-primary mb-8 tracking-tight">Chosen by Students, Proven by Results</h2>
              <div className="space-y-8">
                <div className="relative pl-12">
                  <span aria-hidden="true" className="material-symbols-outlined absolute left-0 top-0 text-5xl text-primary/20">format_quote</span>
                  <p className="text-xl text-slate-600 leading-relaxed italic mb-6">
                    "I was struggling with the new NGN item types until I started using NCLEX XAV. The adaptive testing engine was exactly like the real exam. It pinpointed my weaknesses and helped me focus my study time efficiently."
                  </p>
                  <div>
                    <p className="text-lg font-bold text-primary">Sarah Jenkins, RN</p>
                    <p className="text-sm text-slate-400 font-medium">St. Mary's Hospital Graduate</p>
                  </div>
                </div>
                <div className="flex gap-4 items-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span aria-hidden="true" className="material-symbols-outlined text-primary">verified</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-600">Verified NCLEX Taker</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Preview */}
        <section className="py-32 px-8 bg-surface-container-high relative overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-24">
              <h2 className="text-4xl md:text-5xl font-black text-primary mb-6 tracking-tight">Simple Pricing</h2>
              <p className="text-slate-500 max-w-xl mx-auto text-lg">Choose the path that fits your clinical journey. No hidden fees, just excellence.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
              {/* Free Tier */}
              <div className="bg-white p-12 rounded-3xl border border-slate-100 relative group overflow-hidden shadow-xl">
                <div className="absolute top-6 right-6 bg-slate-100 text-slate-500 text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest">Basic</div>
                <div className="text-5xl mb-8">🌱</div>
                <h3 className="text-3xl font-black text-primary mb-4">परिचय (Parichaya)</h3>
                <p className="text-slate-500 text-sm mb-10 leading-relaxed">Begin your journey with essential clinical assessments and basic tracking.</p>
                <div className="mb-12">
                  <span className="text-6xl font-black text-primary">Rs. 0</span>
                  <span className="text-slate-400 font-medium ml-2">/forever</span>
                </div>
                <ul className="space-y-5 mb-12 text-on-surface-variant">
                  <li className="flex items-center gap-4 text-sm font-semibold"><span aria-hidden="true" className="material-symbols-outlined text-green-500">check_circle</span> 50 CAT Simulation Items</li>
                  <li className="flex items-center gap-4 text-sm font-semibold"><span aria-hidden="true" className="material-symbols-outlined text-green-500">check_circle</span> Basic Performance Analytics</li>
                  <li className="flex items-center gap-4 text-sm font-semibold"><span aria-hidden="true" className="material-symbols-outlined text-green-500">check_circle</span> Community Support Access</li>
                </ul>
                <button className="w-full py-5 rounded-full border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-all">Start Now</button>
              </div>

              {/* Premium Tier */}
              <div className="bg-white p-12 rounded-3xl border-2 border-primary relative group overflow-hidden shadow-2xl">
                <div className="absolute top-6 right-6 bg-primary text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest">Most Popular</div>
                <div className="text-5xl mb-8">🚀</div>
                <h3 className="text-3xl font-black text-primary mb-4">आगमन (Aagaman)</h3>
                <p className="text-slate-500 text-sm mb-10 leading-relaxed">The complete suite for students who demand nursing excellence.</p>
                <div className="mb-12">
                  <span className="text-6xl font-black text-primary">Rs. 999+</span>
                  <span className="text-slate-400 font-medium ml-2">/term</span>
                </div>
                <ul className="space-y-5 mb-12 text-on-surface-variant">
                  <li className="flex items-center gap-4 text-sm font-semibold"><span aria-hidden="true" className="material-symbols-outlined text-green-500">check_circle</span> Unlimited CAT Simulations</li>
                  <li className="flex items-center gap-4 text-sm font-semibold"><span aria-hidden="true" className="material-symbols-outlined text-green-500">check_circle</span> Full NGN Case Study Library</li>
                  <li className="flex items-center gap-4 text-sm font-semibold"><span aria-hidden="true" className="material-symbols-outlined text-green-500">check_circle</span> Advanced Predictive Reporting</li>
                  <li className="flex items-center gap-4 text-sm font-semibold"><span aria-hidden="true" className="material-symbols-outlined text-green-500">check_circle</span> 24/7 Clinical Expert Mentoring</li>
                </ul>
                <Link to="/pricing" className="block text-center w-full py-5 rounded-full bg-primary text-white font-bold hover:bg-primary-container transition-all shadow-xl shadow-primary/30">Get Started Pro</Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full pt-20 pb-10 px-8 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                  <span aria-hidden="true" className="material-symbols-outlined text-white">medical_services</span>
                </div>
                <div className="text-2xl font-bold">NCLEX XAV</div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                Empowering the next generation of nursing professionals through advanced simulation and clinical data science.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors"><span aria-hidden="true" className="material-symbols-outlined !text-xl">share</span></a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors"><span aria-hidden="true" className="material-symbols-outlined !text-xl">forum</span></a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-8">Resources</h4>
              <ul className="space-y-4 text-slate-400 text-sm font-medium">
                <li><a href="#" className="hover:text-primary transition-colors">Study Guide 2024</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">NGN Question Bank</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Clinical Case Studies</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Predictive Score Tool</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-8">Company</h4>
              <ul className="space-y-4 text-slate-400 text-sm font-medium">
                <li><a href="#" className="hover:text-primary transition-colors">About Our Tech</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Institutional Access</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Research & Data</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-8">Support</h4>
              <ul className="space-y-4 text-slate-400 text-sm font-medium">
                <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact Experts</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Use</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[11px] text-slate-500 uppercase tracking-widest font-bold">
            <p>© 2024 NCLEX XAV Technology. Registered Medical Education Digital Standards.</p>
            <div className="flex gap-8">
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="#">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomeAlt;

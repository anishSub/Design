import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
  return (
    <div className="bg-[#D6F3F4] text-on-surface min-h-screen selection:bg-primary-container selection:text-on-primary-container">
      {/* TopNavBar */}
      <header className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-md shadow-sm font-sans antialiased tracking-tight">
        <div className="flex items-center justify-between px-6 h-16 w-full max-w-screen-2xl mx-auto">
          <div className="flex items-center gap-8">
            <span className="text-xl font-bold text-blue-900">NCLEX XAV</span>
            <nav className="hidden md:flex items-center gap-6">
              <Link to="/dashboard" className="text-blue-700 font-semibold border-b-2 border-blue-700 pb-1 transition-all duration-200 ease-in-out active:scale-95">Dashboard</Link>
              <Link to="/exam" className="text-slate-600 hover:text-blue-600 transition-colors transition-all duration-200 ease-in-out active:scale-95">Exam</Link>
              <Link to="/practice" className="text-slate-600 hover:text-blue-600 transition-colors transition-all duration-200 ease-in-out active:scale-95">Practice</Link>
              <Link to="/planner" className="text-slate-600 hover:text-blue-600 transition-colors transition-all duration-200 ease-in-out active:scale-95">Study Planner</Link>
              <Link to="/leaderboard" className="text-slate-600 hover:text-blue-600 transition-colors transition-all duration-200 ease-in-out active:scale-95">Leaderboard</Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <button
              className="p-2 hover:bg-blue-50/50 rounded-lg transition-all focus-visible:ring-2 focus-visible:ring-primary outline-none"
              aria-label="View notifications"
              title="View notifications"
            >
              <span className="material-symbols-outlined text-slate-600" aria-hidden="true">notifications</span>
            </button>
            <Link
              to="/profile"
              className="focus-visible:ring-2 focus-visible:ring-primary outline-none rounded-full"
              aria-label="View profile"
              title="View profile"
            >
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzWk0Mq0CY-FuHO6OZRLw8vAnNkD3drsG_4W3TVNSxmiJszbXUs4qSGqhACRGmjht1OWoO5Cdm-bRCo4j3UKmQxzJjAS1CBK3H1QUJknwVEUoKwctfNhriC6m1FI_mPwBMzu3hKkHKOXW5HYRrVKGxNQGarCZJzzJDeh_DVgHpqtT5XMPo8PpBEK30NXHfF0c4eL3OKfRBqJPSV_qVOFK2u9uTwrqBa6dqJQWq163tYp8_qD2u6WkbT1cI7d-gUiRUzAu1CYvrsLxJ" alt="User Profile Avatar" data-alt="professional portrait of a confident female medical doctor in a clean white coat in a bright clinical setting" className="w-10 h-10 rounded-full object-cover ring-2 ring-primary-container/20" />
            </Link>
          </div>
        </div>
      </header>

      {/* SideNavBar (Desktop Only) */}
      <aside className="hidden md:flex h-screen w-64 fixed left-0 top-0 pt-20 flex-col gap-2 p-4 bg-slate-50 tonal-layering z-40">
        <div className="px-4 py-6 mb-4">
          <h2 className="text-lg font-black text-blue-900">Dr. Prep Profile</h2>
          <p className="text-xs font-medium text-slate-500 uppercase tracking-widest">Clinical Level: Advanced</p>
        </div>
        <nav className="flex flex-col gap-1">
          <Link to="/dashboard" className="flex items-center gap-3 p-3 bg-blue-100 text-blue-800 rounded-xl mx-2 hover:translate-x-1 transition-transform tap-highlight-transparent">
            <span className="material-symbols-outlined">home</span>
            <span className="text-sm font-medium">Home</span>
          </Link>
          <a href="#" className="flex items-center gap-3 p-3 text-slate-500 hover:bg-slate-200/50 mx-2 rounded-xl hover:translate-x-1 transition-transform tap-highlight-transparent">
            <span className="material-symbols-outlined">style</span>
            <span className="text-sm font-medium">Flashcards</span>
          </a>
          <Link to="/profile" className="flex items-center gap-3 p-3 text-slate-500 hover:bg-slate-200/50 mx-2 rounded-xl hover:translate-x-1 transition-transform tap-highlight-transparent">
            <span className="material-symbols-outlined">analytics</span>
            <span className="text-sm font-medium">Performance</span>
          </Link>
          <Link to="/profile" className="flex items-center gap-3 p-3 text-slate-500 hover:bg-slate-200/50 mx-2 rounded-xl hover:translate-x-1 transition-transform tap-highlight-transparent">
            <span className="material-symbols-outlined">settings</span>
            <span className="text-sm font-medium">Settings</span>
          </Link>
          <a href="#" className="flex items-center gap-3 p-3 text-slate-500 hover:bg-slate-200/50 mx-2 rounded-xl hover:translate-x-1 transition-transform tap-highlight-transparent">
            <span className="material-symbols-outlined">help</span>
            <span className="text-sm font-medium">Help</span>
          </a>
        </nav>
        <div className="mt-auto p-4">
          <Link to="/exam" className="block text-center w-full bg-primary-container text-on-primary py-3 rounded-full font-semibold shadow-lg hover:opacity-90 transition-opacity">
            Start Mock Exam
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="pt-24 pb-12 md:pl-72 px-6 max-w-7xl mx-auto space-y-10 relative z-10">
        {/* Welcome Banner */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary to-primary-container rounded-lg p-10 text-on-primary shadow-xl">
          <div className="relative z-10 max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight mb-2">Welcome back, Dr. Alex!</h1>
            <p className="text-lg opacity-90 font-light italic">"The future of nursing is in your hands. Keep pushing!"</p>
          </div>
          {/* Decorative Medical Graphic */}
          <div className="absolute right-0 top-0 h-full w-1/3 opacity-10 pointer-events-none flex items-center justify-center">
            <span className="material-symbols-outlined text-[15rem]">medical_services</span>
          </div>
        </section>

        {/* Quick Stats Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-surface-container-lowest p-6 rounded-full shadow-[0_32px_32px_rgba(10,29,43,0.06)] flex items-center gap-4 transition-transform hover:-translate-y-1">
            <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
              <span className="material-symbols-outlined text-orange-600" style={{ fontVariationSettings: "'FILL' 1" }}>fireplace</span>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Study Streak</p>
              <p className="text-xl font-bold text-on-surface">7 days</p>
            </div>
          </div>
          <div className="bg-surface-container-lowest p-6 rounded-full shadow-[0_32px_32px_rgba(10,29,43,0.06)] flex items-center gap-4 transition-transform hover:-translate-y-1">
            <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
              <span className="material-symbols-outlined text-yellow-600" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Total Points</p>
              <p className="text-xl font-bold text-on-surface">2,450 pts</p>
            </div>
          </div>
          <div className="bg-surface-container-lowest p-6 rounded-full shadow-[0_32px_32px_rgba(10,29,43,0.06)] flex items-center gap-4 transition-transform hover:-translate-y-1">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
              <span className="material-symbols-outlined text-blue-600" style={{ fontVariationSettings: "'FILL' 1" }}>trophy</span>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Level</p>
              <p className="text-xl font-bold text-on-surface">Level 5</p>
            </div>
          </div>
          <div className="bg-surface-container-lowest p-6 rounded-full shadow-[0_32px_32px_rgba(10,29,43,0.06)] flex items-center gap-4 transition-transform hover:-translate-y-1">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
              <span className="material-symbols-outlined text-green-600" style={{ fontVariationSettings: "'FILL' 1" }}>assignment</span>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Exams Taken</p>
              <p className="text-xl font-bold text-on-surface">12 exams</p>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Link to="/exam" className="group bg-gradient-to-r from-primary to-primary-container p-8 rounded-lg text-left text-on-primary shadow-lg transition-all hover:scale-[1.02] block">
            <div className="flex justify-between items-start mb-4">
              <span className="material-symbols-outlined text-4xl">stethoscope</span>
              <span className="material-symbols-outlined opacity-0 group-hover:opacity-100 transition-opacity">arrow_forward</span>
            </div>
            <h3 className="text-2xl font-bold mb-1">Start Adaptive Exam</h3>
            <p className="text-sm opacity-80">Personalized testing based on your current skill level.</p>
          </Link>
          <Link to="/practice" className="group bg-surface-container-lowest p-8 rounded-lg text-left border-2 border-transparent hover:border-primary/20 shadow-sm transition-all hover:scale-[1.02] block">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-full bg-secondary-container/30 flex items-center justify-center">
                <span className="material-symbols-outlined text-secondary">list_alt</span>
              </div>
              <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">arrow_forward</span>
            </div>
            <h3 className="text-2xl font-bold text-on-surface mb-1">Practice by Category</h3>
            <p className="text-sm text-on-surface-variant">Focus on specific clinical areas and nursing concepts.</p>
          </Link>
          <Link to="/planner" className="group bg-surface-container-lowest p-8 rounded-lg text-left border-2 border-transparent hover:border-primary/20 shadow-sm transition-all hover:scale-[1.02] block">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-full bg-secondary-container/30 flex items-center justify-center">
                <span className="material-symbols-outlined text-secondary">calendar_today</span>
              </div>
              <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">arrow_forward</span>
            </div>
            <h3 className="text-2xl font-bold text-on-surface mb-1">Study Planner</h3>
            <p className="text-sm text-on-surface-variant">Manage your roadmap to NCLEX certification success.</p>
          </Link>
        </section>

        {/* Main Dashboard Split Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
          {/* Recent Activity Feed */}
          <section className="xl:col-span-1 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold tracking-tight">Recent Activity</h2>
              <button
                className="text-primary font-semibold text-sm hover:underline focus-visible:ring-2 focus-visible:ring-primary outline-none rounded"
                aria-label="View all recent activity"
              >
                View All
              </button>
            </div>
            <div className="bg-surface-container-lowest rounded-lg p-8 shadow-sm space-y-8">
              <div className="relative pl-8 border-l-2 border-surface-container">
                {/* Item 1 */}
                <div className="mb-8 relative">
                  <span className="absolute -left-[2.15rem] top-0 w-8 h-8 rounded-full bg-tertiary text-on-tertiary flex items-center justify-center ring-4 ring-white">
                    <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'wght' 700" }}>check</span>
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-500 font-medium">Today, 10:45 AM</span>
                    <p className="font-bold text-on-surface">Completed Pharmacology Quiz</p>
                    <p className="text-sm text-tertiary font-semibold">Score: 85% - Excellent Improvement</p>
                  </div>
                </div>
                {/* Item 2 */}
                <div className="mb-8 relative">
                  <span className="absolute -left-[2.15rem] top-0 w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center ring-4 ring-white">
                    <span className="material-symbols-outlined text-sm">menu_book</span>
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-500 font-medium">Yesterday, 4:12 PM</span>
                    <p className="font-bold text-on-surface">Reviewed Flashcards</p>
                    <p className="text-sm text-on-surface-variant">Cardiovascular Nursing (42 cards)</p>
                  </div>
                </div>
                {/* Item 3 */}
                <div className="relative">
                  <span className="absolute -left-[2.15rem] top-0 w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center ring-4 ring-white">
                    <span className="material-symbols-outlined text-sm">military_tech</span>
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-500 font-medium">2 days ago</span>
                    <p className="font-bold text-on-surface">Level Up: Clinical Sage</p>
                    <p className="text-sm text-on-surface-variant">Earned for 7-day study streak!</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Recommended Practice (AI-powered) */}
          <section className="xl:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-bold tracking-tight">AI Insights: Recommended Focus</h2>
                <span className="bg-primary/10 text-primary text-[10px] px-2 py-0.5 rounded-full font-black uppercase tracking-widest">Beta</span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-surface-container-lowest p-8 rounded-lg shadow-sm border-l-8 border-error flex flex-col justify-between transition-all hover:shadow-md">
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 rounded-full bg-error-container/50 flex items-center justify-center">
                      <span className="material-symbols-outlined text-error">medication</span>
                    </div>
                    <span className="text-xs font-bold text-error uppercase tracking-tighter">Priority: High</span>
                  </div>
                  <h4 className="text-xl font-bold mb-2">Pharmacology Review</h4>
                  <p className="text-sm text-on-surface-variant mb-6">Your last session showed a 15% drop in medication dosage calculations. Let's fix that.</p>
                </div>
                <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                  <span className="text-xs font-semibold text-slate-500">20 Questions • 15 Mins</span>
                  <Link to="/practice" className="text-primary font-bold flex items-center gap-1 group">
                    Start Now
                    <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">play_arrow</span>
                  </Link>
                </div>
              </div>

              <div className="bg-surface-container-lowest p-8 rounded-lg shadow-sm border-l-8 border-secondary flex flex-col justify-between transition-all hover:shadow-md">
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 rounded-full bg-secondary-container/50 flex items-center justify-center">
                      <span className="material-symbols-outlined text-secondary">baby_changing_station</span>
                    </div>
                    <span className="text-xs font-bold text-secondary uppercase tracking-tighter">Priority: Medium</span>
                  </div>
                  <h4 className="text-xl font-bold mb-2">Maternal & Newborn</h4>
                  <p className="text-sm text-on-surface-variant mb-6">Prepare for the NGN-style case studies in obstetrics focusing on antepartum care.</p>
                </div>
                <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                  <span className="text-xs font-semibold text-slate-500">15 Questions • 12 Mins</span>
                  <Link to="/practice" className="text-primary font-bold flex items-center gap-1 group">
                    Start Now
                    <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">play_arrow</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Custom Bento Section for Resource Spotlight */}
            <div className="bg-surface-container rounded-lg p-8 flex flex-col md:flex-row items-center gap-8">
              <div className="w-full md:w-1/2 aspect-video rounded-lg overflow-hidden bg-white shadow-inner">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZc5rXfkCkaC_cqlLkh4d31YLN2Ksfc4Wu2i3a-vHNHor-5blYT140q5guyutlggD82IK52MPY1uqSbd1PeMvsqUD80aimkVfLWHxwUFZae2PJxHwOVf7mEy4o2IdTJwTepqMihSq_4kyEpaiDj863Kvtbfg4QFrsFZcxqoh6PVVtm70RHfY7f30eRO3JY_npVthg4WAhxCYBMLzOraIGr-4vnx3iXLXxDnxOiaBoS6ErnLx8rFUByvPNOmWSlJwjV0Qo_irDzptO9" alt="Nurse study group" data-alt="a diverse group of medical students sitting in a modern high-tech clinical lab studying intensely from digital tablets" className="w-full h-full object-cover" />
              </div>
              <div className="w-full md:w-1/2 space-y-4">
                <span className="text-xs font-bold text-primary uppercase tracking-widest">New Resource</span>
                <h3 className="text-2xl font-bold text-blue-950 leading-tight">Mastering the Next-Gen NCLEX (NGN) Case Studies</h3>
                <p className="text-slate-600 leading-relaxed">Our clinical educators have released a new 4-part video series on clinical judgment measurement models.</p>
                <button
                  className="bg-white text-primary border-2 border-primary-container px-6 py-2 rounded-full font-bold hover:bg-primary-container hover:text-on-primary transition-all focus-visible:ring-2 focus-visible:ring-primary outline-none"
                  aria-label="Watch the Mastering the Next-Gen NCLEX Case Studies video series"
                >
                  Watch Series
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 mt-auto bg-slate-100 border-t border-slate-200/50">
        <div className="flex flex-col items-center justify-center gap-6 px-8 text-center max-w-screen-2xl mx-auto">
          <p className="text-xs uppercase tracking-widest font-semibold text-slate-700">© 2024 NCLEX XAV Technology. Clinical Excellence Guaranteed.</p>
          <div className="flex flex-wrap justify-center gap-8">
            <a href="#" className="text-xs uppercase tracking-widest font-semibold text-slate-500 hover:text-blue-500 underline underline-offset-4 opacity-80 hover:opacity-100 transition-opacity">Privacy Policy</a>
            <a href="#" className="text-xs uppercase tracking-widest font-semibold text-slate-500 hover:text-blue-500 underline underline-offset-4 opacity-80 hover:opacity-100 transition-opacity">Terms of Service</a>
            <a href="#" className="text-xs uppercase tracking-widest font-semibold text-slate-500 hover:text-blue-500 underline underline-offset-4 opacity-80 hover:opacity-100 transition-opacity">Support</a>
            <a href="#" className="text-xs uppercase tracking-widest font-semibold text-slate-500 hover:text-blue-500 underline underline-offset-4 opacity-80 hover:opacity-100 transition-opacity">Institutional Access</a>
          </div>
        </div>
      </footer>

      {/* BottomNavBar (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-white/90 backdrop-blur-lg flex items-center justify-around py-4 z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] px-4">
        <Link to="/dashboard" className="flex flex-col items-center gap-1 text-primary">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
          <span className="text-[10px] font-bold uppercase tracking-tighter">Home</span>
        </Link>
        <Link to="/exam" className="flex flex-col items-center gap-1 text-slate-400">
          <span className="material-symbols-outlined">quiz</span>
          <span className="text-[10px] font-bold uppercase tracking-tighter">Exam</span>
        </Link>
        <Link to="/practice" className="flex flex-col items-center gap-1 text-slate-400">
          <span className="material-symbols-outlined">menu_book</span>
          <span className="text-[10px] font-bold uppercase tracking-tighter">Study</span>
        </Link>
        <Link to="/profile" className="flex flex-col items-center gap-1 text-slate-400">
          <span className="material-symbols-outlined">bar_chart</span>
          <span className="text-[10px] font-bold uppercase tracking-tighter">Stats</span>
        </Link>
        <Link to="/profile" className="flex flex-col items-center gap-1 text-slate-400">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[10px] font-bold uppercase tracking-tighter">Profile</span>
        </Link>
      </nav>
    </div>
  );
};

export default Dashboard;

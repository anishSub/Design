import React from 'react';
import { Link } from 'react-router-dom';

const Profile: React.FC = () => {
  return (
    <div className="text-on-surface selection:bg-primary-container selection:text-white bg-[#f7f9ff] min-h-screen">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl shadow-sm shadow-blue-900/5 flex justify-between items-center px-8 h-16 max-w-full font-sans antialiased tracking-tight">
        <div className="flex items-center gap-8">
          <span className="text-xl font-bold tracking-tighter text-blue-900 dark:text-blue-100">NCLEX Master</span>
          <div className="hidden md:flex gap-6 items-center">
            <Link to="/dashboard" className="text-slate-500 dark:text-slate-400 hover:text-blue-800 transition-colors">Dashboard</Link>
            <Link to="/practice" className="text-slate-500 dark:text-slate-400 hover:text-blue-800 transition-colors">Practice</Link>
            <a href="#" className="text-slate-500 dark:text-slate-400 hover:text-blue-800 transition-colors">Resources</a>
            <Link to="/profile" className="text-blue-700 dark:text-blue-300 border-b-2 border-blue-700 pb-1">Settings</Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button
            aria-label="View notifications"
            title="View notifications"
            className="p-2 rounded-full hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors active:scale-95 duration-200 focus-visible:ring-2 focus-visible:ring-primary outline-none"
          >
            <span className="material-symbols-outlined text-slate-600" aria-hidden="true">notifications</span>
          </button>
          <div className="w-8 h-8 rounded-full overflow-hidden border border-surface-variant">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaanTJMgEVL77RrxTAWrxWx5L68a4UOlnEuVNcZADRxZnza9nWdO0J1cHpS6Cl5UTB7BbuQOBM1fJ87HHvtKAqDzcAqMJyWZvkJxvIej-3hw5L6YQqJ6FQleX9qjDPFm16B0RBJrpoxjo88Lp8FAsguO9DwGAeuIqTHPWLU_8kwAqdxnzoIfoDQ92RF3zxPMJsCCRBbSQGQXbGMkuT45r1KNgreIUzGQmf65UR0NThMysGgd_Vp6OOGvWPKf-Daqzp3AumVZA-eQjg" alt="User profile" data-alt="Close-up portrait of a professional nurse in blue scrubs with a warm, confident expression in a bright clinical setting." />
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-20 px-4 md:px-8 max-w-7xl mx-auto space-y-12">
        {/* Profile Header Section */}
        <section className="relative bg-surface-container-lowest rounded-lg p-8 md:p-12 overflow-hidden flex flex-col md:flex-row gap-8 items-center md:items-end">
          {/* Decorative Background Element */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>

          <div className="relative group">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-surface-container overflow-hidden shadow-xl">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFl3o7WhGFW9VT5bjprezgBIXZBRPwbuNcX_2tgAY91XN9RknsiL3GXfKli49guegrhUsB7de4C5C-AYiIraMB0cmvCIgg51Md3kQOBuQpPTAiw3dVb_NU2da386KM1QUXQ8J656pQfJsH2O8W9DeIU-PoPgXeJu8IHTTrJ7ppNC9biHM7XTDH8sm8xiBbuic4FCwEEkAvU7-0Z7z0Otpl0EMPVQBo06myrnG1zxmax25HHDjYZzjHSD37krouazxTU32VYyR57fIG" alt="Avatar" data-alt="Professional profile photo of a healthcare worker in scrubs, bright studio lighting, soft blue background." className="w-full h-full object-cover" />
            </div>
            <button
              aria-label="Edit profile picture"
              title="Edit profile picture"
              className="absolute bottom-2 right-2 bg-primary text-white p-2 rounded-full shadow-lg hover:scale-110 transition-transform focus-visible:ring-2 focus-visible:ring-white outline-none"
            >
              <span className="material-symbols-outlined text-sm" aria-hidden="true">edit</span>
            </button>
          </div>

          <div className="flex-1 text-center md:text-left space-y-2">
            <div className="flex flex-col md:flex-row items-center md:items-baseline gap-3">
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary">Sarah Jenkins</h1>
              <span className="px-4 py-1 bg-tertiary-fixed text-on-tertiary-fixed text-xs font-bold rounded-full flex items-center gap-1 uppercase tracking-widest shadow-sm">
                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
                Level 5
              </span>
            </div>
            <p className="text-secondary font-medium">s.jenkins@clinicalux.org</p>
            <div className="flex items-center justify-center md:justify-start gap-4 text-slate-500 text-sm">
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-base">calendar_today</span>
                Member since Oct 2023
              </span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-base">verified_user</span>
                Registered Nurse Track
              </span>
            </div>
          </div>
        </section>

        {/* Main Content Area: Tabs & Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar Navigation (Desktop) */}
          <aside className="lg:col-span-3 space-y-2">
            <nav className="flex lg:flex-col overflow-x-auto no-scrollbar gap-2 p-1 bg-surface-container rounded-lg lg:bg-transparent">
              <button className="flex items-center gap-3 px-6 py-4 rounded-full w-full whitespace-nowrap transition-all bg-primary-container text-white shadow-md">
                <span className="material-symbols-outlined">person</span>
                <span className="font-semibold">Personal Info</span>
              </button>
              <button className="flex items-center gap-3 px-6 py-4 rounded-full w-full whitespace-nowrap transition-all text-secondary hover:bg-surface-container-high">
                <span className="material-symbols-outlined">auto_stories</span>
                <span className="font-medium">Study Preferences</span>
              </button>
              <button className="flex items-center gap-3 px-6 py-4 rounded-full w-full whitespace-nowrap transition-all text-secondary hover:bg-surface-container-high">
                <span className="material-symbols-outlined">query_stats</span>
                <span className="font-medium">Statistics</span>
              </button>
              <Link to="/subscription" className="flex items-center gap-3 px-6 py-4 rounded-full w-full whitespace-nowrap transition-all text-secondary hover:bg-surface-container-high">
                <span className="material-symbols-outlined">manage_accounts</span>
                <span className="font-medium">Account</span>
              </Link>
            </nav>
          </aside>

          {/* Active Content Panel */}
          <div className="lg:col-span-9 space-y-8">
            {/* Personal Info Section */}
            <div className="bg-surface-container-lowest rounded-lg p-8 md:p-10 shadow-sm border-0">
              <h3 className="text-xl font-bold text-primary mb-8">Personal Information</h3>
              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="firstName" className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">First Name</label>
                    <input id="firstName" type="text" defaultValue="Sarah" className="w-full bg-surface-container-low border-0 focus:ring-2 focus:ring-primary-container rounded-md px-4 py-3 text-on-surface" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="lastName" className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">Last Name</label>
                    <input id="lastName" type="text" defaultValue="Jenkins" className="w-full bg-surface-container-low border-0 focus:ring-2 focus:ring-primary-container rounded-md px-4 py-3 text-on-surface" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="emailAddress" className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">Email Address</label>
                    <input id="emailAddress" type="email" defaultValue="s.jenkins@clinicalux.org" className="w-full bg-surface-container-low border-0 focus:ring-2 focus:ring-primary-container rounded-md px-4 py-3 text-on-surface" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phoneNumber" className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">Phone Number</label>
                    <input id="phoneNumber" type="tel" defaultValue="+1 (555) 902-3412" className="w-full bg-surface-container-low border-0 focus:ring-2 focus:ring-primary-container rounded-md px-4 py-3 text-on-surface" />
                  </div>
                </div>

                <div className="pt-8 border-t border-surface-container-high">
                  <h4 className="text-sm font-bold text-secondary mb-6 flex items-center gap-2">
                    <span className="material-symbols-outlined text-base" aria-hidden="true">lock</span>
                    Change Password
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="currentPassword" className="sr-only">Current Password</label>
                      <input id="currentPassword" type="password" placeholder="Current Password" className="w-full bg-surface-container-low border-0 focus:ring-2 focus:ring-primary-container rounded-md px-4 py-3 text-on-surface" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="newPassword" className="sr-only">New Password</label>
                      <input id="newPassword" type="password" placeholder="New Password" className="w-full bg-surface-container-low border-0 focus:ring-2 focus:ring-primary-container rounded-md px-4 py-3 text-on-surface" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="confirmPassword" className="sr-only">Confirm Password</label>
                      <input id="confirmPassword" type="password" placeholder="Confirm Password" className="w-full bg-surface-container-low border-0 focus:ring-2 focus:ring-primary-container rounded-md px-4 py-3 text-on-surface" />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <button type="submit" className="bg-primary-container text-white px-10 py-3 rounded-full font-bold shadow-lg shadow-primary-container/20 hover:scale-[1.02] transition-transform active:scale-95">
                    Save Changes
                  </button>
                </div>
              </form>
            </div>

            {/* Bento Statistics Preview (Section 3 content) */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm border-0 flex flex-col items-center justify-center text-center">
                <span className="text-3xl font-black text-primary">42</span>
                <span className="text-xs font-bold text-slate-500 uppercase mt-1">Exams Taken</span>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm border-0 flex flex-col items-center justify-center text-center">
                <span className="text-3xl font-black text-primary">1,280</span>
                <span className="text-xs font-bold text-slate-500 uppercase mt-1">Questions</span>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm border-0 flex flex-col items-center justify-center text-center">
                <span className="text-3xl font-black text-tertiary">84%</span>
                <span className="text-xs font-bold text-slate-500 uppercase mt-1">Avg Score</span>
              </div>
              <div className="bg-primary p-6 rounded-lg shadow-lg border-0 flex flex-col items-center justify-center text-center text-white">
                <span className="material-symbols-outlined text-tertiary-fixed mb-1" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
                <span className="text-2xl font-black">7 Days</span>
                <span className="text-[10px] font-bold uppercase opacity-70">Study Streak</span>
              </div>
            </div>

            {/* Study Preferences Section (Preview) */}
            <div className="bg-surface-container-low rounded-lg p-8 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-primary">Quick Preferences</h3>
                <button className="text-primary text-sm font-bold hover:underline">View All</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-surface-container-lowest p-6 rounded-lg space-y-4">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">NCLEX Exam Date</label>
                  <div className="flex items-center gap-4">
                    <span className="material-symbols-outlined text-secondary">event</span>
                    <span className="font-semibold text-on-surface">March 15, 2024</span>
                  </div>
                </div>
                <div className="bg-surface-container-lowest p-6 rounded-lg space-y-4">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Daily Goal (Questions)</label>
                  <div className="space-y-4">
                    <div className="flex justify-between items-end">
                      <span className="text-2xl font-bold text-primary">50</span>
                      <span className="text-xs text-slate-400">/ 100 max</span>
                    </div>
                    <div className="w-full bg-surface-container h-2 rounded-full overflow-hidden">
                      <div className="bg-primary-container h-full w-1/2"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Critical Actions Section (Account) */}
            <div className="bg-white border-2 border-error-container rounded-lg p-8">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="bg-error-container text-error p-4 rounded-full">
                  <span className="material-symbols-outlined text-3xl">warning</span>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h4 className="font-bold text-on-surface text-lg">Danger Zone</h4>
                  <p className="text-sm text-slate-500 mt-1">Permanently delete your account and all associated study data. This action is irreversible.</p>
                </div>
                <button className="px-8 py-3 bg-error text-white font-bold rounded-full shadow-md shadow-error/20 hover:bg-error/90 transition-colors">
                  Delete Account
                </button>
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 dark:bg-slate-950 w-full py-12 px-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="text-lg font-bold text-blue-900">NCLEX Master</span>
          <p className="text-sm font-medium font-sans text-slate-500 max-w-xs text-center md:text-left">
            © 2024 Clinical Sanctuary NCLEX Prep. Professional Licensure Excellence.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-8 text-sm font-medium font-sans">
          <a href="#" className="text-slate-500 hover:text-blue-600 hover:underline transition-all">Privacy Policy</a>
          <a href="#" className="text-slate-500 hover:text-blue-600 hover:underline transition-all">Terms of Service</a>
          <a href="#" className="text-slate-500 hover:text-blue-600 hover:underline transition-all">Help Center</a>
          <a href="#" className="text-slate-500 hover:text-blue-600 hover:underline transition-all">Clinical Guidelines</a>
        </div>
      </footer>
    </div>
  );
};

export default Profile;

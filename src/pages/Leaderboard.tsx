import React from 'react';
import { Link } from 'react-router-dom';

const Leaderboard: React.FC = () => {
  return (
    <div className="bg-surface text-on-surface min-h-screen">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-[#f7f9ff]/70 backdrop-blur-xl shadow-sm shadow-blue-900/5 px-6 h-16 flex justify-between items-center max-w-none">
        <div className="flex items-center gap-8">
          <span className="text-xl font-bold text-[#00346f]">NCLEX XAV Technology</span>
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/dashboard" className="text-[#1f667e] transition-colors hover:bg-[#e2efff] px-3 py-1 rounded-full">Dashboard</Link>
            <Link to="/practice" className="text-[#1f667e] transition-colors hover:bg-[#e2efff] px-3 py-1 rounded-full">Practice</Link>
            <Link to="/leaderboard" className="text-[#004a99] font-bold border-b-2 border-[#004a99] px-3 py-1">Leaderboard</Link>
            <Link to="/profile" className="text-[#1f667e] transition-colors hover:bg-[#e2efff] px-3 py-1 rounded-full">Settings</Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 rounded-full hover:bg-[#e2efff] transition-colors focus-visible:ring-2 focus-visible:ring-primary outline-none" aria-label="Notifications" title="Notifications">
            <span aria-hidden="true" className="material-symbols-outlined text-secondary">notifications</span>
          </button>
          <Link to="/profile" className="p-2 rounded-full hover:bg-[#e2efff] transition-colors">
            <span aria-hidden="true" className="material-symbols-outlined text-secondary">account_circle</span>
          </Link>
        </div>
      </header>

      {/* SideNavBar (Web Only) */}
      <aside className="hidden md:flex flex-col h-screen w-64 fixed left-0 top-0 pt-20 pb-6 bg-[#f7f9ff] border-r border-blue-100/20 z-40">
        <div className="px-6 mb-8">
          <h2 className="text-[#00346f] font-black text-2xl">NCLEX Prep</h2>
          <p className="text-xs text-secondary font-medium uppercase tracking-widest">Clinical Excellence</p>
        </div>
        <nav className="flex-1 space-y-1">
          <Link to="/dashboard" className="flex items-center gap-3 text-[#1f667e] px-4 py-3 mx-2 rounded-full hover:bg-[#e2efff]/50 transition-all duration-200">
            <span aria-hidden="true" className="material-symbols-outlined">dashboard</span>
            <span className="font-medium text-sm">Dashboard</span>
          </Link>
          <Link to="/practice" className="flex items-center gap-3 text-[#1f667e] px-4 py-3 mx-2 rounded-full hover:bg-[#e2efff]/50 transition-all duration-200">
            <span aria-hidden="true" className="material-symbols-outlined">menu_book</span>
            <span className="font-medium text-sm">Practice</span>
          </Link>
          <Link to="/leaderboard" className="flex items-center gap-3 bg-[#e2efff] text-[#004a99] rounded-full px-4 py-3 mx-2 transition-all duration-200">
            <span aria-hidden="true" className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>leaderboard</span>
            <span className="font-medium text-sm">Leaderboard</span>
          </Link>
          <Link to="/profile" className="flex items-center gap-3 text-[#1f667e] px-4 py-3 mx-2 rounded-full hover:bg-[#e2efff]/50 transition-all duration-200">
            <span aria-hidden="true" className="material-symbols-outlined">settings</span>
            <span className="font-medium text-sm">Settings</span>
          </Link>
        </nav>
        <div className="px-4 mb-6">
          <Link to="/exam" className="w-full bg-primary-container text-on-primary py-4 rounded-full font-bold shadow-lg shadow-primary/20 flex items-center justify-center gap-2 hover:opacity-90 active:scale-95 transition-all">
            <span aria-hidden="true" className="material-symbols-outlined">bolt</span>
            Start Quiz
          </Link>
        </div>
        <div className="pt-4 border-t border-blue-100/30">
          <a href="#" className="flex items-center gap-3 text-[#1f667e] px-4 py-3 mx-2 rounded-full hover:bg-[#e2efff]/50 transition-all duration-200">
            <span aria-hidden="true" className="material-symbols-outlined">help</span>
            <span className="font-medium text-sm">Support</span>
          </a>
          <Link to="/login" className="flex items-center gap-3 text-[#1f667e] px-4 py-3 mx-2 rounded-full hover:bg-[#e2efff]/50 transition-all duration-200">
            <span aria-hidden="true" className="material-symbols-outlined">logout</span>
            <span className="font-medium text-sm">Logout</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="md:pl-64 pt-24 pb-32 px-4 md:px-8 max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-black text-primary tracking-tight mb-2">Clinical Standings</h1>
            <p className="text-secondary text-lg">Measure your progress against the global NCLEX community.</p>
          </div>
          <div className="flex gap-2 bg-surface-container p-1.5 rounded-full overflow-x-auto">
            <button className="px-6 py-2 rounded-full text-sm font-bold bg-surface-container-lowest text-primary shadow-sm whitespace-nowrap">Global</button>
            <button className="px-6 py-2 rounded-full text-sm font-medium text-secondary hover:bg-surface-container-high transition-colors whitespace-nowrap">Friends</button>
            <button className="px-6 py-2 rounded-full text-sm font-medium text-secondary hover:bg-surface-container-high transition-colors whitespace-nowrap">This Week</button>
            <button className="px-6 py-2 rounded-full text-sm font-medium text-secondary hover:bg-surface-container-high transition-colors whitespace-nowrap">This Month</button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Main Leaderboard */}
          <div className="lg:col-span-8 space-y-8">
            {/* Your Rank Card */}
            <div className="relative overflow-hidden bg-primary rounded-lg p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container/20 rounded-full -mr-20 -mt-20 blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary/10 rounded-full -ml-10 -mb-10 blur-2xl"></div>

              <div className="relative flex items-center gap-6">
                <div className="w-24 h-24 bg-surface-container-lowest rounded-full flex items-center justify-center border-4 border-primary-container shadow-inner overflow-hidden shrink-0">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqu2lmMG7zjT_BpVDOrR4GL_WRAtz_cHat7pXw8SVB2Cw0T8oNRwGIrRUUL1Xsr12dgvQA24FOuWDUsDqQ9NBV8Ax5t5RfEbGZqcqlnU2S1b9_cgZ16uFRCiWTsOuw1ApEmxnHUY4bI3p5dzbzt74xH5jpjgTRTFXlUeWlg7XRuqCXJI2J6kZQLJppcyXawKk9-mGyZo-V9SbNM9Xhrj0_FN3ALalgQIo2AVHPJ6ZBu5gYZlT1uikmJWnK_iuwJs1tgLyEqsz2HKJ6" alt="Your Avatar" data-alt="professional portrait of a confident young medical student wearing a stethoscope and navy blue scrubs" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-tertiary-fixed text-on-tertiary-fixed px-3 py-0.5 rounded-full text-xs font-black uppercase tracking-widest">Level 42</span>
                    <span className="text-primary-fixed-dim text-sm font-medium">Dr. Sarah Mitchell</span>
                  </div>
                  <h2 className="text-3xl font-bold">Clinical Expert</h2>
                  <p className="text-primary-fixed-dim/80 text-sm mt-1 flex items-center gap-1">
                    <span aria-hidden="true" className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
                    14 Day Study Streak
                  </p>
                </div>
              </div>

              <div className="relative flex gap-12 text-center md:text-right shrink-0">
                <div>
                  <p className="text-xs uppercase tracking-widest text-primary-fixed-dim font-bold mb-1">Your Rank</p>
                  <div className="flex items-center justify-center md:justify-end gap-2">
                    <span aria-hidden="true" className="material-symbols-outlined text-tertiary-fixed" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
                    <span className="text-5xl font-black tracking-tighter">#14</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-primary-fixed-dim font-bold mb-1">Total Points</p>
                  <span className="text-5xl font-black tracking-tighter">12.8k</span>
                </div>
              </div>
            </div>

            {/* Leaderboard Table */}
            <div className="bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm border border-surface-container-high">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="bg-surface-container/30 border-b border-surface-container">
                      <th className="px-6 py-5 text-xs font-bold uppercase tracking-widest text-secondary">Rank</th>
                      <th className="px-6 py-5 text-xs font-bold uppercase tracking-widest text-secondary">Aspirant</th>
                      <th className="px-6 py-5 text-xs font-bold uppercase tracking-widest text-secondary text-center">Level</th>
                      <th className="px-6 py-5 text-xs font-bold uppercase tracking-widest text-secondary text-right">Points</th>
                      <th className="px-6 py-5 text-xs font-bold uppercase tracking-widest text-secondary text-right">Streak</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container/50">
                    {/* Top 1 */}
                    <tr className="bg-amber-50/30 hover:bg-amber-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="w-10 h-10 rounded-full bg-amber-400 text-white flex items-center justify-center font-black shadow-lg shadow-amber-200">1</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-amber-400 shrink-0">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDA_-NR0qbFtVRA0cXlsHAno-QMU9LcIimYsilv1Mj9VqZnJI8SWy8wc90tgT7I5mqABmu_d-CftPxDQkeuf9Sq0EIPWMeaxl3Aq0MK4kQuWqCzzMNuN7_9ItiwwpO9IHJ8SPB1S_udPYImtCFR8u53uHNdVTVi4VfDg2c5ijSfOrLlBnietOxK-D5ac6T2FV_Lu3HMe0b4nBysA0z53HSv4sn-eRnEdda6UOdT1NelVd92rJVom_hg1QwXNlNOhRscjcijep_s5kc" alt="Avatar" data-alt="portrait of a focused nurse in light blue scrubs smiling in a modern hospital setting" className="w-full h-full object-cover" />
                          </div>
                          <span className="font-bold text-primary">James Wilson</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="bg-surface-container px-3 py-1 rounded-full text-xs font-bold text-secondary">Lv. 58</span>
                      </td>
                      <td className="px-6 py-4 text-right font-black text-primary">24,450</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1 text-tertiary font-bold">
                          <span>42</span>
                          <span aria-hidden="true" className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
                        </div>
                      </td>
                    </tr>

                    {/* Top 2 */}
                    <tr className="bg-slate-50/30 hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="w-10 h-10 rounded-full bg-slate-400 text-white flex items-center justify-center font-black shadow-lg shadow-slate-200">2</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-slate-400 shrink-0">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkE_coRyKyWJisBe4R3_UjrfPVak6Xx39_khRBEv44oF9V33hoSo69EfT1D3oek93IrIPrvIErKIUhV16HS4ehOUYEWFpQAaOj_40IzAqK_KTSbPj9tG49PEGeGNhtk_8KeVApmWnP2g-_21FxDGRTMqfn8qx11sftewnhxSLDkWVuD3zF24XOrgb40qv8hVh6YUwytsydNHHAQDN2FLiMYJPUHpNlVAjLdum_01377SgPDDjZU-IDOjLrppM07XucvNoDUvRDA8SP" alt="Avatar" data-alt="professional studio portrait of a woman in medical research attire looking confident and capable" className="w-full h-full object-cover" />
                          </div>
                          <span className="font-bold text-primary">Elena Rodriguez</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="bg-surface-container px-3 py-1 rounded-full text-xs font-bold text-secondary">Lv. 55</span>
                      </td>
                      <td className="px-6 py-4 text-right font-black text-primary">21,900</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1 text-tertiary font-bold">
                          <span>31</span>
                          <span aria-hidden="true" className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
                        </div>
                      </td>
                    </tr>

                    {/* Top 3 */}
                    <tr className="bg-orange-50/30 hover:bg-orange-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="w-10 h-10 rounded-full bg-orange-400 text-white flex items-center justify-center font-black shadow-lg shadow-orange-200">3</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-orange-400 shrink-0">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-i1A-Q4LK3p0MMOO_ngBMbj_axgMbi-PZ8ChRs-ul6n2iQJn2Dq624w6F1xlVfLnwA9DXM3oo6DTbzJxY-wYQlZ8ycBE00iV6VouaxTSDZnFm9mtLDuCcoCBGjHm_UtxznTLi00Mpi2JxUAO7Ac4lgXMen5wUb4FlTWVgoSTbO_uM0RuZFFfv67Kqe0jIP1tGo5MXmwY6mLzvcOuTXLLYaRFldaHLAvH_a7aZL0QP_jfcJfCBX-yy-r6-E4t-hqZMd9iCG0T9afVj" alt="Avatar" data-alt="smiling medical student holding a tablet in a bright educational clinical environment" className="w-full h-full object-cover" />
                          </div>
                          <span className="font-bold text-primary">Marcus Chen</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="bg-surface-container px-3 py-1 rounded-full text-xs font-bold text-secondary">Lv. 52</span>
                      </td>
                      <td className="px-6 py-4 text-right font-black text-primary">19,820</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1 text-tertiary font-bold">
                          <span>28</span>
                          <span aria-hidden="true" className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
                        </div>
                      </td>
                    </tr>

                    {/* Regular Row */}
                    <tr className="hover:bg-surface-container-low transition-colors">
                      <td className="px-6 py-4">
                        <span className="w-10 h-10 flex items-center justify-center font-bold text-secondary">13</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container shrink-0">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1NcFdhddGu85Oun2rbevwz2I9fQuyzNI1mLDxcvbYPFB4Lym-cZ7ss892SpXs5fnFV39MZL2WHp6hXrEOpP0Z0LRKJaAByT9uaNHgnmKLfw4dsLjC4QvZWFcKcguntISYL4OKHnZkVdwYjwPgsrlUMdabzUd7X8zCHwZZ0wuB78breTe4Ce2fvjz9LXAaYJnQVbe_Q9KN-poH6mtAMInL6SLiOp_a8jKDPe_4eFMH1SvXFMZjpYjnOP8QTvvk-wDNUsmaWcad7pGC" alt="Avatar" data-alt="professional profile photo of a young healthcare worker with warm lighting" className="w-full h-full object-cover" />
                          </div>
                          <span className="font-medium text-on-surface">Linda Okafor</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="bg-surface-container px-3 py-1 rounded-full text-xs font-bold text-secondary">Lv. 44</span>
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-primary">13,100</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1 text-secondary font-medium">
                          <span>12</span>
                          <span aria-hidden="true" className="material-symbols-outlined text-sm">local_fire_department</span>
                        </div>
                      </td>
                    </tr>

                    {/* Your Row Highlighted */}
                    <tr className="bg-primary-container/10 border-l-4 border-primary">
                      <td className="px-6 py-4">
                        <span className="w-10 h-10 flex items-center justify-center font-black text-primary">14</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary shrink-0">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8MPljKziFCSVWp7cQKfx5Gi5gzDDEgnDo9AzuQbfzZGsIGLuuOqXJJB3_7O56vebXHpkCTcmr6JfnMzXfJw_Rvo_LsF4JB9B70lwh_1JlH3sbnNFvSLQnzS3KSyKY6K6GltzVcVGwivPX-bmeK4xZida57iP45-z74wCkSkJ0NhaNmgz3_DGcaoZqSpyYBRHKHWGyMjZZQU2Pu82uto9-E6jidaYftaJKc9kdHNTX9ltHjflIyPUprzkGzG8k8moBz8F-2z95d4EG" alt="Avatar" data-alt="professional portrait of a confident young medical student" className="w-full h-full object-cover" />
                          </div>
                          <span className="font-black text-primary">Sarah Mitchell (You)</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="bg-primary text-white px-3 py-1 rounded-full text-xs font-bold">Lv. 42</span>
                      </td>
                      <td className="px-6 py-4 text-right font-black text-primary">12,800</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1 text-primary font-black">
                          <span>14</span>
                          <span aria-hidden="true" className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
                        </div>
                      </td>
                    </tr>

                    {/* Regular Row */}
                    <tr className="hover:bg-surface-container-low transition-colors">
                      <td className="px-6 py-4">
                        <span className="w-10 h-10 flex items-center justify-center font-bold text-secondary">15</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container shrink-0">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwpUtIZmj72kj6Wb_OupY1Y7rkKXFyf1MI474-n-o86sDiipUHBR1WfM1hUq3iTYTJYsY2VgUKBZd_r2c5-cRrUytOky8Z4Ouumtjp4zgqxUGDgrM_4VAD3_Iv59kIyxdgn8nMA6w_sDKTETPQbOaLj8RRwbf-r1SGuInbuWgM9LUO3YG4-RSAo-1DFpy_ORt-LSMaZmbjJyJz0RB6qb43My8jF3RJN0DzNwRaOLNpe8ArG6jdA9w6s22zdeJ64beceQWaqC15jQ2o" alt="Avatar" data-alt="confident male nurse in navy uniform with arms crossed, smiling" className="w-full h-full object-cover" />
                          </div>
                          <span className="font-medium text-on-surface">Thomas Müller</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="bg-surface-container px-3 py-1 rounded-full text-xs font-bold text-secondary">Lv. 41</span>
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-primary">12,450</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1 text-secondary font-medium">
                          <span>9</span>
                          <span aria-hidden="true" className="material-symbols-outlined text-sm">local_fire_department</span>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="p-6 bg-surface-container-low/30 border-t border-surface-container flex items-center justify-between">
                <span className="text-sm text-secondary font-medium">Showing 10 of 1,420 aspirants</span>
                <div className="flex gap-2">
                  <button className="p-2 rounded-lg hover:bg-surface-container-high transition-colors disabled:opacity-30" disabled>
                    <span aria-hidden="true" className="material-symbols-outlined">chevron_left</span>
                  </button>
                  <button className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-bold">1</button>
                  <button className="px-4 py-2 rounded-lg hover:bg-surface-container-high transition-colors text-sm font-medium">2</button>
                  <button className="px-4 py-2 rounded-lg hover:bg-surface-container-high transition-colors text-sm font-medium">3</button>
                  <span className="px-2 py-2">...</span>
                  <button className="px-4 py-2 rounded-lg hover:bg-surface-container-high transition-colors text-sm font-medium">142</button>
                  <button className="p-2 rounded-lg hover:bg-surface-container-high transition-colors">
                    <span aria-hidden="true" className="material-symbols-outlined">chevron_right</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Side Stats */}
          <div className="lg:col-span-4 space-y-6">
            {/* Clinical Standing Card */}
            <div className="bg-surface-container-lowest p-8 rounded-lg shadow-sm border border-surface-container-high relative overflow-hidden">
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-primary/5 rounded-full"></div>
              <h3 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
                <span aria-hidden="true" className="material-symbols-outlined">monitoring</span>
                Standing Metrics
              </h3>
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <p className="text-xs font-bold uppercase tracking-widest text-secondary">Global Percentile</p>
                    <span className="text-2xl font-black text-primary">Top 1.2%</span>
                  </div>
                  <div className="h-3 bg-surface-container rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: '98.8%' }}></div>
                  </div>
                  <p className="text-[10px] text-secondary mt-2">You are performing better than 98.8% of all candidates.</p>
                </div>
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <p className="text-xs font-bold uppercase tracking-widest text-secondary">Next Rank: #10</p>
                    <span className="text-sm font-bold text-primary">1,250 pts left</span>
                  </div>
                  <div className="h-3 bg-surface-container rounded-full overflow-hidden">
                    <div className="h-full bg-tertiary rounded-full" style={{ width: '65%' }}></div>
                  </div>
                  <p className="text-[10px] text-secondary mt-2">Maintain your daily streak to earn 2x bonus points.</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-surface-container/50 p-4 rounded-lg">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-secondary mb-1">Total Users</p>
                    <p className="text-xl font-black text-primary">145.2k</p>
                  </div>
                  <div className="bg-surface-container/50 p-4 rounded-lg">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-secondary mb-1">Weekly Growth</p>
                    <p className="text-xl font-black text-tertiary">+12%</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Reward Highlight */}
            <div className="bg-gradient-to-br from-secondary to-primary p-8 rounded-lg text-white shadow-xl relative group">
              <span aria-hidden="true" className="material-symbols-outlined absolute top-4 right-4 text-white/20 text-6xl rotate-12 group-hover:rotate-0 transition-transform duration-500" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
              <h3 className="text-lg font-bold mb-2">Elite Reward Path</h3>
              <p className="text-sm text-primary-fixed-dim/90 mb-6">Stay in the top 50 for 3 consecutive weeks to unlock the "Master Clinician" badge and exclusive case studies.</p>
              <Link to="/badges" className="block text-center w-full bg-surface-container-lowest text-primary py-3 rounded-full text-sm font-bold hover:bg-white transition-colors">View Rewards</Link>
            </div>

            {/* Friends Comparison */}
            <div className="bg-surface-container-lowest p-8 rounded-lg shadow-sm border border-surface-container-high">
              <h3 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
                <span aria-hidden="true" className="material-symbols-outlined">group</span>
                Friends Activity
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_WXMa56G4u50zr7lAomZTrCPvnbkDaYx7UizzBiEVIh7gr80EZTGeSzKTfwOZq2ucnT03EB49kMCBxE_wiIdLqBQ7SETnalKMiXKcXK0cqf2QQUP_RBnVGGzAAmDdyZRpWu--8cLWqOnBz_6rKXm-5BruYpSsuyh7WAj3Wf2XNE5AtGbtkul1WzLRHaD1ng6I6xlIQ6SaWAqRHLCudh9l9vZ3Rajo0VmIUi5wyusw-eONbxpOK4IUXPWNwq_YA57t94fO99OQ6zEb" alt="Friend" data-alt="avatar of a smiling man in medical setting" className="w-10 h-10 rounded-full" />
                    <div>
                      <p className="text-sm font-bold text-on-surface">Alex Rivera</p>
                      <p className="text-[10px] text-secondary">2.4k pts this week</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-tertiary">+2</span>
                </div>
                <div className="flex items-center justify-between opacity-60">
                  <div className="flex items-center gap-3">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHEVAMGFZCYRDlLsE-js1I3FxetSqgWOPx2OGTjMkC__I6r43dmmPLtvr7zeNEQuNShslOtPkQnKuyNyUNuCCQEnCxliSbj-D4Q4pHliEabNDV5YJ8ihoCbq_EDnksxr3-B8CDkmBckMoaRgCfozxGlrzVqp7x06T8mXyakXI4sGhtGVTZ8ifGKRpBrtPC1HA0PiccqtST80FI9fDXQWTEAY4pYKH2Tg9B7UyAuTqS0nhpYJH3aOM9AMvT4o7MykVj1ML7Fj_k_xFD" alt="Friend" data-alt="avatar of a smiling woman in medical setting" className="w-10 h-10 rounded-full" />
                    <div>
                      <p className="text-sm font-bold text-on-surface">Sofia Kim</p>
                      <p className="text-[10px] text-secondary">Inactive 2 days</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-error">-1</span>
                </div>
              </div>
              <button className="w-full mt-6 py-3 border-2 border-surface-container rounded-full text-sm font-bold text-secondary hover:bg-surface-container transition-colors">Invite Friends</button>
            </div>
          </div>
        </div>
      </main>

      {/* BottomNavBar (Mobile Only) */}
      <nav className="fixed bottom-0 left-0 w-full h-20 bg-white/80 backdrop-blur-lg flex justify-around items-center px-4 pb-safe border-t border-blue-50 md:hidden z-50">
        <Link to="/dashboard" className="flex flex-col items-center justify-center text-[#1f667e] px-5 py-2 transition-all active:scale-90">
          <span aria-hidden="true" className="material-symbols-outlined">home</span>
          <span className="font-['Inter'] text-[10px] font-bold uppercase tracking-tighter mt-1">Home</span>
        </Link>
        <Link to="/practice" className="flex flex-col items-center justify-center text-[#1f667e] px-5 py-2 transition-all active:scale-90">
          <span aria-hidden="true" className="material-symbols-outlined">edit_note</span>
          <span className="font-['Inter'] text-[10px] font-bold uppercase tracking-tighter mt-1">Practice</span>
        </Link>
        <Link to="/leaderboard" className="flex flex-col items-center justify-center bg-[#004a99] text-white rounded-2xl px-5 py-2 transition-all active:scale-90">
          <span aria-hidden="true" className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
          <span className="font-['Inter'] text-[10px] font-bold uppercase tracking-tighter mt-1">Rank</span>
        </Link>
        <Link to="/profile" className="flex flex-col items-center justify-center text-[#1f667e] px-5 py-2 transition-all active:scale-90">
          <span aria-hidden="true" className="material-symbols-outlined">person</span>
          <span className="font-['Inter'] text-[10px] font-bold uppercase tracking-tighter mt-1">Profile</span>
        </Link>
      </nav>
    </div>
  );
};

export default Leaderboard;

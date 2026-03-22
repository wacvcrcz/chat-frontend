import { useState } from 'react';

const UserProfile = ({ onNavigate, onLogout }) => {
  const [notifications, setNotifications] = useState({
    push: true,
    email: false
  });

  const [privacy, setPrivacy] = useState({
    visibility: 'Everyone',
    readReceipts: 'Enabled'
  });

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-slate-950 font-body text-on-surface dark:text-slate-100 antialiased">
      {/* Top Navigation */}
      <header className="fixed top-0 w-full z-40 bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-xl flex justify-between items-center px-8 py-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-8">
          <button
            onClick={() => onNavigate('chat')}
            className="text-xl font-bold text-primary tracking-tighter flex items-center gap-2"
          >
            <span className="material-symbols-outlined">arrow_back</span>
            Atelier Chat
          </button>
          <nav className="hidden md:flex gap-6 items-center">
            <a className="text-on-surface-variant dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors cursor-pointer">Dashboard</a>
            <a className="text-on-surface-variant dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors cursor-pointer">Insights</a>
            <a className="text-primary border-b-2 border-primary cursor-pointer">Profile</a>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative hidden sm:block">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">search</span>
            <input
              className="bg-surface-container-high dark:bg-slate-900 border-none rounded-full pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary outline-none w-64 text-on-surface dark:text-white placeholder:text-slate-500"
              placeholder="Search Workspace..."
              type="text"
            />
          </div>
          <button className="text-slate-400 hover:text-primary transition-all">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button onClick={onLogout} className="text-slate-400 hover:text-primary transition-all">
            <span className="material-symbols-outlined">logout</span>
          </button>
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCINFE3eNsew90oKwGCrSRNDGODb7_sW3M4hrwyX1QtLFT5bywAh2UenDc8KpG3mhU6ubTzWwbQl7TmKaEFMXRq4ho5ZZ6s5Fm2BZ2lSRTTaYbXNV13hY4UtL_OArIoCKFcjrMwNTzjoWJom2JAkFsgLORzdeFgF_TQlmn287ncmJLUudQE5MZ1jXDHxXhgYrPgNp9ih7O14uvbdswoHtL9Komz__xpK672JT0Hsf4vHzSJHF3sjvyHdw1IWfXvI6jEtrndP09Nffc"
            alt="User Avatar"
            className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-200 dark:ring-slate-800 cursor-pointer"
          />
        </div>
      </header>

      {/* Side Navigation */}
      <aside className="h-screen w-64 fixed left-0 top-0 z-50 bg-slate-100 dark:bg-slate-900 flex flex-col p-6 border-r border-slate-200 dark:border-slate-800">
        <div className="mb-8 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold">A</div>
          <div>
            <h2 className="font-headline font-bold text-on-surface dark:text-white leading-tight">Atelier</h2>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest">Premium Chat</p>
          </div>
        </div>
        <button
          onClick={() => onNavigate('chat')}
          className="bg-primary dark:bg-primary-600 text-white py-3 px-4 rounded-xl flex items-center justify-center gap-2 hover:bg-primary/90 dark:hover:bg-primary/500 transition-all mb-4"
        >
          <span className="material-symbols-outlined text-sm">add</span>
          New Message
        </button>
        <nav className="flex-1 space-y-1">
          <a onClick={() => onNavigate('chat')} className="flex items-center gap-3 px-4 py-3 text-on-surface-variant dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800 hover:text-on-surface dark:hover:text-white rounded-lg transition-all cursor-pointer">
            <span className="material-symbols-outlined">chat_bubble</span>
            Messages
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-on-surface-variant dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800 hover:text-on-surface dark:hover:text-white rounded-lg transition-all cursor-pointer">
            <span className="material-symbols-outlined">group</span>
            Contacts
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-on-surface-variant dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800 hover:text-on-surface dark:hover:text-white rounded-lg transition-all cursor-pointer">
            <span className="material-symbols-outlined">folder_open</span>
            Files
          </a>
          <a className="flex items-center gap-3 px-4 py-3 bg-white dark:bg-slate-800 text-primary shadow-sm rounded-lg mb-2 transition-all cursor-pointer">
            <span className="material-symbols-outlined">person</span>
            Profile
          </a>
        </nav>
        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-1">
          <a className="flex items-center gap-3 px-4 py-3 text-on-surface-variant dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800 hover:text-on-surface dark:hover:text-white rounded-lg transition-all cursor-pointer">
            <span className="material-symbols-outlined">archive</span>
            Archive
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-on-surface-variant dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800 hover:text-on-surface dark:hover:text-white rounded-lg transition-all cursor-pointer">
            <span className="material-symbols-outlined">help_outline</span>
            Help
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="pl-64 pt-20">
        <div className="max-w-6xl mx-auto p-12 space-y-12">
          {/* Profile Header */}
          <section className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 pb-12 border-b border-slate-200 dark:border-slate-800/50">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="relative group">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnkHI9Qo0lvNqwsGOXG4KqBHzkwxEG6oobC9YtEiueeCiI-cnqlYtZOTzuxfg2f7wBmo92K0oYwZ-wVDLYZcDjy2imunKrnyvl0eKTV_o26CyCVn-ihbkdXQvi0KfrMM8feKKGCHZg1M6NukVtUm7qbJiG-Ks4yXNsdYqKyYMFusbpjwZdoSlcB0EVHroBrKq34NfjEj51CZXdeQccYAid5qM4Yvmi0GRgusO2LdolVcBjO_yRz9YXjyfFUEEcu_Iq0cxFPCh4oMg"
                  alt="Elena Rodriguez"
                  className="w-48 h-48 rounded-full object-cover ring-4 ring-white dark:ring-slate-800 shadow-xl"
                />
                <div className="absolute bottom-4 right-4 w-6 h-6 bg-emerald-500 border-[3px] border-white dark:border-slate-900 rounded-full"></div>
              </div>
              <div className="space-y-3 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <h1 className="font-headline text-4xl font-bold tracking-tight text-on-surface dark:text-slate-50">Elena Rodriguez</h1>
                  <span className="px-3 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold uppercase rounded-full tracking-wider border border-emerald-500/20">Active</span>
                </div>
                <p className="text-on-surface-variant dark:text-slate-400 font-medium text-lg">Design Lead at Atelier | Coffee enthusiast</p>
                <div className="flex gap-3 pt-2">
                  <button className="bg-primary dark:bg-primary-600 hover:bg-primary/90 dark:hover:bg-primary/500 text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-lg shadow-primary/20 dark:shadow-black/20 flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">edit</span>
                    Edit Profile
                  </button>
                  <button className="bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-on-surface dark:text-white px-6 py-2.5 rounded-full font-medium transition-all border border-slate-200 dark:border-slate-700 flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">share</span>
                    Share Profile
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Bento Grid Content */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Information Cards Column */}
            <div className="md:col-span-1 space-y-8">
              <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-lg dark:shadow-xl border border-slate-200 dark:border-slate-800 space-y-6">
                <h3 className="font-headline text-xl font-bold text-primary dark:text-primary">Information</h3>
                <div className="space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined">mail</span>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-slate-500 dark:text-slate-500 font-bold">Email</p>
                      <p className="font-medium text-on-surface dark:text-slate-200">elena.r@atelier.design</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined">call</span>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-slate-500 dark:text-slate-500 font-bold">Phone</p>
                      <p className="font-medium text-on-surface dark:text-slate-200">+1 (555) 234-8901</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined">schedule</span>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-slate-500 dark:text-slate-500 font-bold">Timezone</p>
                      <p className="font-medium text-on-surface dark:text-slate-200">Pacific Standard Time (PST)</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Media Grid */}
              <div className="bg-slate-100 dark:bg-slate-800 p-8 rounded-3xl space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="font-headline text-xl font-bold text-on-surface dark:text-white">Media & Files</h3>
                  <button className="text-primary text-sm font-semibold hover:text-primary/80">View All</button>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBroZpA3sZhZ1cH-S0pfg1VXvX_e1EizyqDF8uAJ4jOkG_iymSOpxixQC8jRzLFaB4FgvLeSfURB-tXJ9rkl_iijoTJ3liP4EBg3rvWlfNR3yCAmMpo7uUT4bHqQ54_1Z1-Ju6jeTyhzsj6EqtP89GMuOUQL5LXskwzT4H4zvh43fff38_Kym1KMTGXgHPEPZOkZX_ynoAFshQjfi6EbfpmRy8z1PEtWGo814hXhp_xprheEZe9iFWggOnma3RkNjTMhFrPoIo9A0I" alt="Media" className="aspect-square rounded-xl object-cover hover:opacity-60 transition-opacity cursor-pointer" />
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqJUytWMrVOvhWY2xSjVeuj9yL1GB2GlTGZvzFjl0CPI83_jxpUBXvrqcZFBJYDVMSszYByFa9czcwS7uWlnwGW3WALGh2OfW7XaMFsOcIdW-zABSKXN5RL1omSgDa-nwjxLbpm2qrFTA_oAXAKXF6jbat3L76HtJf467-I6eq-3u4we2IQq3jVhKXxI__R9YcEb-BykovSW0p__6MoSwYui2sIJ06n699-ZZG1IEpSX8M_Erid0oB60kEHC4CpusFF6OTVVdbxVA" alt="Media" className="aspect-square rounded-xl object-cover hover:opacity-60 transition-opacity cursor-pointer" />
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwzb0sMkXe3aToz099VfjTmN6vQgWAnXHSCrUczdGt_khpFBev_QQQ6F6ZDYbyS0f0d5LUlZsgBZrpf86FHMM3fsvxM6hO8wUdVkgW7ncvUJFkUzabNk-5xTcSfgjInscts2biQfHH5XgCiCFs7f08Ai-HiynNTiF5mGi-Ojvef_qZKXz-6c_-6yTDguJAuWM0qB8LJgPcYYdCU2pL1-XAWdnn8x0gmI37DlZZhUT5w4VcwB3JNlxcsJWp2hCyi75ACs_JuD5AsU" alt="Media" className="aspect-square rounded-xl object-cover hover:opacity-60 transition-opacity cursor-pointer" />
                  <div className="aspect-square rounded-xl bg-slate-200 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 flex flex-col items-center justify-center text-on-surface-variant dark:text-slate-400 hover:bg-slate-300 dark:hover:bg-slate-600 hover:text-on-surface dark:hover:text-white cursor-pointer transition-colors">
                    <span className="material-symbols-outlined">add</span>
                    <span className="text-[10px] font-bold uppercase">More</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Settings & Account Column */}
            <div className="md:col-span-2 space-y-8">
              {/* Notifications */}
              <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-lg dark:shadow-xl border border-slate-200 dark:border-slate-800 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary dark:text-primary">notifications_active</span>
                  <h3 className="font-headline text-xl font-bold text-on-surface dark:text-white">Notifications</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700/50">
                    <div>
                      <p className="font-semibold text-on-surface dark:text-white">Push Notifications</p>
                      <p className="text-sm text-on-surface-variant dark:text-slate-400">Instant alerts on your desktop and mobile</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notifications.push}
                        onChange={() => setNotifications(prev => ({ ...prev, push: !prev.push }))}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary dark:peer-checked:bg-primary-600"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700/50">
                    <div>
                      <p className="font-semibold text-on-surface dark:text-white">Email Updates</p>
                      <p className="text-sm text-on-surface-variant dark:text-slate-400">Daily digest and direct mentions</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notifications.email}
                        onChange={() => setNotifications(prev => ({ ...prev, email: !prev.email }))}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary dark:peer-checked:bg-primary-600"></div>
                    </label>
                  </div>
                </div>
              </div>

              {/* Privacy Section */}
              <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-lg dark:shadow-xl border border-slate-200 dark:border-slate-800 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary dark:text-primary">verified_user</span>
                  <h3 className="font-headline text-xl font-bold text-on-surface dark:text-white">Privacy & Security</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-500 ml-1">Profile Visibility</label>
                    <div className="relative">
                      <select
                        value={privacy.visibility}
                        onChange={(e) => setPrivacy(prev => ({ ...prev, visibility: e.target.value }))}
                        className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-on-surface dark:text-white rounded-2xl py-3.5 px-4 focus:ring-2 focus:ring-primary appearance-none font-medium"
                      >
                        <option>Everyone</option>
                        <option>Contacts Only</option>
                        <option>Nobody</option>
                      </select>
                      <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">expand_more</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-500 ml-1">Read Receipts</label>
                    <div className="relative">
                      <select
                        value={privacy.readReceipts}
                        onChange={(e) => setPrivacy(prev => ({ ...prev, readReceipts: e.target.value }))}
                        className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-on-surface dark:text-white rounded-2xl py-3.5 px-4 focus:ring-2 focus:ring-primary appearance-none font-medium"
                      >
                        <option>Enabled</option>
                        <option>Disabled</option>
                      </select>
                      <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">expand_more</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Account Management */}
              <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-lg dark:shadow-xl border border-slate-200 dark:border-slate-800 space-y-6">
                <h3 className="font-headline text-xl font-bold text-on-surface dark:text-white">Account Management</h3>
                <div className="flex flex-wrap gap-4">
                  <button className="bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-on-surface dark:text-white font-semibold py-3 px-6 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center gap-2 transition-all">
                    <span className="material-symbols-outlined">lock_reset</span>
                    Change Password
                  </button>
                  <button className="bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-on-surface dark:text-white font-semibold py-3 px-6 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center gap-2 transition-all">
                    <span className="material-symbols-outlined">logout</span>
                    Logout
                  </button>
                  <button className="bg-red-950 dark:bg-red-950 hover:bg-red-800 dark:hover:bg-red-900 text-red-300 dark:text-red-300 hover:text-white font-bold py-3 px-6 rounded-2xl flex items-center gap-2 transition-all ml-auto border border-red-900/50 dark:border-red-900/50">
                    <span className="material-symbols-outlined">delete</span>
                    Delete Account
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserProfile;
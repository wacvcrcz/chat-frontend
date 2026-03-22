import { useState } from 'react';

const Login = ({ onLogin, isDarkMode, onToggleDarkMode }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    username: '',
    remember: false
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin();
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 sm:p-24 bg-surface-50 dark:bg-surface overflow-x-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute top-[60%] -right-[5%] w-[35%] h-[35%] bg-primary/5 rounded-full blur-[100px]"></div>
      </div>

      <div className="w-full max-w-[480px] z-10">
        {/* Logo & Title */}
        <div className="mb-12 flex flex-col items-center">
          <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 mb-6 dark:shadow-black/20">
            <span className="material-symbols-outlined text-on-primary text-4xl" style={{ fontVariationSettings: 'FILL 1' }}>
              fluid
            </span>
          </div>
          <h1 className="font-headline font-extrabold text-3xl tracking-tight text-on-surface dark:text-white mb-2">
            Atelier Chat
          </h1>
          <p className="text-on-surface-variant dark:text-slate-400 font-medium text-sm">
            Where professional collaboration meets editorial craft.
          </p>
        </div>

        {/* Login Card */}
        <div className="glass-panel rounded-[2rem] p-2 shadow-[0_12px_32px_-4px_rgba(57,86,125,0.08)] dark:shadow-[0_12px_32px_-4px_rgba(0,0,0,0.3)] border border-white/20 dark:border-white/5">
          {/* Toggle */}
          <div className="flex p-1 mb-6 bg-surface-container-low dark:bg-surface-800/50 rounded-[1.5rem]">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-3 text-sm font-semibold rounded-[1.25rem] transition-all duration-300 ${
                isLogin
                  ? 'bg-surface-container-high dark:bg-surface-800 shadow-sm text-primary'
                  : 'text-on-surface-variant dark:text-slate-400 hover:text-on-surface dark:hover:text-white'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-3 text-sm font-semibold rounded-[1.25rem] transition-all duration-300 ${
                !isLogin
                  ? 'bg-surface-container-high dark:bg-surface-800 shadow-sm text-primary'
                  : 'text-on-surface-variant dark:text-slate-400 hover:text-on-surface dark:hover:text-white'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Form */}
          <div className="px-8 pb-10 pt-2">
            <form onSubmit={handleSubmit} className="space-y-5">
              {!isLogin && (
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant dark:text-slate-500 uppercase tracking-widest mb-2 ml-4">
                    Username
                  </label>
                  <div className="relative group">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant dark:text-slate-500 group-focus-within:text-primary transition-colors">
                      person
                    </span>
                    <input
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      placeholder="atelier_user"
                      className="w-full pl-12 pr-4 py-4 bg-surface-container-low dark:bg-surface-900/30 border-none rounded-full focus:ring-2 focus:ring-primary/50 text-on-surface dark:text-white placeholder:text-outline/50 dark:placeholder:text-slate-500 transition-all outline-none"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-on-surface-variant dark:text-slate-500 uppercase tracking-widest mb-2 ml-4">
                  Email Address
                </label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant dark:text-slate-500 group-focus-within:text-primary transition-colors">
                    mail
                  </span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    className="w-full pl-12 pr-4 py-4 bg-surface-container-low dark:bg-surface-900/30 border-none rounded-full focus:ring-2 focus:ring-primary/50 text-on-surface dark:text-white placeholder:text-outline/50 dark:placeholder:text-slate-500 transition-all outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2 ml-4 mr-4">
                  <label className="block text-xs font-bold text-on-surface-variant dark:text-slate-500 uppercase tracking-widest">
                    Password
                  </label>
                  <a className="text-[11px] font-bold text-primary hover:underline uppercase tracking-tighter" href="#">
                    Forgot?
                  </a>
                </div>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant dark:text-slate-500 group-focus-within:text-primary transition-colors">
                    lock
                  </span>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-12 py-4 bg-surface-container-low dark:bg-surface-900/30 border-none rounded-full focus:ring-2 focus:ring-primary/50 text-on-surface dark:text-white placeholder:text-outline/50 dark:placeholder:text-slate-500 transition-all outline-none"
                    required
                  />
                  <button
                    type="button"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant dark:text-slate-500 hover:text-on-surface dark:hover:text-white transition-colors"
                  >
                    <span className="material-symbols-outlined">visibility</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3 py-2 ml-2">
                <input
                  type="checkbox"
                  id="remember"
                  name="remember"
                  checked={formData.remember}
                  onChange={handleChange}
                  className="w-5 h-5 rounded-md border-outline-variant text-primary focus:ring-primary/50 dark:bg-surface-900/30"
                />
                <label htmlFor="remember" className="text-sm text-on-surface-variant dark:text-slate-400 font-medium select-none">
                  Keep me signed in
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-br from-primary to-primary-600 py-4 rounded-full text-white font-bold text-md shadow-lg shadow-primary/20 dark:shadow-black/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                {isLogin ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            <div className="relative my-10 text-center">
              <div aria-hidden="true" className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-outline-variant/30 dark:border-slate-700"></div>
              </div>
              <span className="relative px-4 bg-white dark:bg-[#1e293b] text-[10px] font-extrabold text-outline dark:text-slate-500 uppercase tracking-widest">
                Or continue with
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-3 py-3.5 px-4 bg-surface-container-low dark:bg-surface-900/30 hover:bg-surface-container-high dark:hover:bg-surface-800/50 rounded-full transition-colors group">
                <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  alt="Google"
                  className="w-5 h-5"
                />
                <span className="text-sm font-semibold text-on-surface dark:text-white">Google</span>
              </button>
              <button className="flex items-center justify-center gap-3 py-3.5 px-4 bg-surface-container-low dark:bg-surface-900/30 hover:bg-surface-container-high dark:hover:bg-surface-800/50 rounded-full transition-colors group">
                <span className="material-symbols-outlined text-on-surface dark:text-white group-hover:scale-110 transition-transform">
                  terminal
                </span>
                <span className="text-sm font-semibold text-on-surface dark:text-white">GitHub</span>
              </button>
            </div>
          </div>
        </div>

        {/* Dark Mode Toggle & Footer */}
        <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-4 px-4">
          <div className="flex gap-6">
            <a className="text-[11px] font-bold text-on-surface-variant dark:text-slate-500 hover:text-primary dark:hover:text-primary transition-colors uppercase tracking-widest" href="#">
              Privacy Policy
            </a>
            <a className="text-[11px] font-bold text-on-surface-variant dark:text-slate-500 hover:text-primary dark:hover:text-primary transition-colors uppercase tracking-widest" href="#">
              Terms
            </a>
          </div>
          <p className="text-[11px] font-medium text-outline dark:text-slate-600">© 2024 Atelier Workspace Inc.</p>
        </div>
      </div>

      {/* System Status */}
      <div className="fixed bottom-12 right-12 hidden lg:block z-20">
        <div className="bg-surface-container-lowest/80 dark:bg-slate-900/80 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/10 dark:border-slate-700 max-w-[240px]">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-2 h-2 rounded-full bg-tertiary"></div>
            <span className="text-xs font-bold text-on-surface dark:text-white uppercase tracking-tighter">System Status</span>
          </div>
          <p className="text-[11px] text-on-surface-variant dark:text-slate-400 leading-relaxed">
            All messaging nodes are currently operational and encrypted.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
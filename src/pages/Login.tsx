import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Login: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="bg-background font-body text-on-surface min-h-screen flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 medical-pattern pointer-events-none"></div>

      <main className="flex-grow flex items-center justify-center p-6 relative z-10">
        <div className="w-full max-w-[450px]">
          <div className="bg-surface-container-lowest p-10 rounded-lg shadow-sm border border-outline-variant/10">
            <div className="flex flex-col items-center mb-10">
              <div className="w-16 h-16 bg-primary-container rounded-full flex items-center justify-center mb-4 shadow-sm">
                <span className="material-symbols-outlined text-on-primary text-3xl">stethoscope</span>
              </div>
              <h1 className="font-headline text-2xl font-bold tracking-tighter text-primary">Clinical Clarity</h1>
              <p className="text-on-surface-variant text-sm font-medium mt-1">NCLEX XAV Technology</p>
            </div>

            <form action="#" method="POST" className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-secondary ml-1">Email Address</label>
                <div className="relative">
                  <input type="email" id="email" name="email" placeholder="nurse.smith@clinic.edu" className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary/20 rounded-md py-4 px-4 text-on-surface placeholder:text-outline transition-all" />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wider text-secondary">Password</label>
                  <a href="#" className="text-xs font-medium text-primary hover:underline">Forgot?</a>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    placeholder="••••••••"
                    className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary/20 rounded-md py-4 pl-4 pr-12 text-on-surface placeholder:text-outline transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded p-1 flex items-center justify-center transition-colors"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    title={showPassword ? "Hide password" : "Show password"}
                  >
                    <span className="material-symbols-outlined text-xl" aria-hidden="true">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="flex items-center px-1">
                <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 rounded border-outline-variant text-primary focus:ring-primary/20 bg-surface-container-low" />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-on-surface-variant font-medium">Remember Me</label>
              </div>

              <Link to="/dashboard" className="w-full bg-primary-container text-on-primary py-4 rounded-full font-bold text-sm tracking-wide shadow-lg shadow-primary-container/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2">
                <span>Login</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </Link>
            </form>

            <div className="relative my-10">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-outline-variant/30"></div>
              </div>
              <div className="relative flex justify-center text-xs font-semibold uppercase tracking-widest text-outline">
                <span className="bg-surface-container-lowest px-4">Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-surface-container text-on-secondary-container font-semibold text-sm hover:bg-surface-container-high transition-colors">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7IQ7anV0YBm7LGzOXRMobhCnMulVCwK_8dhduOjPdD2u7cBiC-4lU-P8efO17qptJoVt5JbtFslexUWMwUT0-QSc1xL-J2K8z6ZElnK83EobHOYUo9uBqAOGRael5IafoBW67S9k7p5tmCpAUiDGSM43IjQZYEMfJAQGxGvta67E7d2Hz00Mkp7MIR69GgrdTR72fbHe7rHR1EQk2aEPgFI_oirlVvX-3mZPJGMT8iqT-dfJB1qKex2cBt1eiCKY8i2pe788GXCfx" alt="" data-alt="Official Google logo with vibrant red, yellow, green and blue segments in a clean minimalist vector style" className="w-5 h-5" />
                <span>Google</span>
              </button>
              <button className="flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-surface-container text-on-secondary-container font-semibold text-sm hover:bg-surface-container-high transition-colors">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmxMDZrn5fYwOZKxIi7-9M5uqFFUhGPhgYeffO5Uge7cybcIK-Rm9LLhhJGfNFk7jE0WkTF3omooBgRP0ii9YTijEMtNkklIxoh9BI3ieVs7dL5WK3XmEXjPBkahcqCgZrqqTeoJPIe03TEumQ6Q1NBdCo3cJF-ofkqIbU3NN5BLICnZSZ3u1BldQoIoF3obnB18rITif7iEKG-98r_dHRYdNPX2OynrZVbUwZYFLONI1kCnJNObxle82SSA6J4XA0sZZYYZJ49pwU" alt="" data-alt="Official Facebook logo f mark in a circle with classic brand blue and white color palette" className="w-5 h-5" />
                <span>Facebook</span>
              </button>
            </div>

            <div className="mt-10 text-center">
              <p className="text-sm text-on-surface-variant font-medium">
                Don't have an account?
                <a href="#" className="text-primary font-bold hover:underline ml-1">Register</a>
              </p>
            </div>
          </div>

          <div className="mt-8 flex justify-center gap-6">
            <span className="flex items-center gap-1.5 text-xs text-secondary font-semibold">
              <span className="material-symbols-outlined text-[16px]">verified_user</span>
              HIPAA Compliant
            </span>
            <span className="flex items-center gap-1.5 text-xs text-secondary font-semibold">
              <span className="material-symbols-outlined text-[16px]">lock</span>
              256-bit Encryption
            </span>
          </div>
        </div>
      </main>

      <footer className="w-full py-12 bg-slate-50 dark:bg-slate-950">
        <div className="flex flex-col md:flex-row justify-between items-center px-8 gap-4 max-w-7xl mx-auto font-inter text-xs font-medium text-slate-600 dark:text-slate-400">
          <div className="text-lg font-bold text-slate-800 dark:text-slate-200">Clinical Clarity</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-blue-700 dark:hover:text-blue-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-700 dark:hover:text-blue-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-blue-700 dark:hover:text-blue-300 transition-colors">Institutional Access</a>
            <a href="#" className="hover:text-blue-700 dark:hover:text-blue-300 transition-colors">Contact Support</a>
          </div>
          <div className="opacity-90">© 2024 Clinical Clarity Medical Licensure Prep. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
};

export default Login;

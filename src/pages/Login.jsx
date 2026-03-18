import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Hexagon, ShieldCheck } from 'lucide-react';
import { authService } from '../core/services/authService';
import { loginSuccess } from '../store/slices/authSlice';
import Input from '../shared/components/Input';
import Button from '../shared/components/Button';
import { ROUTES } from '../shared/utils/constants';

const QUICK_LOGINS = [
  { label: 'Founder',            email: 'founder@ivrox.com' },
  { label: 'Super Admin',        email: 'admin@ivrox.com' },
  { label: 'Telecaller',         email: 'telecaller@ivrox.com' },
  { label: 'Processing',         email: 'processing@ivrox.com' },
  { label: 'University',         email: 'university@ivrox.com' },
  { label: 'Finance',            email: 'finance@ivrox.com' },
  { label: 'Partner',            email: 'partner@ivrox.com' },
  { label: 'Teacher',            email: 'teacher@ivrox.com' },
  { label: 'Student',            email: 'student@ivrox.com' },
  { label: 'Consultant',         email: 'consultant@ivrox.com' },
];

export default function Login() {
  const { register, handleSubmit, formState: { errors }, setValue } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await authService.login(data.email, data.password);
      dispatch(loginSuccess(response));
      navigate(ROUTES.DASHBOARD, { replace: true });
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickLogin = async (email) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await authService.login(email, 'admin123');
      dispatch(loginSuccess(response));
      navigate(ROUTES.DASHBOARD, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-surface-50 font-inter">
      {/* Left Panel: Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-brand-900 justify-center items-center">
        <div className="absolute inset-0 z-0">
          <div className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] rounded-full bg-brand-600/30 blur-[120px] mix-blend-screen animate-pulse-slow"></div>
          <div className="absolute -bottom-[20%] -right-[10%] w-[80%] h-[80%] rounded-full bg-blue-600/30 blur-[120px] mix-blend-screen animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
        </div>
        
        <div className="relative z-10 max-w-lg p-12 glass-panel-dark rounded-3xl mx-8 shadow-2xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-blue-600 shadow-neon">
              <Hexagon className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white tracking-widest font-outfit uppercase">
              IVROX<span className="text-brand-400">OS</span>
            </h1>
          </div>
          <h2 className="text-4xl font-bold text-white mb-6 leading-tight font-outfit">
            Study Abroad CRM<br />& Job Portal ERP
          </h2>
          <p className="text-surface-300 text-lg mb-10 leading-relaxed">
            Complete enterprise solution for study abroad consultancy and international job placements. Manage students, partners, universities, applications, and finances — all in one place.
          </p>
          <div className="flex items-center gap-4 text-surface-400">
            <ShieldCheck className="h-5 w-5 text-brand-400" />
            <span className="text-sm font-medium tracking-wide">10 Roles • 12 Modules • Role-Based Access</span>
          </div>
        </div>
      </div>

      {/* Right Panel: Login Form */}
      <div className="flex flex-1 flex-col justify-center px-6 py-12 lg:px-20 relative bg-white shadow-[-10px_0_30px_rgba(0,0,0,0.02)] z-10">
        <div className="mx-auto w-full max-w-md animate-fade-in">
          
          <div className="lg:hidden flex items-center gap-3 mb-10 justify-center">
            <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-blue-600 shadow-neon">
              <Hexagon className="h-5 w-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-surface-900 tracking-widest font-outfit uppercase">
              IVROX<span className="text-brand-500">OS</span>
            </h1>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold tracking-tight text-surface-900 font-outfit mb-2">
              Welcome back
            </h2>
            <p className="text-sm text-surface-500">
              Sign in with your credentials or use quick login below.
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
            <div className="space-y-4">
              <Input
                label="Email address"
                id="email"
                type="email"
                autoComplete="email"
                placeholder="admin@ivrox.com"
                {...register('email', { 
                  required: 'Email is required',
                  pattern: { value: /\S+@\S+\.\S+/, message: 'Valid email required' }
                })}
                error={errors.email}
              />

              <Input
                label="Password"
                id="password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                {...register('password', { 
                  required: 'Password is required',
                  minLength: { value: 6, message: 'Minimum 6 characters' }
                })}
                error={errors.password}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 rounded border-gray-300 text-brand-600 focus:ring-brand-600 transition" />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-surface-600">Remember me</label>
              </div>
              <div className="text-sm leading-6">
                <a href="#" className="font-semibold text-brand-600 hover:text-brand-500 transition">Forgot password?</a>
              </div>
            </div>

            {error && (
              <div className="rounded-xl bg-red-50 p-4 border border-red-100 animate-slide-up">
                <div className="flex">
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-red-800">{error}</h3>
                  </div>
                </div>
              </div>
            )}

            <Button type="submit" className="w-full flex justify-between items-center group shadow-md hover:shadow-lg" size="lg" isLoading={isLoading}>
              <span>{isLoading ? 'Authenticating...' : 'Sign In'}</span>
              {!isLoading && <ArrowRight className="h-5 w-5 text-white/80 group-hover:translate-x-1 transition-transform" />}
            </Button>
          </form>

          {/* Quick Login Buttons */}
          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-surface-200" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-3 text-surface-400 font-semibold tracking-widest">Quick Login (Demo)</span>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {QUICK_LOGINS.map(({ label, email }) => (
                <button
                  key={email}
                  onClick={() => handleQuickLogin(email)}
                  disabled={isLoading}
                  className="px-3 py-2 text-xs font-medium rounded-lg border border-surface-200 text-surface-600 
                    hover:bg-brand-50 hover:text-brand-700 hover:border-brand-200 
                    transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-surface-400">
            All demo accounts use password: <code className="bg-surface-100 px-1.5 py-0.5 rounded text-surface-600 font-mono">admin123</code>
          </p>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import {
  User, Mail, Lock, Phone, ArrowRight, ArrowLeft,
  Leaf, Eye, EyeOff, CheckCircle2, Sparkles,
} from 'lucide-react';
import { UserRole } from '../types';

const registerSchema = z.object({
  full_name: z.string().min(2, 'Full name is required'),
  email:     z.string().email('Please enter a valid email address'),
  password:  z.string().min(6, 'Password must be at least 6 characters'),
  phone:     z.string().optional(),
  role:      z.enum(['admin', 'farmer', 'veterinarian', 'worker']),
});
type RegisterFormData = z.infer<typeof registerSchema>;

const ROLES: { value: UserRole; label: string; desc: string }[] = [
  { value: 'farmer',       label: 'Farmer / Owner',     desc: 'Full herd & financial access' },
  { value: 'admin',        label: 'System Admin',        desc: 'All permissions & user mgmt' },
  { value: 'veterinarian', label: 'Veterinarian',        desc: 'Health & medical records' },
  { value: 'worker',       label: 'Field Worker',        desc: 'Tasks & milk logging' },
];

const PERKS = [
  '14-day free trial, no credit card',
  'Import from existing spreadsheets',
  'RBAC access controls for your team',
  'Dedicated onboarding support',
];

export const Register: React.FC = () => {
  const navigate = useNavigate();
  const { register: registerAuth } = useAuth();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg]         = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>('farmer');

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: 'farmer' },
  });

  const onSubmit = async (data: RegisterFormData) => {
    setIsSubmitting(true);
    setErrorMsg('');
    try {
      await registerAuth(data);
      navigate('/dashboard');
    } catch (err: any) {
      setErrorMsg(err.message || 'Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 relative overflow-hidden">

      {/* ── Full-bleed Light Ambient Website Backdrop ── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_12%_12%,rgba(20,184,166,0.10),transparent_60%),radial-gradient(ellipse_60%_60%_at_88%_82%,rgba(16,185,129,0.08),transparent_60%)]" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: 'linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="absolute -top-28 -left-24 w-[440px] h-[440px] bg-teal-400/15 rounded-full blur-[110px]" />
        <div className="absolute -bottom-24 right-10 w-[380px] h-[380px] bg-emerald-400/12 rounded-full blur-[110px]" />
      </div>

      {/* ── Top Website Header ── */}
      <header className="relative z-10 w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-[0_6px_18px_rgba(5,150,105,0.28)] group-hover:scale-105 transition-transform">
              <Leaf className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <span className="font-display font-black text-xl text-slate-900 tracking-tight">FarmEase</span>
              <p className="text-[10px] text-emerald-700 font-bold uppercase tracking-widest leading-none mt-0.5">
                Smart SaaS v2.0
              </p>
            </div>
          </Link>

          <nav className="flex items-center gap-2 sm:gap-5 text-xs font-semibold">
            <Link to="/" className="hidden sm:inline-flex items-center gap-1.5 text-slate-600 hover:text-emerald-700 transition-colors">
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Website
            </Link>
            <Link to="/about" className="hidden md:inline-block text-slate-600 hover:text-emerald-700 transition-colors">
              About
            </Link>
            <Link to="/contact" className="hidden md:inline-block text-slate-600 hover:text-emerald-700 transition-colors">
              Contact
            </Link>
            <Link
              to="/login"
              className="px-4 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 font-semibold transition-all"
            >
              Sign In
            </Link>
          </nav>
        </div>
      </header>

      {/* ── Main Centered Website Grid ── */}
      <main className="relative z-10 flex-1 flex items-center py-8 sm:py-12 px-5 sm:px-8">
        <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">

          {/* ── Left Branding & Trial Showcase ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex lg:col-span-6 flex-col gap-7 pr-2"
          >
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold tracking-wide shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              Quick Onboarding • Under 5 Minutes
            </div>

            <div>
              <h1 className="font-display font-black text-4xl xl:text-[2.85rem] text-slate-900 leading-[1.12] tracking-tight">
                Start Your Free{' '}
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-emerald-600 to-emerald-500 mt-1">
                  Farm Dashboard
                </span>
              </h1>
              <p className="text-slate-600 text-base mt-4 leading-relaxed max-w-lg">
                Set up your complete cattle management system in under 5 minutes. Designed for modern dairy farms, vets, and field teams.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg">
              {PERKS.map((p, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-2xl bg-white/90 border border-slate-200/90 shadow-sm flex items-center gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span className="text-xs font-semibold text-slate-700 leading-snug">{p}</span>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-2xl bg-white/90 border border-slate-200/90 shadow-sm backdrop-blur-sm space-y-3.5 max-w-lg">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">14-Day Free Trial Includes</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {['All Modules Unlocked', 'Unlimited Cattle Records', 'QR Ear Tag Generator', 'CSV & Print Exports'].map((f) => (
                  <div key={f} className="text-xs font-medium text-slate-600 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                    {f}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ── Right Elevated Registration Card ── */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 w-full max-w-[480px] mx-auto lg:ml-auto"
          >
            <div className="relative rounded-3xl bg-white/95 backdrop-blur-2xl border border-slate-200/90 p-6 sm:p-8 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.12)]">
              <div className="absolute inset-x-10 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-emerald-500/70 to-transparent" />

              <div className="space-y-5">
                <div>
                  <h2 className="font-display font-black text-2xl sm:text-3xl text-slate-900 tracking-tight">Create your account</h2>
                  <p className="text-sm text-slate-500 mt-1">Start your 14-day free trial today</p>
                </div>

                {/* Role picker */}
                <div>
                  <p className="text-[11px] uppercase font-bold tracking-widest text-slate-500 mb-2">Select your role</p>
                  <div className="grid grid-cols-2 gap-2.5">
                    {ROLES.map((r) => {
                      const isSelected = selectedRole === r.value;
                      return (
                        <button
                          key={r.value}
                          type="button"
                          onClick={() => { setSelectedRole(r.value); setValue('role', r.value); }}
                          className={`p-3 rounded-xl border text-left transition-all duration-200 ${
                            isSelected
                              ? 'bg-emerald-50 border-emerald-500 shadow-sm'
                              : 'bg-slate-50/80 border-slate-200 hover:border-slate-300 hover:bg-slate-100/80'
                          }`}
                        >
                          <div className={`text-xs font-bold ${isSelected ? 'text-emerald-900' : 'text-slate-800'}`}>{r.label}</div>
                          <div className="text-[11px] text-slate-500 mt-0.5">{r.desc}</div>
                        </button>
                      );
                    })}
                  </div>
                  <input type="hidden" {...register('role')} value={selectedRole} />
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                    {errorMsg}
                  </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        {...register('full_name')}
                        type="text"
                        placeholder="Dr. Sarah Jenkins"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-600 transition-all"
                      />
                    </div>
                    {errors.full_name && <p className="text-[11px] text-rose-600 mt-1">{errors.full_name.message}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        {...register('email')}
                        type="email"
                        placeholder="name@farm.com"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-600 transition-all"
                      />
                    </div>
                    {errors.email && <p className="text-[11px] text-rose-600 mt-1">{errors.email.message}</p>}
                  </div>

                  {/* Phone & Password row on desktop */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Phone <span className="text-slate-400 font-normal">(optional)</span>
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          {...register('phone')}
                          type="text"
                          placeholder="+91 98765 43210"
                          className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-600 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Password</label>
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          {...register('password')}
                          type={showPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-600 transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {errors.password && <p className="text-[11px] text-rose-600 mt-1">{errors.password.message}</p>}
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm shadow-[0_8px_22px_rgba(5,150,105,0.28)] hover:shadow-[0_12px_28px_rgba(5,150,105,0.38)] transition-all disabled:opacity-60 disabled:cursor-not-allowed mt-1"
                  >
                    {isSubmitting ? (
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        Create Farm Account
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </>
                    )}
                  </button>
                </form>

                <div className="pt-3 border-t border-slate-100 space-y-2 text-center">
                  <p className="text-xs text-slate-500">
                    Already have an account?{' '}
                    <Link to="/login" className="font-bold text-emerald-700 hover:text-emerald-600 transition-colors">
                      Sign in →
                    </Link>
                  </p>
                  <p className="text-[11px] text-slate-500">
                    By registering, you agree to our{' '}
                    <Link to="/terms" className="text-slate-600 hover:text-slate-900 underline-offset-2 hover:underline">Terms of Service</Link>
                    {' '}and{' '}
                    <Link to="/privacy" className="text-slate-600 hover:text-slate-900 underline-offset-2 hover:underline">Privacy Policy</Link>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </main>

      {/* ── Minimal Website Footer ── */}
      <footer className="relative z-10 w-full border-t border-slate-200/80 bg-white/70 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>© 2026 FarmEase — Smart Cattle &amp; Dairy Management Platform</span>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-slate-900 transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-slate-900 transition-colors">Terms</Link>
            <Link to="/contact" className="hover:text-slate-900 transition-colors">Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

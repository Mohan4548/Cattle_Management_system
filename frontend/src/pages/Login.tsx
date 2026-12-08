import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import {
  ShieldCheck, Mail, Lock, ArrowRight, ArrowLeft, Sparkles,
  Leaf, Beef, Milk, Stethoscope, Heart, Eye, EyeOff, Quote,
} from 'lucide-react';
import { UserRole } from '../types';

const loginSchema = z.object({
  email:    z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});
type LoginFormData = z.infer<typeof loginSchema>;

const DEMO_ROLES: { role: UserRole; name: string; email: string; icon: React.ElementType; color: string }[] = [
  { role: 'admin',        name: 'Admin',       email: 'admin@farmease.com',  icon: ShieldCheck, color: 'from-violet-500 to-purple-600' },
  { role: 'farmer',       name: 'Farmer',      email: 'farmer@farmease.com', icon: Leaf,        color: 'from-emerald-500 to-teal-600' },
  { role: 'veterinarian', name: 'Veterinarian',email: 'vet@farmease.com',    icon: Stethoscope, color: 'from-sky-500 to-blue-600' },
  { role: 'worker',       name: 'Worker',      email: 'worker@farmease.com', icon: Beef,        color: 'from-amber-500 to-orange-600' },
];

/* ── Feature cards for desktop showcase ── */
const PANEL_FEATURES = [
  { icon: Beef,        title: 'QR Herd Directory',      text: 'Digital ear tags & instant field lookup' },
  { icon: Milk,        title: 'Milk Yield Analytics',   text: 'Real-time morning & evening logs' },
  { icon: Stethoscope, title: 'Vet & Vitals Tracker',   text: 'Vaccination & clinical care alerts' },
  { icon: Heart,       title: '283-Day Calving Radar',  text: 'Gestation countdown & lineage' },
];

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [selectedRole, setSelectedRole] = useState<UserRole>('admin');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg]         = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: 'admin@farmease.com', password: 'password123' },
  });

  const handleRoleSelect = (role: UserRole, email: string) => {
    setSelectedRole(role);
    setValue('email', email);
  };

  const onSubmit = async (data: LoginFormData) => {
    setIsSubmitting(true);
    setErrorMsg('');
    try {
      await login(data.email, data.password, selectedRole);
      navigate('/dashboard');
    } catch (err: any) {
      setErrorMsg(err.message || 'Login failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 relative overflow-hidden">

      {/* ── Full-bleed Light Ambient Website Backdrop ── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_12%_12%,rgba(16,185,129,0.10),transparent_60%),radial-gradient(ellipse_60%_60%_at_88%_82%,rgba(13,148,136,0.08),transparent_60%)]" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: 'linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="absolute -top-28 -left-24 w-[460px] h-[460px] bg-emerald-400/15 rounded-full blur-[110px]" />
        <div className="absolute -bottom-24 right-10 w-[380px] h-[380px] bg-teal-400/12 rounded-full blur-[110px]" />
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
              to="/register"
              className="px-4 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 font-semibold transition-all"
            >
              Register Farm
            </Link>
          </nav>
        </div>
      </header>

      {/* ── Main Centered Website Grid ── */}
      <main className="relative z-10 flex-1 flex items-center py-8 sm:py-12 px-5 sm:px-8">
        <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">

          {/* ── Left Brand & Value Showcase ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex lg:col-span-7 flex-col gap-7 pr-2"
          >
            {/* Pill badge */}
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold tracking-wide shadow-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Enterprise Dairy &amp; Livestock Operations
            </div>

            {/* Headline & Subtitle */}
            <div>
              <h1 className="font-display font-black text-4xl xl:text-[2.85rem] text-slate-900 leading-[1.12] tracking-tight">
                Smart Cattle &amp; Dairy{' '}
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-500 mt-1">
                  Management Platform
                </span>
              </h1>
              <p className="text-slate-600 text-base mt-4 leading-relaxed max-w-xl">
                Monitor your herd, track daily milk yields, manage veterinary health records, and grow your farm&apos;s profitability from one unified dashboard.
              </p>
            </div>

            {/* 2x2 Feature Cards Grid */}
            <div className="grid grid-cols-2 gap-3.5 max-w-xl">
              {PANEL_FEATURES.map((f, i) => {
                const Icon = f.icon;
                return (
                  <div
                    key={i}
                    className="p-4 rounded-2xl bg-white/90 border border-slate-200/90 hover:border-emerald-300 shadow-sm hover:shadow-md transition-all backdrop-blur-sm flex items-start gap-3.5"
                  >
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-emerald-700" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-900 leading-snug">{f.title}</div>
                      <div className="text-xs text-slate-500 mt-0.5 leading-snug">{f.text}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Stats & Testimonial Row */}
            <div className="flex flex-col gap-4 max-w-xl">
              <div className="grid grid-cols-3 divide-x divide-slate-200 rounded-2xl bg-white/90 border border-slate-200/90 shadow-sm py-4 px-2">
                {[['340+', 'Active Farms'], ['12K+', 'Tracked Cattle'], ['98%', 'Platform Uptime']].map(([val, label]) => (
                  <div key={label} className="text-center px-3">
                    <div className="font-display font-black text-2xl text-slate-900 tracking-tight">{val}</div>
                    <div className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider mt-0.5">{label}</div>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-white/90 border border-slate-200/90 shadow-sm backdrop-blur-sm flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center text-xs font-bold text-emerald-800 shrink-0">
                  RP
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-600 italic leading-relaxed flex items-start gap-1.5">
                    <Quote className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>&ldquo;FarmEase increased our milk revenue by 22% in the first quarter by identifying underperforming cattle early.&rdquo;</span>
                  </p>
                  <p className="text-[11px] text-emerald-700 font-bold mt-1.5">— Rajan Pillai, Green Valley Farm</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Right Elevated Sign-In Card ── */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 w-full max-w-[460px] mx-auto lg:ml-auto"
          >
            <div className="relative rounded-3xl bg-white/95 backdrop-blur-2xl border border-slate-200/90 p-6 sm:p-8 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.12)]">
              {/* Top subtle accent glow */}
              <div className="absolute inset-x-10 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-emerald-500/70 to-transparent" />

              <div className="space-y-6">
                {/* Heading */}
                <div>
                  <h2 className="font-display font-black text-2xl sm:text-3xl text-slate-900 tracking-tight">Welcome back</h2>
                  <p className="text-sm text-slate-500 mt-1">Sign in to your farm dashboard</p>
                </div>

                {/* Demo role selector */}
                <div className="space-y-2.5">
                  <p className="text-[11px] uppercase font-bold tracking-widest text-slate-500 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600" /> Quick Demo Access
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    {DEMO_ROLES.map((r) => {
                      const Icon = r.icon;
                      const isSelected = selectedRole === r.role;
                      return (
                        <button
                          key={r.role}
                          type="button"
                          onClick={() => handleRoleSelect(r.role, r.email)}
                          className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all duration-200 ${
                            isSelected
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-900 shadow-sm'
                              : 'bg-slate-50/80 border-slate-200 text-slate-700 hover:text-slate-900 hover:border-slate-300 hover:bg-slate-100/80'
                          }`}
                        >
                          <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${r.color} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                            <Icon className="w-3.5 h-3.5 text-white" />
                          </div>
                          <span className="truncate">{r.name}</span>
                          {isSelected && <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 ml-auto shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Error */}
                {errorMsg && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                    {errorMsg}
                  </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        {...register('email')}
                        type="email"
                        placeholder="name@farmease.com"
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-600 transition-all"
                      />
                    </div>
                    {errors.email && <p className="text-[11px] text-rose-600 mt-1">{errors.email.message}</p>}
                  </div>

                  {/* Password */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-semibold text-slate-700">Password</label>
                      <Link to="/forgot-password" className="text-xs font-semibold text-emerald-700 hover:text-emerald-600 transition-colors">
                        Forgot password?
                      </Link>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        {...register('password')}
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        className="w-full pl-10 pr-10 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-600 transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {errors.password && <p className="text-[11px] text-rose-600 mt-1">{errors.password.message}</p>}
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm shadow-[0_8px_22px_rgba(5,150,105,0.28)] hover:shadow-[0_12px_28px_rgba(5,150,105,0.38)] transition-all disabled:opacity-60 disabled:cursor-not-allowed mt-2"
                  >
                    {isSubmitting ? (
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        Sign In to Dashboard
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </>
                    )}
                  </button>
                </form>

                {/* Register link */}
                <div className="pt-3 border-t border-slate-100 text-center text-xs text-slate-500">
                  Don&apos;t have an account?{' '}
                  <Link to="/register" className="font-bold text-emerald-700 hover:text-emerald-600 transition-colors">
                    Register your farm →
                  </Link>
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

'use client';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
  Eye,
  EyeOff,
  CheckCircle2,
  Zap,
  Shield,
  Users,
  Copy,
  Check,
  ArrowRight,
  Loader2,
} from 'lucide-react';
import AppLogo from '@/components/ui/AppLogo';

type Tab = 'login' | 'signup';
type Role = 'admin' | 'member';

interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

interface SignupFormData {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: Role;
  agreeToTerms: boolean;
}

const demoCredentials = [
  { role: 'Admin', email: 'arjun.mehta@acmecorp.io', password: 'TaskFlow#Admin1' },
  { role: 'Member', email: 'priya.sharma@acmecorp.io', password: 'TaskFlow#Member1' },
];

const features = [
  { icon: Zap, text: 'Create projects and assign tasks in seconds' },
  { icon: Users, text: 'Role-based access for Admins and Members' },
  { icon: Shield, text: 'Track progress with real-time dashboards' },
  { icon: CheckCircle2, text: 'Never miss a deadline with smart alerts' },
];

export default function AuthForm() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const loginForm = useForm<LoginFormData>({
    defaultValues: { email: '', password: '', rememberMe: false },
  });

  const signupForm = useForm<SignupFormData>({
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: 'member',
      agreeToTerms: false,
    },
  });

  const handleCopy = async (text: string, fieldId: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedField(fieldId);
    setTimeout(() => setCopiedField(null), 1500);
  };

  const autofillCredentials = (cred: (typeof demoCredentials)[0]) => {
    loginForm.setValue('email', cred.email);
    loginForm.setValue('password', cred.password);
    toast.success(`${cred.role} credentials filled — click Sign in`);
  };

  // Backend integration point: POST /api/auth/login
  const onLogin = async (data: LoginFormData) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    if (
      (data.email === demoCredentials[0].email && data.password === demoCredentials[0].password) ||
      (data.email === demoCredentials[1].email && data.password === demoCredentials[1].password)
    ) {
      toast.success('Signed in successfully — welcome back!');
      setTimeout(() => router.push('/dashboard'), 600);
    } else {
      toast.error('Invalid credentials — use the demo accounts below to sign in');
      loginForm.setError('email', { message: ' ' });
      loginForm.setError('password', {
        message: 'Invalid credentials — use the demo accounts below to sign in',
      });
    }
    setIsLoading(false);
  };

  // Backend integration point: POST /api/auth/signup
  const onSignup = async (data: SignupFormData) => {
    if (data.password !== data.confirmPassword) {
      signupForm.setError('confirmPassword', { message: 'Passwords do not match' });
      return;
    }
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    toast.success('Account created — welcome to TaskFlow!');
    setTimeout(() => router.push('/dashboard'), 600);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left brand panel */}
      <div className="hidden lg:flex lg:w-[52%] xl:w-[55%] bg-gradient-to-br from-[#3D4ED4] via-[#5B6AF0] to-[#7B87F7] relative overflow-hidden flex-col justify-between p-10">
        {/* Decorative blobs */}
        <div className="absolute top-[-80px] right-[-80px] w-72 h-72 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute bottom-[-60px] left-[-60px] w-64 h-64 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-white/3 blur-[80px]" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <AppLogo size={36} />
          <span className="text-white font-bold text-xl tracking-tight">TaskFlow</span>
        </div>

        {/* Hero content */}
        <div className="relative z-10 flex-1 flex flex-col justify-center max-w-sm">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full text-white/90 text-[12px] font-medium mb-6 w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Now with AI-powered task suggestions
          </div>
          <h1 className="text-3xl font-bold text-white leading-tight mb-3">
            Ship projects
            <br />
            without the chaos
          </h1>
          <p className="text-white/70 text-[14px] leading-relaxed mb-8">
            TaskFlow gives your team one place to plan, assign, and track every piece of work — from
            first idea to final delivery.
          </p>

          <div className="space-y-3.5">
            {features.map((f, i) => (
              <div key={`feature-${i}`} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center flex-shrink-0">
                  <f.icon size={14} className="text-white" />
                </div>
                <span className="text-white/80 text-[13.5px]">{f.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Social proof */}
        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {['NK', 'PS', 'JW', 'AR'].map((initials) => (
                <div
                  key={`avatar-${initials}`}
                  className="w-7 h-7 rounded-full bg-white/20 border-2 border-white/30 flex items-center justify-center"
                >
                  <span className="text-white text-[9px] font-semibold">{initials}</span>
                </div>
              ))}
            </div>
            <p className="text-white/70 text-[12px]">
              <span className="text-white font-semibold">2,400+ teams</span> already ship faster
            </p>
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-10 bg-white overflow-y-auto">
        <div className="w-full max-w-[380px]">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <AppLogo size={28} />
            <span className="font-bold text-slate-800 text-lg">TaskFlow</span>
          </div>

          {/* Tabs */}
          <div className="flex bg-slate-100 p-1 rounded-lg mb-6">
            {(['login', 'signup'] as Tab[]).map((t) => (
              <button
                key={`tab-${t}`}
                onClick={() => setTab(t)}
                className={`
                  flex-1 py-2 text-[13px] font-medium rounded-md transition-all duration-150
                  ${tab === t ? 'bg-white text-slate-800 shadow-card' : 'text-slate-500 hover:text-slate-700'}
                `}
              >
                {t === 'login' ? 'Sign in' : 'Create account'}
              </button>
            ))}
          </div>

          {/* Login form */}
          {tab === 'login' && (
            <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-4 fade-in">
              <div>
                <h2 className="text-xl font-semibold text-slate-800 mb-0.5">Welcome back</h2>
                <p className="text-[13px] text-slate-500">Sign in to your TaskFlow workspace</p>
              </div>

              <div className="space-y-3.5 pt-2">
                <div>
                  <label
                    htmlFor="login-email"
                    className="block text-[12.5px] font-medium text-slate-700 mb-1"
                  >
                    Work email
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    {...loginForm.register('email', {
                      required: 'Email is required',
                      pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address' },
                    })}
                    className={`
                      w-full px-3 py-2.5 text-[13.5px] rounded-lg border transition-colors
                      focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400
                      ${loginForm.formState.errors.email ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-white hover:border-slate-300'}
                    `}
                  />
                  {loginForm.formState.errors.email?.message &&
                    loginForm.formState.errors.email.message.trim() && (
                      <p className="mt-1 text-[11.5px] text-red-500">
                        {loginForm.formState.errors.email.message}
                      </p>
                    )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label
                      htmlFor="login-password"
                      className="block text-[12.5px] font-medium text-slate-700"
                    >
                      Password
                    </label>
                    <button
                      type="button"
                      className="text-[11.5px] text-primary-500 hover:text-primary-600 font-medium"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      placeholder="••••••••"
                      {...loginForm.register('password', {
                        required: 'Password is required',
                        minLength: { value: 6, message: 'Password must be at least 6 characters' },
                      })}
                      className={`
                        w-full px-3 py-2.5 pr-10 text-[13.5px] rounded-lg border transition-colors
                        focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400
                        ${loginForm.formState.errors.password ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-white hover:border-slate-300'}
                      `}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((p) => !p)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                  {loginForm.formState.errors.password && (
                    <p className="mt-1 text-[11.5px] text-red-500">
                      {loginForm.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <input
                    id="remember-me"
                    type="checkbox"
                    {...loginForm.register('rememberMe')}
                    className="w-3.5 h-3.5 rounded border-slate-300 text-primary-500 focus:ring-primary-500/30"
                  />
                  <label
                    htmlFor="remember-me"
                    className="text-[12.5px] text-slate-600 cursor-pointer"
                  >
                    Keep me signed in for 30 days
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-primary-500 hover:bg-primary-600 disabled:opacity-70 text-white text-[13.5px] font-semibold rounded-lg transition-all duration-150 active:scale-[0.98] shadow-primary"
              >
                {isLoading ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <>
                    Sign in <ArrowRight size={14} />
                  </>
                )}
              </button>

              {/* Demo credentials */}
              <DemoCredentialsBox
                credentials={demoCredentials}
                onAutofill={autofillCredentials}
                onCopy={handleCopy}
                copiedField={copiedField}
              />
            </form>
          )}

          {/* Signup form */}
          {tab === 'signup' && (
            <form onSubmit={signupForm.handleSubmit(onSignup)} className="space-y-4 fade-in">
              <div>
                <h2 className="text-xl font-semibold text-slate-800 mb-0.5">Create your account</h2>
                <p className="text-[13px] text-slate-500">
                  Start managing projects in under 2 minutes
                </p>
              </div>

              <div className="space-y-3.5 pt-2">
                <div>
                  <label
                    htmlFor="full-name"
                    className="block text-[12.5px] font-medium text-slate-700 mb-1"
                  >
                    Full name
                  </label>
                  <input
                    id="full-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Priya Sharma"
                    {...signupForm.register('fullName', {
                      required: 'Full name is required',
                      minLength: { value: 2, message: 'Name must be at least 2 characters' },
                    })}
                    className={`
                      w-full px-3 py-2.5 text-[13.5px] rounded-lg border transition-colors
                      focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400
                      ${signupForm.formState.errors.fullName ? 'border-red-300 bg-red-50' : 'border-slate-200 hover:border-slate-300'}
                    `}
                  />
                  {signupForm.formState.errors.fullName && (
                    <p className="mt-1 text-[11.5px] text-red-500">
                      {signupForm.formState.errors.fullName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="signup-email"
                    className="block text-[12.5px] font-medium text-slate-700 mb-1"
                  >
                    Work email
                  </label>
                  <input
                    id="signup-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    {...signupForm.register('email', {
                      required: 'Email is required',
                      pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address' },
                    })}
                    className={`
                      w-full px-3 py-2.5 text-[13.5px] rounded-lg border transition-colors
                      focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400
                      ${signupForm.formState.errors.email ? 'border-red-300 bg-red-50' : 'border-slate-200 hover:border-slate-300'}
                    `}
                  />
                  {signupForm.formState.errors.email && (
                    <p className="mt-1 text-[11.5px] text-red-500">
                      {signupForm.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="signup-password"
                    className="block text-[12.5px] font-medium text-slate-700 mb-1"
                  >
                    Password
                  </label>
                  <p className="text-[11px] text-slate-400 mb-1">
                    Minimum 8 characters with at least one number
                  </p>
                  <div className="relative">
                    <input
                      id="signup-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      placeholder="Create a strong password"
                      {...signupForm.register('password', {
                        required: 'Password is required',
                        minLength: { value: 8, message: 'Password must be at least 8 characters' },
                        pattern: {
                          value: /(?=.*[0-9])/,
                          message: 'Password must include at least one number',
                        },
                      })}
                      className={`
                        w-full px-3 py-2.5 pr-10 text-[13.5px] rounded-lg border transition-colors
                        focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400
                        ${signupForm.formState.errors.password ? 'border-red-300 bg-red-50' : 'border-slate-200 hover:border-slate-300'}
                      `}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((p) => !p)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                  {signupForm.formState.errors.password && (
                    <p className="mt-1 text-[11.5px] text-red-500">
                      {signupForm.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="confirm-password"
                    className="block text-[12.5px] font-medium text-slate-700 mb-1"
                  >
                    Confirm password
                  </label>
                  <div className="relative">
                    <input
                      id="confirm-password"
                      type={showConfirmPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      placeholder="Re-enter your password"
                      {...signupForm.register('confirmPassword', {
                        required: 'Please confirm your password',
                      })}
                      className={`
                        w-full px-3 py-2.5 pr-10 text-[13.5px] rounded-lg border transition-colors
                        focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400
                        ${signupForm.formState.errors.confirmPassword ? 'border-red-300 bg-red-50' : 'border-slate-200 hover:border-slate-300'}
                      `}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((p) => !p)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                    >
                      {showConfirmPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                  {signupForm.formState.errors.confirmPassword && (
                    <p className="mt-1 text-[11.5px] text-red-500">
                      {signupForm.formState.errors.confirmPassword.message}
                    </p>
                  )}
                </div>

                {/* Role selector */}
                <div>
                  <label className="block text-[12.5px] font-medium text-slate-700 mb-1.5">
                    Your role in the workspace
                  </label>
                  <p className="text-[11px] text-slate-400 mb-2">
                    Admins can manage projects and members. Members can view and update assigned
                    tasks.
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {(['admin', 'member'] as Role[]).map((role) => {
                      const selected = signupForm.watch('role') === role;
                      return (
                        <button
                          key={`role-${role}`}
                          type="button"
                          onClick={() => signupForm.setValue('role', role)}
                          className={`
                            flex flex-col items-start p-3 rounded-lg border-2 transition-all duration-150 text-left
                            ${selected ? 'border-primary-400 bg-primary-50' : 'border-slate-200 hover:border-slate-300 bg-white'}
                          `}
                        >
                          <div
                            className={`flex items-center gap-1.5 mb-1 ${selected ? 'text-primary-600' : 'text-slate-600'}`}
                          >
                            {role === 'admin' ? <Shield size={13} /> : <Users size={13} />}
                            <span className="text-[12px] font-semibold capitalize">{role}</span>
                          </div>
                          <p
                            className={`text-[10.5px] leading-snug ${selected ? 'text-primary-500' : 'text-slate-400'}`}
                          >
                            {role === 'admin'
                              ? 'Full access & team management'
                              : 'Assigned task access'}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <input
                    id="agree-terms"
                    type="checkbox"
                    {...signupForm.register('agreeToTerms', {
                      required: 'You must agree to the terms to continue',
                    })}
                    className="w-3.5 h-3.5 mt-0.5 rounded border-slate-300 text-primary-500 focus:ring-primary-500/30"
                  />
                  <label
                    htmlFor="agree-terms"
                    className="text-[12px] text-slate-500 cursor-pointer leading-relaxed"
                  >
                    I agree to the{' '}
                    <span className="text-primary-500 hover:text-primary-600 font-medium cursor-pointer">
                      Terms of Service
                    </span>{' '}
                    and{' '}
                    <span className="text-primary-500 hover:text-primary-600 font-medium cursor-pointer">
                      Privacy Policy
                    </span>
                  </label>
                </div>
                {signupForm.formState.errors.agreeToTerms && (
                  <p className="text-[11.5px] text-red-500 -mt-2">
                    {signupForm.formState.errors.agreeToTerms.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-primary-500 hover:bg-primary-600 disabled:opacity-70 text-white text-[13.5px] font-semibold rounded-lg transition-all duration-150 active:scale-[0.98] shadow-primary"
              >
                {isLoading ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <>
                    Create account <ArrowRight size={14} />
                  </>
                )}
              </button>
            </form>
          )}

          <p className="text-center text-[12px] text-slate-400 mt-5">
            {tab === 'login' ? "Don't have an account?" : 'Already have an account?'}{' '}
            <button
              onClick={() => setTab(tab === 'login' ? 'signup' : 'login')}
              className="text-primary-500 hover:text-primary-600 font-medium"
            >
              {tab === 'login' ? 'Create one free' : 'Sign in instead'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

function DemoCredentialsBox({
  credentials,
  onAutofill,
  onCopy,
  copiedField,
}: {
  credentials: typeof demoCredentials;
  onAutofill: (cred: (typeof demoCredentials)[0]) => void;
  onCopy: (text: string, fieldId: string) => void;
  copiedField: string | null;
}) {
  return (
    <div className="mt-4 p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
      <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2.5">
        Demo accounts — click to autofill
      </p>
      <div className="space-y-2">
        {credentials.map((cred) => (
          <div
            key={`demo-${cred.role}`}
            className="flex items-center justify-between gap-2 bg-white border border-slate-100 rounded-md px-2.5 py-2"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-0.5">
                <span
                  className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${cred.role === 'Admin' ? 'bg-primary-50 text-primary-600' : 'bg-slate-100 text-slate-500'}`}
                >
                  {cred.role}
                </span>
              </div>
              <p className="text-[11px] font-mono text-slate-600 truncate">{cred.email}</p>
              <p className="text-[11px] font-mono text-slate-400">{cred.password}</p>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              <button
                type="button"
                onClick={() => onCopy(cred.email, `email-${cred.role}`)}
                className="p-1.5 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
                aria-label={`Copy ${cred.role} email`}
              >
                {copiedField === `email-${cred.role}` ? (
                  <Check size={11} className="text-green-500" />
                ) : (
                  <Copy size={11} />
                )}
              </button>
              <button
                type="button"
                onClick={() => onAutofill(cred)}
                className="px-2 py-1 bg-primary-500 hover:bg-primary-600 text-white text-[10px] font-semibold rounded transition-colors"
              >
                Use
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

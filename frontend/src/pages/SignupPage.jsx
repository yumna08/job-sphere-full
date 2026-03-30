import React, { useState } from "react";
import { Mail, Lock, Eye, EyeOff, LoaderCircle, UserRound, ShieldCheck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import signupIllustration from "../assets/signup.svg";
import { FaGoogle, FaGithub, FaLinkedinIn, FaApple } from "react-icons/fa";
import useAuthStore from "../store/useAuthStore";
import AuthLayout from "../components/AuthLayout";
import { mapZodErrors, signupSchema } from "../lib/authValidation";

const SignupPage = () => {
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', password: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const signup = useAuthStore((state) => state.signup);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const parsed = signupSchema.safeParse(formData);
    if (!parsed.success) {
      setFieldErrors(mapZodErrors(parsed.error));
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    const res = await signup({
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      email: formData.email.trim(),
      password: formData.password,
    });

    setIsSubmitting(false);

    if (res.success) {
      navigate('/');
    } else {
      setServerError(res.message);
    }
  };

  return (
    <AuthLayout
      reverse
      title="Create account"
      subtitle="Become a member and start your search."
      eyebrow="Start here"
      illustration={signupIllustration}
      illustrationAlt="Person creating a new account in JobSphere"
      footer={
        <p className="text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-[#0034D1] hover:underline">
            Log in
          </Link>
        </p>
      }
    >
      <form className="space-y-5" onSubmit={handleSubmit} noValidate>
        {serverError ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
            {serverError}
          </div>
        ) : null}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="firstName" className="mb-2 block text-sm font-semibold text-slate-800">
              First name
            </label>
            <div className="relative group">
              <UserRound className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#0034D1]" />
              <input
                id="firstName"
                name="firstName"
                type="text"
                autoComplete="given-name"
                placeholder="John"
                value={formData.firstName}
                onChange={(e) => setFormData((prev) => ({ ...prev, firstName: e.target.value }))}
                aria-invalid={Boolean(fieldErrors.firstName)}
                aria-describedby={fieldErrors.firstName ? 'firstName-error' : undefined}
                className={`w-full rounded-2xl border bg-slate-50 py-4 pl-12 pr-4 text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:bg-white focus:ring-4 focus:ring-[#0034D1]/10 ${fieldErrors.firstName ? 'border-rose-300 focus:border-rose-400' : 'border-slate-100 focus:border-[#0034D1]'}`}
              />
            </div>
            {fieldErrors.firstName ? <p id="firstName-error" className="mt-2 text-sm font-medium text-rose-600">{fieldErrors.firstName}</p> : null}
          </div>

          <div>
            <label htmlFor="lastName" className="mb-2 block text-sm font-semibold text-slate-800">
              Last name
            </label>
            <div className="relative group">
              <UserRound className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#0034D1]" />
              <input
                id="lastName"
                name="lastName"
                type="text"
                autoComplete="family-name"
                placeholder="Doe"
                value={formData.lastName}
                onChange={(e) => setFormData((prev) => ({ ...prev, lastName: e.target.value }))}
                aria-invalid={Boolean(fieldErrors.lastName)}
                aria-describedby={fieldErrors.lastName ? 'lastName-error' : undefined}
                className={`w-full rounded-2xl border bg-slate-50 py-4 pl-12 pr-4 text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:bg-white focus:ring-4 focus:ring-[#0034D1]/10 ${fieldErrors.lastName ? 'border-rose-300 focus:border-rose-400' : 'border-slate-100 focus:border-[#0034D1]'}`}
              />
            </div>
            {fieldErrors.lastName ? <p id="lastName-error" className="mt-2 text-sm font-medium text-rose-600">{fieldErrors.lastName}</p> : null}
          </div>
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-800">
            Email address
          </label>
          <div className="relative group">
            <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#0034D1]" />
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="name@company.com"
              value={formData.email}
              onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? 'email-error' : undefined}
              className={`w-full rounded-2xl border bg-slate-50 py-4 pl-12 pr-4 text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:bg-white focus:ring-4 focus:ring-[#0034D1]/10 ${fieldErrors.email ? 'border-rose-300 focus:border-rose-400' : 'border-slate-100 focus:border-[#0034D1]'}`}
            />
          </div>
          {fieldErrors.email ? <p id="email-error" className="mt-2 text-sm font-medium text-rose-600">{fieldErrors.email}</p> : null}
        </div>

        <div>
          <label htmlFor="password" className="mb-2 block text-sm font-semibold text-slate-800">
            Password
          </label>
          <div className="relative group">
            <Lock className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#0034D1]" />
            <input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="At least 8 characters"
              value={formData.password}
              onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))}
              aria-invalid={Boolean(fieldErrors.password)}
              aria-describedby={fieldErrors.password ? 'password-error' : undefined}
              className={`w-full rounded-2xl border bg-slate-50 py-4 pl-12 pr-12 text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:bg-white focus:ring-4 focus:ring-[#0034D1]/10 ${fieldErrors.password ? 'border-rose-300 focus:border-rose-400' : 'border-slate-100 focus:border-[#0034D1]'}`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
          {fieldErrors.password ? <p id="password-error" className="mt-2 text-sm font-medium text-rose-600">{fieldErrors.password}</p> : null}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0034D1] px-5 py-4 font-bold text-white shadow-[0_18px_40px_rgba(0,52,209,0.24)] transition-all hover:bg-[#2851E0] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? <LoaderCircle className="h-5 w-5 animate-spin" /> : <ShieldCheck className="h-5 w-5" />}
          {isSubmitting ? 'Creating account...' : 'Create account'}
        </button>

        <div className="relative py-2">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-slate-100" />
          </div>
          <div className="relative flex justify-center text-[11px] font-bold uppercase tracking-[0.24em] text-slate-400">
            <span className="bg-white px-4">Or sign up with</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <button type="button" disabled className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-70" aria-label="Continue with Google">
            <FaGoogle className="text-red-500" />
            Google
          </button>
          <button type="button" disabled className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-70" aria-label="Continue with GitHub">
            <FaGithub className="text-slate-900" />
            GitHub
          </button>
          <button type="button" disabled className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-70" aria-label="Continue with LinkedIn">
            <FaLinkedinIn className="text-[#0A66C2]" />
            LinkedIn
          </button>
          <button type="button" disabled className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-70" aria-label="Continue with Apple">
            <FaApple className="text-slate-900" />
            Apple
          </button>
        </div>
      </form>
    </AuthLayout>
  );
};

export default SignupPage;
import React, { useState } from 'react';
import { Mail, LoaderCircle, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import loginIllustration from '../assets/login.svg';
import AuthLayout from '../components/AuthLayout';
import { loginSchema, mapZodErrors } from '../lib/authValidation';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');

    const parsed = loginSchema.pick({ email: true }).safeParse({ email });
    if (!parsed.success) {
      setFieldErrors(mapZodErrors(parsed.error));
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 900));

    setIsSubmitting(false);
    setMessage('If an account exists for this email, we sent a reset link.');
  };

  return (
    <AuthLayout
      title="Reset password"
      subtitle="We’ll send a link to the email address associated with your account."
      eyebrow="Account recovery"
      illustration={loginIllustration}
      illustrationAlt="Person recovering access to their JobSphere account"
      footer={
        <p className="text-center text-sm text-slate-500">
          Remembered your password?{' '}
          <Link to="/login" className="font-bold text-[#0034D1] hover:underline">
            Back to sign in
          </Link>
        </p>
      }
    >
      <form className="space-y-5" onSubmit={handleSubmit} noValidate>
        {message ? (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
            {message}
          </div>
        ) : null}

        <div>
          <label htmlFor="forgot-email" className="mb-2 block text-sm font-semibold text-slate-800">
            Email address
          </label>
          <div className="relative group">
            <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#0034D1]" />
            <input
              id="forgot-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? 'forgot-email-error' : undefined}
              className={`w-full rounded-2xl border bg-slate-50 py-4 pl-12 pr-4 text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:bg-white focus:ring-4 focus:ring-[#0034D1]/10 ${fieldErrors.email ? 'border-rose-300 focus:border-rose-400' : 'border-slate-100 focus:border-[#0034D1]'}`}
            />
          </div>
          {fieldErrors.email ? (
            <p id="forgot-email-error" className="mt-2 text-sm font-medium text-rose-600">
              {fieldErrors.email}
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0034D1] px-5 py-4 font-bold text-white shadow-[0_18px_40px_rgba(0,52,209,0.24)] transition-all hover:bg-[#2851E0] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? <LoaderCircle className="h-5 w-5 animate-spin" /> : <CheckCircle2 className="h-5 w-5" />}
          {isSubmitting ? 'Sending reset link...' : 'Send reset link'}
        </button>
      </form>
    </AuthLayout>
  );
};

export default ForgotPasswordPage;
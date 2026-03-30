import React from 'react';
import { motion as Motion } from 'framer-motion';

const AuthLayout = ({
  title,
  subtitle,
  eyebrow,
  illustration,
  illustrationAlt,
  illustrationAccent = 'from-[#0034D1] via-[#2958f0] to-[#7b90ff]',
  reverse = false,
  children,
  footer,
}) => {
  const illustrationPanelOrder = reverse ? 'lg:order-2' : 'lg:order-1';
  const formPanelOrder = reverse ? 'lg:order-1' : 'lg:order-2';

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(52,97,255,0.08),_transparent_32%),linear-gradient(180deg,#f8fafc_0%,#eef2ff_100%)] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-6xl items-center">
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="grid w-full overflow-hidden rounded-[28px] border border-white/80 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.12)] lg:grid-cols-2"
        >
          <section
            className={`relative flex min-h-[240px] items-center justify-center overflow-hidden bg-gradient-to-br ${illustrationAccent} px-6 py-10 text-white ${illustrationPanelOrder}`}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.22),transparent_30%),radial-gradient(circle_at_80%_10%,rgba(255,255,255,0.16),transparent_24%),radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.12),transparent_30%)]" />
            <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-6 text-center">
              {eyebrow ? (
                <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.24em] backdrop-blur-sm">
                  {eyebrow}
                </span>
              ) : null}
              {illustration ? (
                <Motion.img
                  src={illustration}
                  alt={illustrationAlt}
                  initial={{ scale: 0.94, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="w-full max-w-[340px] drop-shadow-[0_30px_40px_rgba(15,23,42,0.22)]"
                />
              ) : null}
            </div>
          </section>

          <section className={`flex flex-col justify-center px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12 ${formPanelOrder}`}>
            <div className="mb-8 flex items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">{title}</h1>
                <p className="mt-2 max-w-md text-sm leading-6 text-slate-500 sm:text-base">{subtitle}</p>
              </div>
            </div>

            {children}

            {footer ? <div className="mt-8">{footer}</div> : null}
          </section>
        </Motion.div>
      </div>
    </main>
  );
};

export default AuthLayout;
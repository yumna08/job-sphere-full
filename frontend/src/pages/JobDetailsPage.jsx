import React, { useEffect, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { Navbar } from "../components/Header";
import {
  MapPin,
  Clock,
  DollarSign,
  Briefcase,
  ChevronLeft,
  Bookmark,
  Share2,
  Globe,
  Users,
  Building2,
} from "lucide-react";
import useJobStore from "../store/useJobStore";
import { motion as Motion } from "framer-motion";


const JobDetailsPage = () => {
  const { id } = useParams();
  const { jobs, savedJobs, toggleSaveJob, fetchJobs, loading, error } = useJobStore();

  const job = useMemo(() => jobs.find((j) => j.id === parseInt(id)), [jobs, id]);
  const isSaved = useMemo(
    () => savedJobs.some((j) => j.id === job?.id),
    [savedJobs, job]
  );

  useEffect(() => {
    if (jobs.length === 0) fetchJobs();
  }, [jobs.length, fetchJobs]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 font-inter">
        <div className="text-slate-600 font-bold">Loading job...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 font-inter p-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-800 mb-3">Something went wrong</h2>
          <p className="text-red-500 font-medium">{error}</p>
          <Link
            to="/"
            className="inline-flex items-center justify-center mt-6 px-6 py-3 bg-[#0034D1] text-white rounded-xl font-bold"
          >
            Back to Listings
          </Link>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Job not found</h2>
          <Link to="/" className="text-primary font-bold">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const renderJobDescription = (description) => {
    const text = String(description || '').trim();
    if (!text) return null;

    const blocks = text
      .split(/\n{2,}/)
      .map((b) => b.trim())
      .filter(Boolean);

    const bulletRe = /^[-*•]\s+/;

    return blocks.map((block, idx) => {
      const lines = block
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);

      const bulletLines = lines.filter((l) => bulletRe.test(l));
      const nonBulletLines = lines.filter((l) => !bulletRe.test(l));

      const isBulletsOnly = lines.length > 0 && lines.every((l) => bulletRe.test(l));
      const headingThenBullets =
        nonBulletLines.length === 1 &&
        bulletLines.length > 0 &&
        nonBulletLines[0].length <= 40 &&
        !/[.!?]/.test(nonBulletLines[0]) &&
        !nonBulletLines[0].includes(':');

      if (isBulletsOnly) {
        return (
          <ul
            key={idx}
            className="list-disc pl-5 space-y-2 text-slate-600 font-medium"
          >
            {lines.map((l, i) => (
              <li
                key={i}
                className="leading-relaxed"
              >
                {l.replace(bulletRe, '')}
              </li>
            ))}
          </ul>
        );
      }

      if (headingThenBullets) {
        const heading = nonBulletLines[0];
        return (
          <>
            <h3 className="text-sm font-extrabold text-slate-800 mt-6 mb-2">{heading}</h3>
            <ul
              key={idx}
              className="list-disc pl-5 space-y-2 text-slate-600 font-medium"
            >
              {lines
                .filter((l) => bulletRe.test(l))
                .map((l, i) => (
                  <li key={i} className="leading-relaxed">
                    {l.replace(bulletRe, '')}
                  </li>
                ))}
            </ul>
          </>
        );
      }

      const maybeHeading =
        lines.length === 1 &&
        lines[0].length <= 40 &&
        !/[.!?]/.test(lines[0]) &&
        !lines[0].includes(':');

      if (maybeHeading) {
        return (
          <h3
            key={idx}
            className="text-sm font-extrabold text-slate-800 mt-6 mb-2"
          >
            {lines[0]}
          </h3>
        );
      }

      return (
        <p
          key={idx}
          className="text-slate-600 font-medium leading-relaxed whitespace-pre-line"
        >
          {block}
        </p>
      );
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20 font-inter">
      <Navbar />


      <div className="max-w-5xl mx-auto px-6 pt-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-slate-500 hover:text-primary transition-colors mb-8 font-bold text-sm bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Listings
        </Link>

        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[32px] p-8 md:p-12 shadow-xl shadow-slate-200/50 border border-slate-100 mb-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-3xl opacity-50" />

          <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start md:items-center">
            <div className="w-24 h-24 rounded-3xl bg-slate-50 flex items-center justify-center p-4 border border-slate-100 shadow-sm">
              <img
                src={job.logo}
                alt={job.company}
                className="max-w-full max-h-full object-contain"
              />
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">
                  {job.type}
                </span>

                <span className="px-3 py-1 bg-green-50 text-green-600 text-xs font-bold rounded-full border border-green-100 uppercase tracking-wider">
                  Active
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
                {job.title}
              </h1>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-slate-500 font-medium">
                <div className="flex items-center gap-1.5 capitalize">
                  <Building2 className="w-4 h-4" />
                  {job.company}
                </div>

                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" />
                  {job.location}
                </div>

                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  Posted {job.posted}
                </div>
              </div>
            </div>

            <div className="flex gap-3 w-full md:w-auto">
              <button
                onClick={() => toggleSaveJob(job)}
                className={`p-4 rounded-2xl transition-all border ${isSaved
                  ? "bg-primary border-primary text-white shadow-lg shadow-blue-200"
                  : "bg-slate-50 border-slate-100 text-slate-400 hover:bg-slate-100"
                  }`}
              >
                <Bookmark className={`w-5 h-5 ${isSaved ? "fill-current" : ""}`} />
              </button>

              <button className="flex-1 md:flex-none bg-primary hover:bg-primary-dark text-white px-10 py-4 rounded-2xl font-bold transition-all shadow-lg shadow-blue-200 active:scale-95">
                Apply Now
              </button>
            </div>
          </div>
        </Motion.div>


        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">

            <section className="bg-white rounded-[32px] p-8 md:p-10 shadow-sm border border-slate-100">
              <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Briefcase className="w-4 h-4 text-primary" />
                </div>
                Job Description
              </h2>

              {renderJobDescription(
                job.description ||
                  `Job Overview\nWe are looking for a passionate ${job.title} to join our growing team. You will work closely with designers and engineers to build innovative products used by millions of people.`
              )}
            </section>

            <section className="bg-white rounded-[32px] p-8 md:p-10 shadow-sm border border-slate-100">
              <h2 className="text-2xl font-bold text-slate-800 mb-6">
                Requirements
              </h2>

              <ul className="space-y-4 text-slate-600 font-medium">
                <li>3+ years of experience in similar roles</li>
                <li>Strong communication skills</li>
                <li>Problem solving mindset</li>
                <li>Bachelor's degree in related field</li>
                <li>Experience with Agile environments</li>
              </ul>
            </section>

          </div>

          <aside className="lg:col-span-4 space-y-8">

            <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100">
              <h3 className="text-lg font-bold text-slate-800 mb-6">
                Job Overview
              </h3>

              <div className="space-y-6">
                <OverViewItem
                  icon={<DollarSign className="w-5 h-5" />}
                  label="Salary"
                  value={job.salary}
                />

                <OverViewItem
                  icon={<Users className="w-5 h-5" />}
                  label="Gender"
                  value="Any"
                />

                <OverViewItem
                  icon={<Globe className="w-5 h-5" />}
                  label="Work Style"
                  value={job.remote ? "Remote" : "On-site"}
                />

                <OverViewItem
                  icon={<Clock className="w-5 h-5" />}
                  label="Experience"
                  value="3+ Years"
                />
              </div>

              <button className="w-full mt-8 py-4 border border-slate-100 rounded-2xl text-slate-500 font-bold flex items-center justify-center gap-2 hover:bg-slate-50">
                <Share2 className="w-4 h-4" />
                Share this Job
              </button>
            </div>

          </aside>
        </div>
      </div>
    </div>
  );
};

const OverViewItem = ({ icon, label, value }) => (
  <div className="flex items-center gap-4">
    <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
      {icon}
    </div>

    <div>
      <p className="text-xs font-bold text-slate-400 uppercase">{label}</p>
      <p className="text-sm font-bold text-slate-800">{value}</p>
    </div>
  </div>
);

export default JobDetailsPage;
import React, { useMemo, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar, Hero } from './components/Header';
import { JobCard, JobFilters } from './components/JobComponents';
import SavedJobsSidebar from './components/SavedJobsSidebar';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import JobDetailsPage from './pages/JobDetailsPage';
import useJobStore from './store/useJobStore';

const Dashboard = () => {
  const { jobs, filters, fetchJobs, loading, error } = useJobStore();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const categoryMatch = filters.category === 'All' || job.category === filters.category;
      const typeMatch = filters.type === 'All' || job.type === filters.type;
      const keyword = (filters.keyword || '').trim().toLowerCase();
      const location = (filters.location || '').trim().toLowerCase();

      const keywordMatch =
        !keyword ||
        [job.title, job.company, job.category]
          .filter(Boolean)
          .some((v) => String(v).toLowerCase().includes(keyword));

      const locationMatch =
        !location ||
        (job.location ? String(job.location).toLowerCase().includes(location) : false);

      return categoryMatch && typeMatch && keywordMatch && locationMatch;
    });
  }, [jobs, filters]);

  return (
    <div className="min-h-screen font-inter bg-[#F8F9FB] pb-20">
      <Navbar />
      <Hero />

      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div
            className="absolute inset-0 bg-slate-900/40"
            onClick={() => setMobileFiltersOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute inset-x-4 top-16 bottom-6 overflow-auto bg-white rounded-[32px] border border-slate-100 shadow-xl">
            <div className="flex justify-end p-4 sticky top-0 bg-white/95 backdrop-blur">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-100 text-slate-600 font-extrabold text-xs uppercase tracking-widest hover:bg-slate-50"
              >
                Close
              </button>
            </div>
            <JobFilters />
          </div>
        </div>
      )}

      <main className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-24 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          <section className="lg:col-span-3 hidden lg:block bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm h-fit lg:sticky lg:top-24">
            <JobFilters />
          </section>

          <section className="lg:col-span-6 space-y-8">
            <div className="flex items-center justify-between mb-4 px-2 gap-4">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden inline-flex items-center justify-center px-5 py-3 bg-white rounded-xl border border-slate-100 text-xs font-extrabold text-slate-600 shadow-sm uppercase tracking-wider"
              >
                Filters
              </button>

              <div className="flex items-center gap-3 text-xs font-extrabold text-slate-400 bg-white px-6 py-3 rounded-xl border border-slate-100 shadow-sm uppercase tracking-wider">
                Sort by: <span className="text-[#0034D1] cursor-pointer">Newest</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8" id="job-list">
              {loading ? (
                <div className="bg-white p-12 rounded-[32px] border border-slate-100 text-center shadow-sm text-slate-600 font-bold">
                  Loading jobs...
                </div>
              ) : error ? (
                <div className="bg-white p-12 rounded-[32px] border border-slate-100 text-center shadow-sm">
                  <h3 className="text-slate-800 font-extrabold text-lg mb-2">Failed to load jobs</h3>
                  <p className="text-red-600 font-bold text-sm">{error}</p>
                </div>
              ) : (
                <>
                  {filteredJobs.map(job => (
                    <JobCard key={job.id} job={job} />
                  ))}

                  {filteredJobs.length === 0 && (
                    <div className="bg-white p-20 rounded-[40px] border border-slate-100 text-center shadow-sm">
                      <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8 border border-dashed border-slate-200">
                        <span className="text-5xl text-slate-300">🔍</span>
                      </div>
                      <h3 className="text-2xl font-extrabold text-slate-800 mb-4">No jobs matched your filters</h3>
                      <p className="text-slate-500 font-medium">Try adjusting your search or filters to find more opportunities.</p>
                    </div>
                  )}
                </>
              )}
            </div>
          </section>

          <aside className="lg:col-span-3 hidden lg:block lg:sticky lg:top-24">
            <SavedJobsSidebar />
          </aside>

          <section className="lg:hidden pt-2">
            <SavedJobsSidebar />
          </section>
        </div>
      </main>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/job/:id" element={<JobDetailsPage />} />
      </Routes>
    </Router>
  );
}

export default App;

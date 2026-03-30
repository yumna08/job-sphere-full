import React from 'react';
import { Bookmark, MapPin, Clock, DollarSign, Share2, Search, Calendar, Briefcase, Target, RotateCcw } from 'lucide-react';
import useJobStore from '../store/useJobStore';
import { motion as Motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const JobCard = ({ job }) => {
  const { savedJobs, toggleSaveJob } = useJobStore();
  const isSaved = savedJobs.some(j => j.id === job.id);
  const descText = String(
    job.description ||
      `We are looking for a passionate ${job.title} to join our team. You will work closely with designers and engineers to build innovative products used by millions of people.`
  ).replace(/\s+/g, ' ').trim();

  return (
    <Motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="relative group rounded-[32px] border border-slate-100 bg-white p-6 shadow-sm transition-all hover:shadow-xl sm:p-8"
    >
      <div className="mb-6 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-4">
          <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center p-3 border border-slate-100 shadow-sm">
            <img src={job.logo} alt={job.company} className="max-w-full max-h-full object-contain" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-slate-800 transition-colors group-hover:text-[#0034D1]">{job.title}</h3>
            <p className="text-slate-500 font-bold text-sm mb-2">{job.company}</p>
            <div className="flex flex-wrap gap-2">
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-1 rounded-md">{job.location}</span>
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-1 rounded-md">{job.type}</span>
              <span className="text-[10px] font-extrabold text-[#0034D1] uppercase tracking-widest bg-blue-50 px-2 py-1 rounded-md font-inter">{job.salary}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2 self-start sm:self-auto">
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleSaveJob(job);
            }}
            className={`p-3 rounded-xl transition-all border ${isSaved ? 'bg-[#0034D1] border-[#0034D1] text-white shadow-lg shadow-blue-200' : 'bg-white border-slate-100 text-slate-400 hover:bg-slate-50'}`}
          >
            <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
          </button>
          <button className="p-3 rounded-xl border border-slate-100 text-slate-400 hover:bg-slate-50 transition-all">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      <p className="text-slate-500 text-sm font-medium leading-relaxed mb-6 line-clamp-2">
        {descText}
      </p>

      <Link to={`/job/${job.id}`} className="inline-flex items-center text-sm font-extrabold text-[#0034D1] hover:underline uppercase tracking-wider">
        View details
      </Link>
    </Motion.div>
  );
};

const JobFilters = () => {
  const { filters, setFilter, resetFilters } = useJobStore();

  const categoryOptions = ['All', 'Design', 'Development', 'Management'];
  const typeOptions = ['All', 'Full-time', 'Part-time', 'Contract', 'Volunteer', 'Internship', 'Remote', 'Hybrid', 'On-Site'];

  return (
    <div className="space-y-10 p-2">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-extrabold text-slate-800 font-inter">Filter</h2>
      </div>

      <div className="space-y-6">

        <div>
          <label className="block text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-3">Date Posted</label>
          <div className="relative">
            <select className="w-full pl-4 pr-10 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none appearance-none font-bold text-slate-800 text-sm">
              <option>Last 24 Hours</option>
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
            <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>
        </div>


        <div>
          <label className="block text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-4">Category</label>
          <div className="space-y-3">
            {categoryOptions.map((cat) => (
              <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                <div className="relative flex items-center">
                  <input
                    type="radio"
                    name="category"
                    checked={filters.category === cat}
                    onChange={() => setFilter('category', cat)}
                    className="w-5 h-5 appearance-none border-2 border-slate-200 rounded-md checked:bg-[#0034D1] checked:border-[#0034D1] transition-all cursor-pointer"
                  />
                  {filters.category === cat && (
                    <div className="absolute inset-0 flex items-center justify-center text-white text-[10px] font-bold">
                      ✓
                    </div>
                  )}
                </div>
                <span className={`text-sm font-bold ${filters.category === cat ? 'text-slate-800' : 'text-slate-500 group-hover:text-slate-800'}`}>
                  {cat}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-4">Job Type</label>
          <div className="space-y-3">
            {typeOptions.map((cat) => (
              <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                <div className="relative flex items-center">
                  <input
                    type="radio"
                    name="type"
                    checked={filters.type === cat}
                    onChange={() => setFilter('type', cat)}
                    className="w-5 h-5 appearance-none border-2 border-slate-200 rounded-md checked:bg-[#0034D1] checked:border-[#0034D1] transition-all cursor-pointer"
                  />
                  {filters.type === cat && (
                    <div className="absolute inset-0 flex items-center justify-center text-white text-[10px] font-bold">
                      ✓
                    </div>
                  )}
                </div>
                <span className={`text-sm font-bold ${filters.type === cat ? 'text-slate-800' : 'text-slate-500 group-hover:text-slate-800'}`}>
                  {cat}
                </span>
              </label>
            ))}
          </div>
        </div>


        <div>
          <label className="block text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-3">Location</label>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Enter your location"
              value={filters.location}
              onChange={(e) => setFilter('location', e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none font-bold text-slate-800 text-sm placeholder:text-slate-300"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-3">Experience Level</label>
          <select className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none appearance-none font-bold text-slate-800 text-sm">
            <option>Intermediate</option>
            <option>Junior</option>
            <option>Senior</option>
          </select>
        </div>


        <div>
          <div className="flex justify-between mb-3">
            <label className="block text-xs font-extrabold text-slate-400 uppercase tracking-widest">Salary Range</label>
            <span className="text-[10px] font-extrabold text-[#0034D1]">$0 - $1.200</span>
          </div>
          <div className="relative h-1 bg-slate-100 rounded-full mb-6">
            <div className="absolute left-0 right-0 h-full bg-[#0034D1] rounded-full" />
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-[#0034D1] rounded-full shadow-md" />
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-[#0034D1] rounded-full shadow-md" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">From</label>
              <input type="text" placeholder="$0" className="w-full px-3 py-2 bg-slate-50 border border-slate-100 rounded-lg text-xs font-bold outline-none" />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">To</label>
              <input type="text" placeholder="$1.200" className="w-full px-3 py-2 bg-slate-50 border border-slate-100 rounded-lg text-xs font-bold outline-none" />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-3">Currency</label>
          <select className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none appearance-none font-bold text-slate-800 text-sm">
            <option>Dollar</option>
            <option>Euro</option>
            <option>Pound</option>
          </select>
        </div>

        <button
          type="button"
          onClick={resetFilters}
          className="w-full py-4 bg-[#0034D1] text-white rounded-xl font-extrabold text-xs uppercase tracking-[0.2em] shadow-lg shadow-blue-200 hover:bg-blue-800 transition-all flex items-center justify-center gap-3"
        >
          <RotateCcw className="w-4 h-4" />
          Reset all filter
        </button>
      </div>
    </div>
  );
};

export { JobCard, JobFilters };

import React from 'react';
import { X, Bookmark } from 'lucide-react';
import useJobStore from '../store/useJobStore';
import { motion as Motion, AnimatePresence } from 'framer-motion';

const SavedJobsSidebar = () => {
  const { savedJobs, toggleSaveJob } = useJobStore();

  return (
    <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm h-fit lg:sticky lg:top-24">
      <div className="flex items-center justify-between mb-8">
        <h4 className="text-2xl font-extrabold text-slate-800 font-inter">Saved Jobs</h4>
      </div>

      {savedJobs.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-dashed border-slate-200">
            <Bookmark className="text-slate-300 w-6 h-6" />
          </div>
          <p className="text-slate-400 font-bold text-sm">No saved jobs yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          <AnimatePresence>
            {savedJobs.map(job => (
              <Motion.div 
                key={job.id}
                layout
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="group flex items-center gap-4 p-4 rounded-2xl border border-slate-100 hover:border-[#0034D1]/20 hover:bg-blue-50/30 transition-all relative"
              >
                <div className="w-12 h-12 rounded-xl bg-white p-2 border border-slate-100 flex-shrink-0 shadow-sm">
                  <img src={job.logo} alt={job.company} className="w-full h-full object-contain" />
                </div>
                <div className="flex-1 min-w-0">
                  <h5 className="text-[13px] font-extrabold text-slate-800 truncate leading-tight uppercase tracking-tight">{job.title}</h5>
                  <p className="text-[11px] text-slate-400 font-bold truncate mb-1">{job.company}</p>
                  <p className="text-[11px] text-[#0034D1] font-extrabold">{job.salary}</p>
                </div>
                <button 
                  onClick={() => toggleSaveJob(job)}
                  className="p-1.5 text-slate-300 hover:text-red-500 transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </Motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default SavedJobsSidebar;

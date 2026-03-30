import { Router } from 'express';
import { jobSeed } from '../seed.js';
import { loadJobs, saveJobs } from '../data.js';

const router = Router();

const normalizeJobs = (jobs) =>
  jobs.map((job, index) => ({
    id: Number(job.id ?? index + 1),
    title: job.title ?? 'Untitled Role',
    company: job.company ?? 'Unknown Company',
    logo: job.logo ?? 'https://placehold.co/128x128/png?text=Job',
    location: job.location ?? 'Remote',
    type: job.type ?? 'Full-time',
    category: job.category ?? 'Development',
    salary: job.salary ?? '$0 - $0',
    posted: job.posted ?? 'Recently',
    remote: Boolean(job.remote),
    description: job.description ?? '',
  }));

const shouldSeedJobs = (jobs) =>
  !Array.isArray(jobs) ||
  jobs.length === 0 ||
  jobs.some(
    (job) =>
      !job.description ||
      !String(job.description).toLowerCase().includes('key responsibilities') ||
      String(job.description).toLowerCase().includes('job overview')
  );

router.get('/', async (_req, res) => {
  try {
    const jobs = await loadJobs();

    if (shouldSeedJobs(jobs)) {
      const seededJobs = normalizeJobs(jobSeed);
      await saveJobs(seededJobs);
      return res.json(seededJobs);
    }

    return res.json(normalizeJobs(jobs));
  } catch (error) {
    return res.status(500).json({ message: 'Unable to load jobs.', error: error.message });
  }
});

router.post('/seed', async (_req, res) => {
  try {
    const jobs = normalizeJobs(jobSeed);
    await saveJobs(jobs);
    return res.json(jobs);
  } catch (error) {
    return res.status(500).json({ message: 'Unable to seed jobs.', error: error.message });
  }
});

export default router;

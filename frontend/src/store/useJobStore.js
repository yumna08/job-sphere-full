import { create } from 'zustand'

const useJobStore = create((set) => ({
  jobs: [],
  filters: {
    category: 'All',
    type: 'All',
    keyword: '',
    location: ''
  },
  loading: false,
  error: null,
  fetchJobs: async () => {
    set({ loading: true });
    try {
      const response = await fetch('http://localhost:5000/api/jobs');
      const data = await response.json();
      // Seed mock jobs if DB is empty OR existing jobs lack `description`.
      if (
        Array.isArray(data) &&
        (data.length === 0 ||
          data.some(
            (j) =>
              !j.description ||
              !String(j.description).toLowerCase().includes('key responsibilities') ||
              String(j.description).toLowerCase().includes('job overview')
          ))
      ) {
        const seedRes = await fetch('http://localhost:5000/api/jobs/seed', {
          method: 'POST',
        });
        const seeded = await seedRes.json();
        set({ jobs: Array.isArray(seeded) ? seeded : data, loading: false });
      } else {
        set({ jobs: data, loading: false });
      }
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },
  savedJobs: [],
  setFilter: (key, value) => set((state) => ({
    filters: { ...state.filters, [key]: value }
  })),
  resetFilters: () =>
    set({
      filters: {
        category: 'All',
        type: 'All',
        keyword: '',
        location: '',
      },
    }),
  toggleSaveJob: (job) => set((state) => {
    const isSaved = state.savedJobs.find(j => j.id === job.id);
    if (isSaved) {
      return { savedJobs: state.savedJobs.filter(j => j.id !== job.id) };
    }
    return { savedJobs: [...state.savedJobs, job] };
  })
}))

export default useJobStore

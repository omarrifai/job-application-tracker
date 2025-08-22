import React, { createContext, useState, useEffect } from 'react';

export const JobContext = createContext();

export const JobProvider = ({ children }) => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load jobs from localStorage on initial render
  useEffect(() => {
    const storedJobs = JSON.parse(localStorage.getItem('jobs')) || [];
    setJobs(storedJobs);
    setLoading(false);  // ✅ mark as loaded
  }, []);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem('jobs', JSON.stringify(jobs));
    }
  }, [jobs, loading]);

  const addJob = (job) => {
    setJobs([...jobs, { id: Date.now(), ...job }]);
  };

  const deleteJob = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  const updateJob = (updatedJob) => {
    setJobs(jobs.map((job) => (job.id === updatedJob.id ? updatedJob : job)));
  };

  return (
    <JobContext.Provider value={{ jobs, addJob, deleteJob, updateJob, loading }}>
      {children}
    </JobContext.Provider>
  );
};
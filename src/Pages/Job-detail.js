import React, { useContext, useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { JobContext } from '../context/Jobcontext';

const JobDetails = () => {
  const { id } = useParams();
  const { jobs,loading, deleteJob, updateJob } = useContext(JobContext);
  const navigate = useNavigate();

  const job = jobs.find(j => j.id === parseInt(id));

  const [editableJob, setEditableJob] = useState(null);

  useEffect(() => {
    if (job) {
      setEditableJob(job);
    }
  }, [job]);

  if (!job) return <p>Job not found</p>;

  const handleChange = (e) => {
    setEditableJob({ ...editableJob, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    updateJob(editableJob);
    navigate('/')
  };

  const handleDelete = () => {
    deleteJob(job.id);
    navigate('/');
  };

  if (!job) return <p>Job not found</p>;
  if (!editableJob) return <p>Loading job...</p>;

if (loading) return <p>Loading jobs...</p>;
  return (
    <div className="max-w-3xl mx-auto bg-white p-32 rounded-lg shadow space-y-4">
      <h2 className="text-2xl mb-4">Job Details</h2>
      <div>
        <label className="block mb-1 font-semibold">Company</label>
        <input
          type="text"
          name="company"
          value={editableJob.company}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        />
      </div>
      <div>
        <label className="block mb-1 font-semibold">Job Title</label>
        <input
          type="text"
          name="title"
          value={editableJob.title}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        />
      </div>
      <div>
        <label className="block mb-1 font-semibold">Status</label>
        <select
          name="status"
          value={editableJob.status}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        >
          <option>Applied</option>
          <option>Interviewing</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>
      </div>
      <div>
        <label className="block mb-1 font-semibold">Applied Date</label>
        <input
          type="date"
          name="appliedDate"
          value={editableJob.appliedDate}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        />
      </div>
      <div>
        <label className="block mb-1 font-semibold">Notes</label>
        <textarea
          name="notes"
          value={editableJob.notes}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
          rows={4}
        ></textarea>
      </div>
      <div className="flex space-x-4 mt-4">
        <button
          onClick={handleSave}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Save
        </button>
        <button
          onClick={handleDelete}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default JobDetails;
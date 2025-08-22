import React, { useContext } from 'react';
import { JobContext } from '../context/Jobcontext';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { jobs, loading } = useContext(JobContext);
  if (loading) return <p>Loading jobs...</p>;

  // ✅ Count jobs by status
  const statusCounts = {
    Applied: jobs.filter((job) => job.status === "Applied").length,
    Interviewing: jobs.filter((job) => job.status === "Interviewing").length,
    Offer: jobs.filter((job) => job.status === "Offer").length,
    Rejected: jobs.filter((job) => job.status === "Rejected").length,
  };

  return (
    <div className="pt-32">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">📌 Job Applications</h2>

      {/* ✅ Status Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-blue-100 p-6 rounded-xl shadow text-center">
          <h3 className="text-lg font-semibold text-blue-700">Applied</h3>
          <p className="text-2xl font-bold text-blue-800">{statusCounts.Applied}</p>
        </div>
        <div className="bg-yellow-100 p-6 rounded-xl shadow text-center">
          <h3 className="text-lg font-semibold text-yellow-700">Interviewing</h3>
          <p className="text-2xl font-bold text-yellow-800">{statusCounts.Interviewing}</p>
        </div>
        <div className="bg-green-100 p-6 rounded-xl shadow text-center">
          <h3 className="text-lg font-semibold text-green-700">Offer</h3>
          <p className="text-2xl font-bold text-green-800">{statusCounts.Offer}</p>
        </div>
        <div className="bg-red-100 p-6 rounded-xl shadow text-center">
          <h3 className="text-lg font-semibold text-red-700">Rejected</h3>
          <p className="text-2xl font-bold text-red-800">{statusCounts.Rejected}</p>
        </div>
      </div>

      {/* ✅ Job List Table */}
      {jobs.length === 0 ? (
        <div className="flex flex-col items-center justify-center bg-gray-50 p-10 rounded-xl shadow-md">
          <p className="text-gray-600 mb-4 text-lg">No applications yet. Start by adding one!</p>
          <Link
            to="/add"
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
          >
            ➕ Add Job
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-xl shadow-lg">
          <table className="min-w-full border-collapse">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold uppercase">Company</th>
                <th className="px-6 py-3 text-left text-sm font-semibold uppercase">Job Title</th>
                <th className="px-6 py-3 text-left text-sm font-semibold uppercase">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold uppercase">Applied Date</th>
                <th className="px-6 py-3 text-center text-sm font-semibold uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr
                  key={job.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-4 text-gray-700">{job.company}</td>
                  <td className="px-6 py-4 text-gray-700">{job.title}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium
                        ${job.status === 'Applied'
                          ? 'bg-blue-100 text-blue-700'
                          : job.status === 'Interviewing'
                            ? 'bg-yellow-100 text-yellow-700'
                            : job.status === 'Offer'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
                        }`}
                    >
                      {job.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{job.appliedDate}</td>
                  <td className="px-6 py-4 text-center">
                    <Link
                      to={`/job/${job.id}`}
                      className="px-4 py-2 text-sm bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition shadow"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
};

export default Dashboard;

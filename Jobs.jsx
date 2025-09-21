import React, { useEffect, useState } from 'react';

const Jobs = () => {
  const [jobsData, setJobsData] = useState({ jobs: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch('/api/jobs');
        if (!res.ok) throw new Error('Failed to load jobs');
        const data = await res.json();
        setJobsData(data);
      } catch (e) {
        setError('Could not load jobs.');
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-10">Loading jobs…</div>
    );
  }

  if (error) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-10 text-red-600">{error}</div>
    );
  }
  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-gray-800 text-center mb-8">
        Recommended Jobs for You
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {jobsData.jobs.map((job, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition"
          >
            <h2 className="text-xl font-semibold text-indigo-700 mb-1">
              {job.title}
            </h2>
            <p className="text-gray-600 mb-1">
              <span className="font-medium">Company:</span> {job.company}
            </p>
            <p className="text-gray-600 mb-3">
              <span className="font-medium">Location:</span> {job.location}
            </p>
            <a
              href={job.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
            >
              Apply Now
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Jobs;

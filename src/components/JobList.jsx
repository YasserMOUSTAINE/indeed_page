import React from 'react';
import JobCard from './JobCard';

export default function JobList({ jobs }) {
  if (!jobs.length) {
    return <div className="empty">No jobs match your search.</div>;
  }
  return (
    <section className="job-list">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </section>
  );
}

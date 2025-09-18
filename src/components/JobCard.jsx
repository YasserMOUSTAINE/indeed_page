import React from 'react';

export default function JobCard({ job }) {
  const ratingValue =
    typeof job.rating === 'number'
      ? job.rating
      : typeof job.rating === 'string'
        ? parseFloat(job.rating)
        : null;

  const openJob = () => {
    if (job.url) {
      window.open(job.url, '_blank', 'noopener,noreferrer');
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openJob();
    }
  };
  return (
    <article
      className="job-card"
      onClick={openJob}
      onKeyDown={onKeyDown}
      role="link"
      tabIndex={0}
      style={{ cursor: 'pointer' }}
    >
      <div className="job-card__header">
        <h3 className="job-card__title">
          <a href={job.url} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
            {job.title}
          </a>
        </h3>
        {ratingValue != null && !Number.isNaN(ratingValue) && (
          <div className="job-card__rating" aria-label={`Rating ${ratingValue} out of 5`}>
            <span className="stars">★</span> {ratingValue.toFixed(1)}
          </div>
        )}
      </div>
      <div className="job-card__meta">
        <span className="company">{job.company}</span>
        <span className="dot" aria-hidden>•</span>
        <span className="location">{job.location}</span>
        {job.remote && (
          <span className="badge">Remote</span>
        )}
      </div>
      <p className="job-card__snippet">{job.description}</p>
      <div className="job-card__footer">
        <span className="pay">{job.pay}</span>
        {job.expectedHours && (
          <span className="hours">{job.expectedHours}</span>
        )}
        <span className="type">{job.type}</span>
        {job.url && (
          <>
            <a
              className="job-card__cta job-card__cta--primary"
              href={job.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
            >
              Apply
            </a>
            <a
              className="job-card__cta"
              href={job.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
            >
              View job
            </a>
          </>
        )}
      </div>
    </article>
  );
}


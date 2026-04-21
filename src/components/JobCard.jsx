function JobCard({ job }) {
  return (
    <div className="job-card">
      <h3>
        {job.title}
        {job.isNew && <span className="badge">🔥 Hot</span>}
      </h3>
      <p className="job-meta">{job.company}</p>
      <p className="job-meta">{job.location}</p>
      <p className="salary">{job.salary}</p>
    </div>
  );
}

export default JobCard;

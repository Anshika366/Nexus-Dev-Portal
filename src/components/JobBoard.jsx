import JobCard from "./JobCard";

function JobBoard({ jobs }) {
  return (
    <>
    <div className="job-board">
      <h2>Current Openings</h2>
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
    </>
  );
}

export default JobBoard;

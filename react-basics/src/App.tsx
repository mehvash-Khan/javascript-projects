type Job = {
  id?: number;
  title: string;
  company: string;
  salary: number;
  remote: boolean;
};

const jobs: Job[] = [
  {
    id: 1,
    title: "React Developer",
    company: "Careem",
    salary: 22000,
    remote: true,
  },
  {
    id: 2,
    title: "Frontend Developer",
    company: "Noon",
    salary: 18000,
    remote: false,
  },
  {
    id: 3,
    title: "UI Developer",
    company: "Emirates",
    salary: 14000,
    remote: false,
  },
  {
    id: 4,
    title: "Web Developer",
    company: "Talabat",
    salary: 16000,
    remote: true,
  },
];

export function JobCard({title, company, salary}: Job) {
  return (
    <div className="job">
      <h3>{title}</h3>
      <p>
        {company} - {salary}
      </p>
    </div>
  );
}

export default function App() {
  return (
    <>
      {jobs.map((job: Job) => (
        <>
          <JobCard
            key={job.id}
            title={job.title}
            company={job.company}
            salary={job.salary}
            remote={job.remote}
          />
          {job.remote && <span>Remote</span>}
        </>
      ))}
    </>
  );
}

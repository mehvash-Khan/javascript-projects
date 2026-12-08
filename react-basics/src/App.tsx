import { useEffect, useState } from "react";
import UserList from "./UsersList";

type Job = {
  id: number;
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

export function JobCard({ title, company, salary, remote }: Job) {
  return (
    <div className="job">
      <h3>{title}</h3>
      <p>
        {company} - {salary}
      </p>

      {remote && <span>Remote</span>}
    </div>
  );
}

export default function App() {
  const [jobList, setJobsList] = useState<Job[]>(() => {
    const savedJobs = JSON.parse(localStorage.getItem("jobList") ?? "")

    if (savedJobs) return savedJobs;
    else return jobs;
  });
  useEffect(() => {
    localStorage.setItem("jobList", JSON.stringify(jobList));
  }, [jobList]);

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");

  const remoteJobCount: number = jobList
    .filter((job) => job.remote)
    .reduce((sum) => sum + 1, 0);
  return (
    <>
      <UserList />
      <ul>
        {jobList.map((job: Job) => (
          <li key={job.id}>
            <JobCard {...job} />
            <button
              onClick={() => {
                setJobsList(jobList.filter((l) => l.id !== job.id));
              }}
            >
              X
            </button>
          </li>
        ))}
      </ul>
      <h4>Total remote Jobs {remoteJobCount}</h4>
      <h4>Total Jobs {jobList.length}</h4>
      Add new Title:{" "}
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      Add new company :{" "}
      <input value={company} onChange={(e) => setCompany(e.target.value)} />
      <button
        onClick={() => {
          setJobsList([
            ...jobList,
            {
              title: title,
              salary: 0,
              remote: false,
              company: company,
              id: Date.now(),
            },
          ]);
          setTitle("");
          setCompany("");
          console.log(jobList);
        }}
      >
        Add
      </button>
    </>
  );
}

import React from 'react'
import { useState, useEffect } from "react";
import axios from "axios";
import JobCard from './card';

const tracker = () => {

  const API_URL = "http://localhost:8080/applications";

  const [job, setJob] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [status, setStatus] = useState("ALL");

  const statuscard = ["ALL", "APPLIED", "INTERVIEW", "ACCEPTED", "REJECTED"];

  useEffect(() => {
    const controller = new AbortController();

    const fetchApi = async () => {

      try {
        const response = await axios.get(API_URL, { signal: controller.signal });
        setJob(response.data);
        setLoading(false);
        setError(null);

      }
      catch (error) {
        setError(error);
        setLoading(false);
      }
    }

    fetchApi();

    const interval = setInterval(() => {
      fetchApi();
    }, 1000);

    return () => {
      clearInterval(interval);
      controller.abort();
    };
  }, []);


const filterJob = (status === "ALL")
    ? job
    : job.filter((j) => j.status == status);


  return (
    <div>
      <div className="min-h-screen flex flex-col gap-3 bg-red-400">
        <div className="flex items-center justify-center bg-white/10 p-4 text-2xl font-bold text-white backdrop-blur-xl">
          My Job Applications
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {statuscard.map((st) => (
            <button key={st}
              onClick={() => {
                setStatus(st);
                console.log(st);
              }}

              className=" bg-white/10 p-2 text-md font-semibold text-white backdrop-blur-xl border-2 rounded-full">
              {st}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 p-4">
            {loading ? (
              <p className="text-white">Loading...</p>)
            : error ? (
              <p className="text-white">Error: {error.message}</p>
              )
            : filterJob.length === 0 ? (
              <p className="text-white">No jobs found.</p>)
            : (
              filterJob.map((j) => (
                <JobCard key={j.id} job={j} />
              ))
            ) }
        </div>
      </div>
    </div>
  )
}

export default tracker

import React from 'react'
import { useState ,useEffect} from "react";
import axios from "axios";
import JobCard from './card';

const tracker = () => {

const API_URL = "http://localhost:8080/applications";

const [job, setJob] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);


useEffect(() => {
  const controller = new AbortController();

  const fetchApi = async () => {

    try {
      const response = await  axios.get(API_URL, { signal: controller.signal });
      setJob(response.data);
      setLoading(false);

    }
    catch (error) {
      setError(error);
      setLoading(false);
    }
  }

  fetchApi();

  const interval =setInterval(() => {
    fetchApi();
  }, 5000);

  return () => {
    clearInterval(interval);
    controller.abort();
  };
}, []);

  return (
    <div>
      <div className="min-h-screen bg-amber-400"></div>
      <div className="min-h-screen flex flex-col gap-3 bg-red-400">
        <div className="flex items-center justify-center bg-white/10 p-4 text-2xl font-bold text-white backdrop-blur-xl">
          My Job Applications
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 p-4">
            {job.map((j) => (
              <JobCard key={j.id} job={j} />
            ))}
          </div>
      </div>
    </div>
  )
}

export default tracker

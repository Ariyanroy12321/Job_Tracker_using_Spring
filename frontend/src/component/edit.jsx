
import axios from 'axios';
import React, { useState, useRef } from 'react';

const Edit = ({ job }) => {

  const [showPopup, setShowPopup] = useState(false);

  const companyRef = useRef(null);
  const jobTitleRef = useRef(null);
  const locationRef = useRef(null);
  const salaryRef = useRef(null);
  const applicationDateRef = useRef(null);

  const updateDescription = async () => {

    const API = `http://localhost:8080/applications/status/${job.id}`;

    const updatedJob = {
      companyName: companyRef.current.value,
      jobTitle: jobTitleRef.current.value,
      location: locationRef.current.value,
      salary: Number(salaryRef.current.value),
      applicationDate: applicationDateRef.current.value
    };

    try {

      const response = await axios.patch(API, updatedJob);

      console.log("Application updated:", response.data);

      setShowPopup(false);

    } catch (error) {

      console.error("Error updating application:", error);

    }
  };

  return (
    <div>

      <button
        onClick={() => setShowPopup(true)}
        className="rounded-lg border border-white/20 bg-white/10 px-5 py-1 text-md hover:bg-white/20"
      >
        Edit
      </button>

      {showPopup && (

        <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-md">

          <div className="flex h-screen w-full flex-col bg-white">

            <div className="flex items-center justify-between border-b p-6">

              <h2 className="text-2xl font-bold text-gray-800">
                Edit Application
              </h2>

              <button
                onClick={() => setShowPopup(false)}
                className="text-3xl text-gray-500 hover:text-red-500"
              >
                &times;
              </button>

            </div>
            <div className="flex justify-end gap-3 border-t p-6">

              <button
                onClick={() => setShowPopup(false)}
                className="rounded-lg bg-gray-200 px-5 py-2 text-gray-800"
              >
                Cancel
              </button>

              <button
                onClick={updateDescription}
                className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
              >
                Save Changes
              </button>

            </div>

            <div className="flex-1 overflow-y-auto p-6">

              <div className="mx-auto flex max-w-3xl flex-col gap-4">

                <label className="font-medium text-gray-700">
                  Company Name
                </label>

                <input
                  type="text"
                  defaultValue={job.companyName}
                  ref={companyRef}
                  className="rounded-lg border p-3 text-gray-800"
                />

                <label className="font-medium text-gray-700">
                  Job Title
                </label>

                <input
                  type="text"
                  defaultValue={job.jobTitle}
                  ref={jobTitleRef}
                  className="rounded-lg border p-3 text-gray-800"
                />

                <label className="font-medium text-gray-700">
                  Job Location
                </label>

                <input
                  type="text"
                  defaultValue={job.location}
                  ref={locationRef}
                  className="rounded-lg border p-3 text-gray-800"
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                  <div className="flex flex-col gap-2">

                    <label className="font-medium text-gray-700">
                      Salary
                    </label>

                    <input
                      type="number"
                      defaultValue={job.salary}
                      ref={salaryRef}
                      className="rounded-lg border p-3 text-gray-800"
                    />

                  </div>

                  <div className="flex flex-col gap-2">

                    <label className="font-medium text-gray-700">
                      Application Date
                    </label>

                    <input
                      type="date"
                      defaultValue={job.applicationDate}
                      ref={applicationDateRef}
                      className="rounded-lg border p-3 text-gray-800"
                    />

                  </div>

                </div>

              </div>

            </div>

            

          </div>

        </div>

      )}

    </div>
  );
};

export default Edit;

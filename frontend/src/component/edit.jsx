
import axios from 'axios';
import { useState, useRef, useLayoutEffect } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { reducedMotion } from './status';

const Edit = ({ job }) => {

  const [showPopup, setShowPopup] = useState(false);

  const companyRef = useRef(null);
  const jobTitleRef = useRef(null);
  const locationRef = useRef(null);
  const salaryRef = useRef(null);
  const applicationDateRef = useRef(null);

  const overlayRef = useRef(null);

  useLayoutEffect(() => {
    if (!showPopup) return;
    companyRef.current.focus();
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(overlayRef.current, { opacity: 0, duration: 0.2 });
      gsap.from("[data-dialog]", { y: 32, scale: 0.96, duration: 0.4, ease: "back.out(1.4)" });
    }, overlayRef);
    return () => ctx.revert();
  }, [showPopup]);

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
      <button onClick={() => setShowPopup(true)} className="neu-btn">
        Edit
      </button>

      {/* Portal keeps the dialog above the cards, outside their animated boxes. */}
      {showPopup && createPortal(
        <div
          ref={overlayRef}
          onKeyDown={(e) => e.key === "Escape" && setShowPopup(false)}
          className="fixed inset-0 z-[100] flex overflow-y-auto bg-ink/35 p-4 backdrop-blur-sm"
        >
          <div
            data-dialog
            role="dialog"
            aria-modal="true"
            aria-label="Edit application"
            className="m-auto w-full max-w-xl rounded-[2rem] bg-base p-6 sm:p-8"
          >
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-2xl font-extrabold">Edit application</h2>
              <button onClick={() => setShowPopup(false)} aria-label="Close" className="neu-btn text-xl leading-none">
                &times;
              </button>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-bold sm:col-span-2">
                Company name
                <input type="text" defaultValue={job.companyName} ref={companyRef} className="neu-field font-medium" />
              </label>
              <label className="flex flex-col gap-2 text-sm font-bold sm:col-span-2">
                Job title
                <input type="text" defaultValue={job.jobTitle} ref={jobTitleRef} className="neu-field font-medium" />
              </label>
              <label className="flex flex-col gap-2 text-sm font-bold sm:col-span-2">
                Job location
                <input type="text" defaultValue={job.location} ref={locationRef} className="neu-field font-medium" />
              </label>
              <label className="flex flex-col gap-2 text-sm font-bold">
                Salary
                <input type="number" defaultValue={job.salary} ref={salaryRef} className="neu-field font-medium" />
              </label>
              <label className="flex flex-col gap-2 text-sm font-bold">
                Application date
                <input type="date" defaultValue={job.applicationDate} ref={applicationDateRef} className="neu-field font-medium" />
              </label>
            </div>

            <div className="mt-8 flex justify-end gap-4">
              <button onClick={() => setShowPopup(false)} className="neu-btn">
                Cancel
              </button>
              <button onClick={updateDescription} className="neu-btn bg-accent! text-white! hover:brightness-110">
                Save changes
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default Edit;


import React, { useState } from "react";
import axios from "axios";

const Ch_status = ({id}) => {
  const [showOptions, setShowOptions] = useState(false);

  const statuses = ["APPLIED", "INTERVIEW", "ACCEPTED", "REJECTED"];

  const updateStatus = async (newStatus) => {
    
    const API_URL = `http://localhost:8080/applications/status/${id}`;

    try{
        await axios.patch(API_URL, { "status": newStatus });
        console.log("Status updated successfully:");
    }
    catch (error) {
        console.error("Error updating status:", error);
    }
  }
    


  return (
    <div className="relative">
      <button
        onClick={() => setShowOptions(!showOptions)}
        className="rounded-lg border border-white/20 bg-white/10 px-3 py-1 text-xs hover:bg-white/20"
      >
        Change Status
      </button>

      {showOptions && (
        <div className="absolute right-0 top-full z-50 mt-2 flex w-32 flex-col gap-1 rounded-xl border border-white/20 bg-slate-800 p-2 shadow-xl">
          {statuses.map((status) => (
            <button
              key={status}
              onClick={() => {
                updateStatus(status);
                console.log(status);
                setShowOptions(false);
              }}
              className="rounded-lg px-3 py-2 text-left text-xs text-white hover:bg-white/20"
            >
                {status}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Ch_status;

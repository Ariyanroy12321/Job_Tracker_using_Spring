
import { useState, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { STATUS_META, reducedMotion } from "./status";
import axios from "axios";

const Ch_status = ({id}) => {
  const [showOptions, setShowOptions] = useState(false);

  const menuRef = useRef(null);

  useLayoutEffect(() => {
    if (!showOptions || reducedMotion()) return;
    const tween = gsap.from(menuRef.current, {
      opacity: 0, y: -8, scale: 0.95, transformOrigin: "top right", duration: 0.25, ease: "power2.out",
    });
    return () => tween.revert();
  }, [showOptions]);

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
    <div className="relative" onKeyDown={(e) => e.key === "Escape" && setShowOptions(false)}>
      <button
        onClick={() => setShowOptions(!showOptions)}
        aria-expanded={showOptions}
        className="neu-btn text-xs"
      >
        Change status
      </button>

      {showOptions && (
        <div ref={menuRef} className="absolute right-0 top-full z-50 mt-3 flex w-40 flex-col gap-1 rounded-2xl bg-base p-2 shadow-raised">
          {statuses.map((status) => (
            <button
              key={status}
              onClick={() => {
                updateStatus(status);
                console.log(status);
                setShowOptions(false);
              }}
              className="flex items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-bold hover:shadow-pressed-sm"
            >
              <span className={`size-2 rounded-full ${STATUS_META[status].bg}`} />
              {STATUS_META[status].label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Ch_status;

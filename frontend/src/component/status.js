// Presentation only: how each backend status looks on screen.
export const STATUS_META = {
  APPLIED: { label: "Applied", text: "text-applied", bg: "bg-applied", step: 1 },
  INTERVIEW: { label: "Interview", text: "text-interview", bg: "bg-interview", step: 2 },
  ACCEPTED: { label: "Accepted", text: "text-accepted", bg: "bg-accepted", step: 3 },
  REJECTED: { label: "Rejected", text: "text-rejected", bg: "bg-rejected", step: 3 },
};

export const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

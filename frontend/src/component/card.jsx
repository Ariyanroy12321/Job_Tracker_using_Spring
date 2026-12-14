import Ch_status from "./ch_status";
import Edit from "./edit";


const STATUS_STYLES = {
  APPLIED: "bg-sky-400/20 text-sky-100 border-sky-300/40",
  INTERVIEW: "bg-amber-400/20 text-amber-100 border-amber-300/40",
  OFFER: "bg-emerald-400/20 text-emerald-100 border-emerald-300/40",
  REJECTED: "bg-rose-400/20 text-rose-100 border-rose-300/40",
};

const formatSalary = (salary) =>
  salary == null
    ? "Not disclosed"
    : new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      }).format(salary);

const formatDate = (date) =>
  date
    ? new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "—";

export default function JobCard({ job }) {
  const {
    companyName,
    jobTitle,
    location,
    salary,
    applicationDate,
    status,
    jobDescription,
  } = job;

  return (
    <article className="relative flex w-full max-w-sm flex-col gap-5 overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-6 text-white shadow-xl shadow-black/20 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white/15 hover:shadow-2xl">
      {/* Top highlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />

      <header className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/30 bg-white/20 text-lg font-bold uppercase">
          {companyName?.charAt(0)}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-lg font-semibold">{jobTitle}</h3>
          <p className="truncate text-sm text-white/70">{companyName}</p>
        </div>

        <div className="flex flex-col items-end gap-1">
          <span
          className={`shrink-0 rounded-full border px-3 py-1 text-xs font-medium capitalize ${
            STATUS_STYLES[status] ?? "border-white/30 bg-white/10 text-white"
          }`}
        >
          {status?.replaceAll("_", " ").toLowerCase()}
        </span>

          <div>
            <Ch_status id={job.id} />
          </div>

        </div>

      </header>

      <dl className="grid grid-cols-2 gap-3 text-sm">
        <div className="col-span-2 rounded-2xl border border-white/10 bg-white/10 p-3">
          <dt className="text-xs text-white/60">Location</dt>
          <dd className="truncate font-medium">{location || "—"}</dd>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/10 p-3">
          <dt className="text-xs text-white/60">Salary</dt>
          <dd className="font-medium">{formatSalary(salary)}</dd>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/10 p-3">
          <dt className="text-xs text-white/60">Applied on</dt>
          <dd className="font-medium">{formatDate(applicationDate)}</dd>
        </div>
      </dl>

      {jobDescription && (
        <p className="line-clamp-3 border-t border-white/15 pt-4 text-sm leading-relaxed text-white/75">
          {jobDescription}
        </p>
      )}
      
      <div className="flex justify-end gap-2 ">
        <Edit job={job} />
      </div>

    </article>
  );
}
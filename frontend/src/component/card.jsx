import Ch_status from "./ch_status";
import Edit from "./edit";
import { STATUS_META } from "./status";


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

  const meta = STATUS_META[status] ?? { label: status, text: "text-muted", bg: "bg-muted", step: 0 };

  return (
    <article data-card className="flex min-w-0 flex-col gap-5 rounded-[2rem] p-6 shadow-raised">
      <header className="flex items-start gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-full text-lg font-extrabold uppercase text-accent shadow-pressed-sm">
          {companyName?.charAt(0)}
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="break-words text-lg font-extrabold leading-snug">{jobTitle}</h2>
          <p className="break-words text-sm font-medium text-muted">{companyName}</p>
        </div>
      </header>

      {/* Progress: applied, interview, decision */}
      <div>
        <div className="flex gap-1.5 rounded-full p-1.5 shadow-pressed-sm" aria-hidden="true">
          {[1, 2, 3].map((step) => (
            <span key={step} className="h-1.5 flex-1 overflow-hidden rounded-full">
              <span
                className={`block h-full origin-left transition-transform duration-500 motion-reduce:transition-none ${meta.bg} ${
                  step <= meta.step ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </span>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between gap-3">
          <span className={`text-sm font-extrabold ${meta.text}`}>{meta.label}</span>
          <Ch_status id={job.id} />
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
        <div className="col-span-2">
          <dt className="text-xs text-muted">Location</dt>
          <dd className="break-words font-bold">{location || "—"}</dd>
        </div>
        <div>
          <dt className="text-xs text-muted">Salary</dt>
          <dd className="font-bold">{formatSalary(salary)}</dd>
        </div>
        <div>
          <dt className="text-xs text-muted">Applied on</dt>
          <dd className="font-bold">{formatDate(applicationDate)}</dd>
        </div>
      </dl>

      {jobDescription && (
        <p className="line-clamp-3 text-sm leading-relaxed text-muted">{jobDescription}</p>
      )}

      <div className="flex justify-end">
        <Edit job={job} />
      </div>
    </article>
  );
}

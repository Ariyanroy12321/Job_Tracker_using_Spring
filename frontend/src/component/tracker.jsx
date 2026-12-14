import { useState, useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import axios from "axios";
import JobCard from './card';
import { STATUS_META, reducedMotion } from './status';

const Tracker = () => {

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


  const gridRef = useRef(null);
  const thumbRef = useRef(null);
  const tabRefs = useRef({});

  // Slide the raised thumb under the selected filter (and keep it there on resize).
  useLayoutEffect(() => {
    const place = (duration) => {
      const tab = tabRefs.current[status];
      gsap.to(thumbRef.current, {
        x: tab.offsetLeft,
        y: tab.offsetTop,
        width: tab.offsetWidth,
        height: tab.offsetHeight,
        duration: reducedMotion() ? 0 : duration,
        ease: "power3.out",
        overwrite: true,
      });
    };
    place(0.45);
    const observer = new ResizeObserver(() => place(0));
    Object.values(tabRefs.current).forEach((tab) => observer.observe(tab));
    return () => observer.disconnect();
  }, [status]);

  // Deal the cards in on first load and on filter change. Not tied to `job`,
  // so the one-second refresh never replays it.
  useLayoutEffect(() => {
    if (loading || reducedMotion()) return;
    const ctx = gsap.context(() => {
      const cards = gridRef.current.querySelectorAll("[data-card]");
      if (!cards.length) return;
      gsap.from(cards, {
        opacity: 0,
        y: 24,
        duration: 0.5,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, gridRef);
    return () => ctx.revert();
  }, [loading, status]);

  const countFor = (st) =>
    st === "ALL" ? job.length : job.filter((j) => j.status === st).length;

  const notice = (title, hint) => (
    <div className="col-span-full mx-auto max-w-md rounded-3xl p-10 text-center shadow-pressed">
      <p className="text-lg font-bold">{title}</p>
      {hint && <p className="mt-1 text-sm text-muted">{hint}</p>}
    </div>
  );

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
        My job applications
      </h1>

      <nav
        aria-label="Filter by status"
        className="relative mt-8 flex w-fit max-w-full flex-wrap gap-1 rounded-3xl p-2 shadow-pressed"
      >
        <span
          ref={thumbRef}
          aria-hidden="true"
          className="absolute left-0 top-0 rounded-2xl shadow-raised-sm"
        />
        {statuscard.map((st) => (
          <button
            key={st}
            ref={(el) => {
              tabRefs.current[st] = el;
            }}
            aria-pressed={status === st}
            onClick={() => {
              setStatus(st);
              console.log(st);
            }}
            className={`relative flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-bold transition-colors ${
              status === st ? "text-accent" : "text-muted hover:text-ink"
            }`}
          >
            {STATUS_META[st]?.label ?? "All"}
            <span className="min-w-6 rounded-full px-1.5 text-xs tabular-nums shadow-pressed-sm">
              {countFor(st)}
            </span>
          </button>
        ))}
      </nav>

      <div
        ref={gridRef}
        className="mt-10 grid items-start gap-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        {loading
          ? notice("Loading your applications…")
          : error
            ? notice("Couldn't load your applications", `${error.message}. Check that the server is running on port 8080.`)
            : filterJob.length === 0
              ? notice("No applications here", status === "ALL" ? "Applications you add will show up here." : "Pick another status to see more.")
              : filterJob.map((j) => <JobCard key={j.id} job={j} />)}
      </div>
    </main>
  );
};

export default Tracker

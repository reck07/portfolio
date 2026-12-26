import { useCallback, useLayoutEffect, useRef, useState } from "react";

const journey = [
  {
    year: "2023–24",
    title: "IoT and Automation Intern",
    org: "GTTC Kalaburagi",
    detail: "Built sensor-based automation workflows. Grade A.",
  },
  {
    year: "2024–25",
    title: "Cloud and DevOps Intern",
    org: "Rooman Technologies",
    detail: "Built a backup and recovery system on IBM Cloud in a team of four.",
  },
  {
    year: "2025",
    title: "B.E. Computer Science and Design",
    org: "PDA College of Engineering",
  },
  {
    year: "2025",
    title: "Python Full Stack Training",
    org: "QSpiders, Mumbai",
  },
  {
    year: "2025–26",
    title: "Freelance Developer",
    org: "Client web and ML projects",
  },
  {
    year: "2026–present",
    title: "Analyst",
    org: "eClerx Services, Mumbai",
    points: [
      "Understand the question — confirm what is needed, the time period and the deadline with the manager or team",
      "Get the data from databases with SQL, or collect Excel and CSV files",
      "Clean it — remove duplicates, fix formats and handle missing or wrong values",
      "Check it — match totals against the source so nothing is lost or double-counted",
      "Analyse it with Pivot Tables, SQL or Python to compare groups and spot trends and unusual values",
      "Visualise it — build charts or a Power BI dashboard that answers the question clearly",
      "Report findings in simple words — what happened, why it probably happened and what to do next",
      "Maintain daily or weekly MIS reports, fix errors and handle follow-up questions",
    ],
    nda: "Work details are limited due to confidentiality.",
    current: true,
  },
];

function Journey() {
  const listRef = useRef(null);
  const dotRefs = useRef([]);
  const [line, setLine] = useState({ path: "", width: 0, height: 0 });

  // Draw a wobbly hand-drawn line through the measured centres of the year dots.
  const measure = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const box = list.getBoundingClientRect();
    const dots = dotRefs.current.filter(Boolean);
    if (dots.length < 2 || box.width === 0) return;

    const points = dots.map((dot) => {
      const rect = dot.getBoundingClientRect();
      return {
        x: rect.left + rect.width / 2 - box.left,
        y: rect.top + rect.height / 2 - box.top,
      };
    });

    let path = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
    for (let i = 1; i < points.length; i += 1) {
      const from = points[i - 1];
      const to = points[i];
      const dy = to.y - from.y;
      const sway = i % 2 === 0 ? 15 : -15;
      const c1x = from.x + sway;
      const c1y = from.y + dy * 0.3;
      const c2x = to.x - sway;
      const c2y = from.y + dy * 0.7;
      path += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${to.x.toFixed(1)} ${to.y.toFixed(1)}`;
    }

    setLine({ path, width: box.width, height: box.height });
  }, []);

  useLayoutEffect(() => {
    measure();

    const list = listRef.current;
    if (!list) return undefined;

    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };

    let observer;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(schedule);
      observer.observe(list);
    }
    window.addEventListener("resize", schedule);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(schedule).catch(() => {});
    }

    return () => {
      cancelAnimationFrame(frame);
      if (observer) observer.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, [measure]);

  return (
    <section id="journey" className="section journey" aria-labelledby="journey-title">
      <div className="container">
        <span className="eyebrow">Journey</span>
        <h2 id="journey-title" className="section-title">
          My walk and growth.
        </h2>
        <p className="section-lead">
          Oldest first — the internships, training and roles that shaped how I build.
        </p>

        <ol className="timeline" ref={listRef}>
          {line.path && (
            <svg
              className="timeline-line"
              width={line.width}
              height={line.height}
              viewBox={`0 0 ${line.width} ${line.height}`}
              fill="none"
              aria-hidden="true"
              focusable="false"
            >
              <path d={line.path} stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}

          {journey.map((item, index) => (
            <li key={`${item.year}-${item.title}`} className={`timeline-item ${item.current ? "is-current" : ""}`}>
              <span className="timeline-year timeline-year--desktop">{item.year}</span>

              <span className="timeline-rail" aria-hidden="true">
                <span
                  className="timeline-dot"
                  ref={(node) => {
                    dotRefs.current[index] = node;
                  }}
                />
              </span>

              <div className="timeline-content">
                <span className="timeline-year timeline-year--mobile">{item.year}</span>
                <h3 className="timeline-title">
                  {item.title}
                  {item.current && <span className="timeline-now">Now</span>}
                </h3>
                <p className="timeline-org">{item.org}</p>
                {item.points && (
                  <ul className="timeline-points">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
                {item.detail && <p className="timeline-detail">{item.detail}</p>}
                {item.nda && <p className="timeline-nda">{item.nda}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Journey;

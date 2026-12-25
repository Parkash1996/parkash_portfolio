import { jobs } from "@/content/experience"
import { copy } from "@/content/site"
export function Experience() {
  return (
    <section className="wrap section history" id="experience">
      <h2>{copy.experience}</h2>
      <div className="jobs">
        <svg aria-hidden="true" width="6" height="100%">
          <defs>
            <mask id="reveal">
              <line stroke="white" strokeWidth="6" x1="3" x2="3" y1="0" y2="100%" />
            </mask>
          </defs>
          <line
            x1="3"
            x2="3"
            y1="0"
            y2="100%"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="6 6"
            mask="url(#reveal)"
          />
        </svg>
        {jobs.map((j, i) => (
          <article className="job" id={"job-" + i} key={j.employer}>
            <div>
              <h3>{j.employer}</h3>
              <strong>{j.title}</strong>
              <p>{j.dates}</p>
            </div>
            <ul className="bullets">
              {j.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

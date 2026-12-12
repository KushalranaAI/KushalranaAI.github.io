import { AnimatePresence } from "motion/react";
import { useCallback } from "react";
import { caseName, cases } from "../data/cases";
import { roles } from "../data/experience";
import { useCaseHash } from "../hooks/useCaseHash";
import { CaseModal } from "./CaseModal";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

const caseIds = cases.map((c) => c.id);
/** Oldest first, so the track reads left to right. */
const track = roles.filter((r) => !r.partTime).reverse();
const alongside = roles.filter((r) => r.partTime);

/**
 * Experience and work in one place: a career track with the systems shipped in each role hanging under it,
 * then the systems themselves. Case studies open in a side panel.
 */
export function Work() {
  const [openId, open] = useCaseHash(caseIds, "work");
  const close = useCallback(() => open(null), [open]);
  const study = cases.find((c) => c.id === openId);

  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="container">
        <header className="section-head">
          <Reveal>
            <p className="eyebrow">01 · Work</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="work-title">
              Four AI systems <em className="serif">in production.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="section-lead">
              Built at Aviara Labs for paying clients. The code is private, so each one opens as a case study: the problem, the
              architecture, the decisions and what it does today.
            </p>
          </Reveal>
        </header>

        <h3 className="subhead track-head">Career</h3>
        <ol className="track">
          {track.map((r, i) => {
            const shipped = cases.filter((c) => r.shipped?.includes(c.id));
            return (
              <li key={r.id} className={`track-stop${i === track.length - 1 ? " is-now" : ""}`}>
                <Reveal delay={i * 0.06} className="track-card">
                  <span className="track-date">{r.date}</span>
                  <b>{r.title.replace("Software Development Engineer", "SDE")}</b>
                  <span className="track-co">
                    {r.company} · {r.place}
                  </span>
                  <p>{r.summary}</p>
                  {shipped.length > 0 && (
                    <ul className="track-shipped" aria-label="Shipped in this role">
                      {shipped.map((c) => (
                        <li key={c.id}>
                          <a href={`#case-${c.id}`}>
                            {caseName(c)} <Icon name="arrow-up-right" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ol>
        {alongside.map((r) => (
          <Reveal key={r.id} className="track-side">
            <span className="track-date">Alongside · part-time · {r.date}</span>
            <b>
              {r.title}, {r.company}
            </b>
            <p>{r.summary}</p>
            {r.link && (
              <a className="btn" href={r.link.href} target="_blank" rel="noopener">
                {r.link.label} <Icon name="arrow-up-right" />
              </a>
            )}
          </Reveal>
        ))}

        <h3 className="subhead">Systems</h3>
        <ol className="case-list" aria-label="Case studies">
          {cases.map((c, i) => (
            <li key={c.id}>
              <Reveal delay={Math.min(i * 0.06, 0.2)}>
                <button type="button" className="case-row" onClick={() => open(c.id)} aria-haspopup="dialog">
                  <span className="case-row-num" aria-hidden="true">
                    {c.num}
                  </span>
                  <span className="case-row-body">
                    <span className="case-row-kind">{c.tags[0]}</span>
                    <span className="case-row-title">{c.title}</span>
                    <span className="case-row-hook">{c.hook}</span>
                    <span className="case-row-metrics">
                      {c.metrics.map((m) => (
                        <span key={m.label}>
                          <b>{m.value}</b> {m.label}
                        </span>
                      ))}
                    </span>
                  </span>
                  <span className="case-row-go" aria-hidden="true">
                    <Icon name="arrow-up-right" />
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <AnimatePresence>{study && <CaseModal key="modal" list={cases} study={study} onClose={close} onSelect={open} />}</AnimatePresence>
    </section>
  );
}

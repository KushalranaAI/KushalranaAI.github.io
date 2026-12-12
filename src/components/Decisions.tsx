import { caseName, cases } from "../data/cases";
import { projectCases } from "../data/projectCases";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

/** [case study id, decision title]. The text itself is read from the case study, so the two cannot drift apart. */
const picks: [string, string][] = [
  ["rms", "How to separate hotel tenants"],
  ["cova", "Where numbers come from"],
  ["relay", "Where the queue lives"],
  ["kynai", "How agents find code"],
];

const all = [...cases, ...projectCases];
const items = picks.flatMap(([id, title]) => {
  const c = all.find((x) => x.id === id);
  const d = c?.decisions?.find((x) => x.title === title);
  return c && d ? [{ c, d }] : [];
});

/** Four real architecture choices, each with the option that lost. Every card opens the case study it comes from. */
export function Decisions() {
  return (
    <section className="section" id="design" aria-labelledby="design-title">
      <div className="container">
        <header className="section-head">
          <Reveal>
            <p className="eyebrow">03 · Decisions</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="design-title">
              How I design, <em className="serif">one trade-off at a time.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="section-lead">Four choices from the systems above, each with the option that lost and why.</p>
          </Reveal>
        </header>

        <ul className="dec-grid">
          {items.map(({ c, d }, i) => (
            <li key={d.title}>
              <Reveal delay={i * 0.06} className="dec">
                <p className="cell-label">{d.title}</p>
                <p className="dec-chose">{d.chose}</p>
                {d.over && (
                  <p className="dec-over">
                    instead of <s>{d.over}</s>
                  </p>
                )}
                <p className="dec-why">{d.why}</p>
                <a className="project-link" href={`#case-${c.id}`}>
                  {caseName(c)} <Icon name="arrow-up-right" />
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

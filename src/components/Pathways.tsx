import { useEffect, useRef, useState } from "react";
import { pathways, route } from "../data/pathways";
import { socials } from "../data/profile";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

function RagVisual() {
  const steps = ["Docs", "Chunk", "Embed", "Hybrid + rerank", "Agents · MCP"];
  return (
    <div className="rag-visual" aria-hidden="true">
      <div className="rag-flow">
        {steps.map((s, i) => (
          <span key={s} className={i === 3 ? "hl" : i === 4 ? "hl2" : ""} style={{ ["--d" as string]: `${i * 0.35}s` }}>
            {s}
          </span>
        ))}
      </div>
      <div className="rag-code">
        <span>$</span> claude mcp add nimbus-docs -- python mcp_servers/docs_server.py
        <br />
        <span>✓</span> 30 days · 15 projects · offline test suite
      </div>
    </div>
  );
}

/** Adds up every stat whose unit matches, e.g. "28 lessons" and "272 topics" for /lessons|topics/. */
const total = (unit: RegExp) =>
  pathways.flatMap((p) => p.stats).reduce((sum, s) => {
    const m = s.match(/^(\d+) (.+)$/);
    return m && unit.test(m[2]!) ? sum + Number(m[1]) : sum;
  }, 0);

const totals = [
  { value: pathways.length, label: "pathways, free and open source" },
  { value: total(/^(lessons|topics)$/), label: "lessons and topics" },
  { value: total(/^(simulations|animations|visualisers)$/), label: "simulations and animations" },
  { value: total(/projects$/), label: "projects to build" },
];

/** Stops grouped by phase, in route order. */
const phases = route.reduce<{ name: string; stops: typeof route }[]>((acc, s) => {
  const last = acc[acc.length - 1];
  if (last?.name === s.phase) last.stops.push(s);
  else acc.push({ name: s.phase, stops: [s] });
  return acc;
}, []);

/** The pathways as one route from foundations to AI engineering: pick a stop, see that course large. */
export function Pathways() {
  // Opens on the newest pathway (first in pathways.ts), wherever it sits on the route.
  const [sel, setSel] = useState(pathways[0]!.id);
  const at = Math.max(0, route.findIndex((s) => s.id === sel));
  const stop = route[at]!;
  const p = pathways.find((x) => x.id === stop.id) ?? pathways[0]!;
  const step = (d: number) => setSel(route[(at + d + route.length) % route.length]!.id);

  // On a narrow screen the route scrolls sideways: keep the chosen stop in view, but never move the page on load.
  const strip = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  useEffect(() => {
    if (!moved.current) {
      moved.current = true;
      return;
    }
    const el = strip.current;
    const btn = el?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (el && btn) el.scrollTo({ left: btn.offsetLeft - el.offsetLeft - el.clientWidth / 2 + btn.clientWidth / 2, behavior: "smooth" });
  }, [sel]);

  return (
    <section className="section" id="learning" aria-labelledby="learning-title">
      <div className="container">
        <header className="section-head">
          <Reveal>
            <p className="eyebrow">04 · Learning</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="learning-title">
              I learn in public, <em className="serif">for free.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="section-lead">
              When I learn a field, I publish the route as an open-source course with runnable projects and simulators, so anyone
              can follow it. Together they make one path from first program to AI engineer.
            </p>
          </Reveal>
        </header>

        <Reveal>
          <ul className="path-totals">
            {totals.map((t) => (
              <li key={t.label}>
                <b>{t.value}</b>
                <span>{t.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="route" ref={strip} role="group" aria-label="Pathways, in the order to take them">
            {phases.map((ph) => (
              <div key={ph.name} className="route-phase" style={{ ["--n" as string]: ph.stops.length }}>
                <p>{ph.name}</p>
                <ol>
                  {ph.stops.map((s) => (
                    <li key={s.id}>
                      <button type="button" className="route-stop" aria-pressed={s.id === stop.id} onClick={() => setSel(s.id)}>
                        <small>{String(route.indexOf(s) + 1).padStart(2, "0")}</small>
                        {s.stop}
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </Reveal>

        <article key={p.id} className="path-lead" aria-live="polite">
          <div className="path-media">{p.image ? <img src={p.image} width={1200} height={750} loading="lazy" alt={p.alt ?? ""} /> : <RagVisual />}</div>
          <div className="path-body">
            <p className="cell-label">
              Stop {at + 1} of {route.length} · {stop.phase}
            </p>
            <h3>{p.title}</h3>
            <p>{p.blurb}</p>
            <ul className="lab-stats">
              {p.stats.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <div className="project-links">
              {p.live && (
                <a className="project-link" href={p.live} target="_blank" rel="noopener">
                  <Icon name="external" /> Start learning
                </a>
              )}
              <a className="project-link" href={p.repo} target="_blank" rel="noopener">
                <Icon name="github" /> Repository
              </a>
            </div>
            <div className="path-nav">
              <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label="Previous pathway">
                <Icon name="chevron-left" />
              </button>
              <span>
                {at + 1} / {route.length}
              </span>
              <button type="button" className="icon-btn" onClick={() => step(1)} aria-label="Next pathway">
                <Icon name="chevron" />
              </button>
            </div>
          </div>
        </article>

        <p className="path-foot">
          All {pathways.length} are free on{" "}
          <a href={socials[0]!.href} target="_blank" rel="noopener">
            GitHub
          </a>
          .
        </p>
      </div>
    </section>
  );
}

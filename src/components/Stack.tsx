import { useState } from "react";
import { caseName } from "../data/cases";
import { alsoUsed, stackLayers, systems, usedIn } from "../data/skills";
import { Icon } from "./Icon";

/**
 * The toolkit drawn as the layers of a system. Every tool is backed by a case study: the small number is how many
 * systems use it, and picking a system lights up its stack across the layers.
 */
export function Stack() {
  const [sel, setSel] = useState<string | null>(null);
  const system = systems.find((c) => c.id === sel);
  const count = system ? stackLayers.flatMap((l) => l.items).filter((it) => usedIn(it).includes(system)).length : 0;

  return (
    <div className="stack">
      <div className="stack-head">
        <h3 className="subhead" id="skills">
          Stack, by layer
        </h3>
        <div className="filters" role="group" aria-label="Show the stack of one system">
          {[{ id: null as string | null, label: "All" }, ...systems.map((c) => ({ id: c.id as string | null, label: caseName(c) }))].map((f) => (
            <button key={f.label} type="button" className={`filter${sel === f.id ? " active" : ""}`} aria-pressed={sel === f.id} onClick={() => setSel(f.id)}>
              {sel === f.id && <span className="filter-pill" />}
              <span>{f.label}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="stack-note" aria-live="polite">
        {system ? (
          <>
            {caseName(system)} uses {count} of these.{" "}
            <a className="project-link" href={`#case-${system.id}`}>
              Open the case study <Icon name="arrow-up-right" />
            </a>
          </>
        ) : (
          "Every tool here is in a case study on this page. The number is how many systems use it. Pick a system to see its stack."
        )}
      </p>

      <ol className={`stack-layers${sel ? " has-sel" : ""}`}>
        {stackLayers.map((l, i) => (
          <li key={l.id}>
            <div className="stack-label">
              <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <b>{l.title}</b>
              <small>{l.note}</small>
            </div>
            <ul className="stack-chips">
              {l.items.map((it) => {
                const used = usedIn(it);
                const on = !sel || used.some((c) => c.id === sel);
                return (
                  <li key={it.name} className={on ? undefined : "is-off"} title={`Used in ${used.map(caseName).join(", ")}`}>
                    {it.name}
                    {!sel && <sup>{used.length}</sup>}
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>

      <p className="stack-also">
        <span>Also used, outside these case studies</span>
        {alsoUsed.join(" · ")}
      </p>
    </div>
  );
}

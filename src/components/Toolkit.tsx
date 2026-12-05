import { toolkit, marquee } from "../content";
import { d } from "../lib/style";

export default function Toolkit() {
  return (
    <section id="toolkit" className="section">
      <div className="wrap">
        <header className="sec-head sec-head--row" data-reveal>
          <div>
            <p className="eyebrow">
              <span className="eyebrow-num">05</span>
              <span className="eyebrow-rule" />
              <span>Toolkit</span>
            </p>
            <h2 className="h-lg">
              The instruments of the <em>craft</em>.
            </h2>
          </div>
          <p className="sec-note">
            Chosen for the job, not the trend — and used with the same care whether the
            deliverable is a notebook or an endpoint.
          </p>
        </header>

        <div className="tool-groups">
          {toolkit.map((group, index) => (
            <div className="tool-group" key={group.group} data-reveal style={d(index * 80)}>
              <h3>
                <span className="tool-dot" aria-hidden="true" />
                {group.group}
              </h3>
              <ul className="tags tags--loose">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marquee, ...marquee].map((item, index) => (
            <span key={`${item}-${index}`}>
              {item}
              <i />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

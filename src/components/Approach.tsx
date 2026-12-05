import { approach } from "../content";
import { d } from "../lib/style";

export default function Approach() {
  return (
    <section id="approach" className="section section--coal">
      <div className="wrap split">
        <div className="split-aside">
          <p className="eyebrow" data-reveal>
            <span className="eyebrow-num">04</span>
            <span className="eyebrow-rule" />
            <span>Approach</span>
          </p>
          <h2 className="h-lg" data-reveal style={d(80)}>
            Method over <em>magic</em>.
          </h2>
          <p className="split-note" data-reveal style={d(160)}>
            A repeatable path from a vague brief to something measurable — the same four moves
            whether the output is a dashboard, a model, or an assistant.
          </p>
        </div>

        <ol className="steps">
          {approach.map((step, index) => (
            <li className="step" key={step.n} data-reveal style={d(index * 90)}>
              <span className="step-num">{step.n}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

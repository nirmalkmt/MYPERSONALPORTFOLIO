import { capabilities } from "../content";
import { d } from "../lib/style";
import { spotlight } from "../hooks";

const icons = [
  // analytics: axes, bars and a trend line
  <svg viewBox="0 0 24 24" key="chart" fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M3.5 19.5h17" strokeLinecap="round" />
    <path d="M6 16V11.5M10 16V7.5M14 16v-3M18 16V9" strokeLinecap="round" />
    <path d="M5.5 8.5l4-3 3.5 2.2L19 3.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
  </svg>,
  // ML: node graph
  <svg viewBox="0 0 24 24" key="graph" fill="none" stroke="currentColor" strokeWidth="1.2">
    <circle cx="5" cy="7" r="2.1" />
    <circle cx="5" cy="17" r="2.1" />
    <circle cx="12.5" cy="12" r="2.3" />
    <circle cx="19.5" cy="6.5" r="2.1" />
    <circle cx="19.5" cy="17.5" r="2.1" />
    <path d="M7 8l3.4 2.6M7 16l3.4-2.6M14.7 10.7l3-3M14.7 13.3l3 3" opacity="0.65" />
  </svg>,
  // GenAI: spark
  <svg viewBox="0 0 24 24" key="spark" fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M12 3.2l1.85 5.35L19.2 10.4l-5.35 1.85L12 17.6l-1.85-5.35L4.8 10.4l5.35-1.85z" strokeLinejoin="round" />
    <path d="M18.4 16.4l.75 2.1 2.1.75-2.1.75-.75 2.1-.75-2.1-2.1-.75 2.1-.75z" opacity="0.65" />
  </svg>,
];

export default function Expertise() {
  return (
    <section id="expertise" className="section section--coal">
      <div className="wrap">
        <header className="sec-head sec-head--row" data-reveal>
          <div>
            <p className="eyebrow">
              <span className="eyebrow-num">02</span>
              <span className="eyebrow-rule" />
              <span>Expertise</span>
            </p>
            <h2 className="h-lg">
              Three disciplines, <em>one</em> standard.
            </h2>
          </div>
          <p className="sec-note">
            Analysis that explains, models that generalise, and AI systems that stay grounded
            in your data.
          </p>
        </header>

        <div className="expertise-grid">
          {capabilities.map((item, index) => (
            <article
              key={item.n}
              className="card"
              data-reveal
              style={d(index * 110)}
              onPointerMove={spotlight}
            >
              <span className="card-num">{item.n}</span>
              <span className="card-icon" aria-hidden="true">
                {icons[index]}
              </span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <ul className="tags">
                {item.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

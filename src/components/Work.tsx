import { work } from "../content";
import { d } from "../lib/style";

export default function Work() {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <header className="sec-head" data-reveal>
          <p className="eyebrow">
            <span className="eyebrow-num">03</span>
            <span className="eyebrow-rule" />
            <span>Work</span>
          </p>
          <h2 className="h-lg">
            From question to <em>deployed</em> answer.
          </h2>
        </header>

        <div className="work-list">
          {work.map((item, index) => (
            <article key={item.n} className="work-row" data-reveal style={d(index * 90)}>
              <div className="work-index">
                <span>{item.n}</span>
                <span className="work-kicker">{item.kicker}</span>
              </div>
              <div className="work-body">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
              <ul className="work-tags">
                {item.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="work-note" data-reveal>
          Detailed case studies and write-ups are available on request.
        </p>
      </div>
    </section>
  );
}

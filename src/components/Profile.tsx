import { profile, principles } from "../content";
import { d } from "../lib/style";

export default function Profile() {
  return (
    <section id="profile" className="section">
      <div className="wrap">
        <header className="sec-head" data-reveal>
          <p className="eyebrow">
            <span className="eyebrow-num">01</span>
            <span className="eyebrow-rule" />
            <span>Profile</span>
          </p>
          <h2 className="h-lg">
            Data, models, and the <em>discipline</em> to ship them.
          </h2>
        </header>

        <div className="profile-grid">
          <div className="profile-copy">
            <p className="lead" data-reveal style={d(80)}>
              I’m {profile.name} — a data analyst and machine learning engineer who also
              builds with generative AI.
            </p>
            <p data-reveal style={d(160)}>
              My work sits between the spreadsheet and the model endpoint: framing the right
              question, earning trust in the numbers, and then taking a model far enough that
              it changes what a team does on Monday morning.
            </p>
            <p data-reveal style={d(240)}>
              I care about clean methodology, honest evaluation, and interfaces that make
              complex results feel obvious. Whether it is a dashboard an executive opens every
              morning or an LLM workflow that removes an hour of manual work a day, the
              standard is the same: it has to be right, and it has to be usable.
            </p>
            <p className="profile-sign" data-reveal style={d(300)}>
              <span aria-hidden="true">—</span> {profile.firstName} {profile.lastName}
            </p>
          </div>

          <aside className="profile-aside" data-reveal style={d(200)}>
            <h3>How I work</h3>
            {principles.map((item) => (
              <div className="principle" key={item.n}>
                <span className="principle-num">{item.n}</span>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.body}</p>
                </div>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}

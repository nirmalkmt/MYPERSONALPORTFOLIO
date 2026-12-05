/**
 * All copy for the portfolio lives here, so nothing has to be hunted down in JSX.
 *
 * NOTE: replace `profile.email` with the real address before sharing the site,
 * and add social links to `profile.socials` when you have the URLs.
 */

export const profile = {
  name: "Nirmal Kumawat",
  firstName: "Nirmal",
  lastName: "Kumawat",
  initials: "NK",
  roles: ["Data Analyst", "Machine Learning Engineer", "Generative AI Developer"],
  eyebrow: "Portfolio",
  year: "2026",
  lede:
    "I work where analytics, machine learning and generative AI meet — turning raw, unruly data into clear decisions, and model capability into products people keep using.",
  email: "hello@nirmalkumawat.dev",
  socials: [] as { label: string; href: string }[],
  footerLine: "Designed and built with care.",
};

export const heroMeta = [
  { label: "Discipline", value: "Data · Machine Learning · Generative AI" },
  { label: "Toolkit", value: "Python · SQL · PyTorch · LLM systems" },
  { label: "Focus", value: "Analytics in production, grounded AI" },
];

export const principles = [
  {
    n: "01",
    title: "Clarity over cleverness",
    body: "If a stakeholder cannot repeat the result to someone else, the analysis is not finished.",
  },
  {
    n: "02",
    title: "Evidence over intuition",
    body: "Baselines, honest validation and error bars before anything is allowed to be called an insight.",
  },
  {
    n: "03",
    title: "Shipping over slides",
    body: "Work that runs, is measured and is maintained — not a deck that dies after the readout.",
  },
];

export const capabilities = [
  {
    n: "01",
    title: "Data analytics & decision intelligence",
    body:
      "From raw tables to a decision: SQL modelling, exploratory analysis, metric design and dashboards that survive scrutiny in a boardroom.",
    tags: ["SQL", "Python", "pandas", "Data modelling", "Power BI", "Tableau", "A/B testing", "Visualisation"],
  },
  {
    n: "02",
    title: "Machine learning engineering",
    body:
      "Feature pipelines, training and honest evaluation for supervised learning, forecasting and ranking — packaged so they can be served, monitored and improved.",
    tags: ["scikit-learn", "PyTorch", "XGBoost", "Feature engineering", "Model evaluation", "Time-series", "MLOps"],
  },
  {
    n: "03",
    title: "Generative AI development",
    body:
      "LLM applications that are grounded and measurable: retrieval-augmented assistants, structured extraction, prompt and agent design, with evaluation and cost control.",
    tags: ["LLM APIs", "RAG", "LangChain", "Vector databases", "Prompt engineering", "Fine-tuning", "Evaluation"],
  },
];

export const work = [
  {
    n: "01",
    kicker: "Analytics",
    title: "Analytics that answer the question",
    body:
      "Dashboards and analyses built backwards from the decision being made — metric definitions that agree, cohort and funnel work that explains movement, and a narrative that turns a chart into a next step.",
    tags: ["SQL", "Python", "BI", "Experimentation"],
  },
  {
    n: "02",
    kicker: "Machine learning",
    title: "Models that earn their place",
    body:
      "Problem framing, feature design and validation that mirrors production, then a deployment path a small team can actually maintain. Forecasting, scoring and ranking applied where they change the outcome.",
    tags: ["Feature pipelines", "Validation", "Forecasting", "Serving"],
  },
  {
    n: "03",
    kicker: "Generative AI",
    title: "Generative AI with guardrails",
    body:
      "Retrieval-grounded assistants, document intelligence and agentic workflows — evaluated against real tasks, instrumented for latency and cost, and designed around the people who will use them daily.",
    tags: ["RAG", "LLM evaluation", "Agents", "Orchestration"],
  },
];

export const approach = [
  {
    n: "01",
    title: "Frame",
    body:
      "Start with the decision, not the dataset. Define the question, the metric that will move, and what a wrong answer would cost.",
  },
  {
    n: "02",
    title: "Explore",
    body:
      "Get close to the data: profiling, quality checks and the patterns that only appear once the assumptions are set aside.",
  },
  {
    n: "03",
    title: "Model",
    body:
      "Simple baselines first, then complexity only where it pays for itself. Validation that mirrors production, reported without theatre.",
  },
  {
    n: "04",
    title: "Ship",
    body:
      "Deploy, instrument, explain. A model nobody trusts is a model that is not working — clarity is part of the deliverable.",
  },
];

export const toolkit = [
  {
    group: "Data & analytics",
    items: ["SQL", "Python", "pandas", "NumPy", "Power BI", "Tableau", "Statistics", "A/B testing"],
  },
  {
    group: "Machine learning",
    items: ["scikit-learn", "XGBoost", "PyTorch", "Feature engineering", "Forecasting", "Model evaluation", "MLOps"],
  },
  {
    group: "Generative AI",
    items: ["LLM APIs", "LangChain", "RAG", "Vector databases", "Prompt engineering", "Fine-tuning", "Agent workflows"],
  },
  {
    group: "Engineering",
    items: ["Git", "Docker", "FastAPI", "Streamlit", "Jupyter", "Linux"],
  },
];

export const marquee = [
  "SQL",
  "Python",
  "PyTorch",
  "scikit-learn",
  "RAG",
  "LangChain",
  "Power BI",
  "Tableau",
  "FastAPI",
  "Docker",
  "LLM APIs",
  "Vector databases",
  "pandas",
  "XGBoost",
];

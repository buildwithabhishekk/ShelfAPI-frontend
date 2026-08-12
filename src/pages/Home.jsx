import { Link } from 'react-router-dom';
import './Home.css';

const STEPS = [
  { n: 1, title: 'Create an account', desc: 'Sign up with your email — takes a few seconds.' },
  { n: 2, title: 'Create documents', desc: 'Add a title, description, and tags. File attachments are on the way.' },
  { n: 3, title: 'Search and organize', desc: 'Find anything by keyword, date, or tag — no folders to manage.' },
  { n: 4, title: 'Update or remove', desc: 'Edit or delete a document any time, right from its page.' },
];

// Deliberately answerable from what's actually true about the product today
// — no pricing/roadmap claims invented for the sake of a rounder FAQ list.
const FAQS = [
  {
    q: 'What is ShelfAPI?',
    a: 'A simple, searchable home for your documents — create, tag, and find them in seconds.',
  },
  {
    q: 'Is my data private to my account?',
    a: "Yes — every document belongs to your account only, and you'll need to be logged in to view, create, or edit anything.",
  },
  {
    q: 'How do I organize my documents?',
    a: 'With tags and keyword search — no folder structure to plan out ahead of time.',
  },
  {
    q: 'Can I attach files to a document?',
    a: "Not yet — this is on the roadmap. Today, documents are title, description, and tags.",
  },
  {
    q: 'Do I need to install anything?',
    a: "No — ShelfAPI runs in your browser. There's nothing to download.",
  },
  {
    q: 'Is there an API I can use directly?',
    a: 'Yes — this app is a client of the same REST API described in the project\u2019s API documentation.',
  },
];

const ENGINEERING_LAYERS = [
  { name: 'Frontend', desc: 'React SPA — talks to the API over REST, never touches the database directly.' },
  { name: 'REST API', desc: 'A defined HTTP contract between frontend and backend — every request and response follows it.' },
  { name: 'NestJS Backend', desc: 'Handles authentication, validation, and business logic before anything reaches storage.' },
  { name: 'PostgreSQL / Redis / AWS', desc: 'PostgreSQL for durable document storage, Redis for fast lookups, AWS for hosting.' },
];

export default function Home() {
  return (
    <div className="home">
      <section className="hero container">
        <h1>A simple, searchable home for your documents.</h1>
        <p className="hero-sub">Create, tag, and find your documents in seconds — no folders to manage.</p>
        <div className="hero-ctas">
          <Link to="/auth" className="btn btn-primary">
            Get Started
          </Link>
          <Link to="/docs" className="btn btn-secondary">
            Search Documents
          </Link>
        </div>
      </section>

      <section className="how-it-works container">
        <h2>How it works</h2>
        <div className="steps-grid">
          {STEPS.map((step) => (
            <div className="step-card" key={step.n}>
              <div className="step-number">{step.n}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="faq container">
        <h2>Frequently asked questions</h2>
        <div className="faq-list">
          {FAQS.map((item) => (
            <details className="faq-item" key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="engineering container">
        <h2>How it's built</h2>
        <div className="engineering-flow">
          {ENGINEERING_LAYERS.map((layer, i) => (
            <div className="engineering-step" key={layer.name}>
              <div className="engineering-card">
                <h4>{layer.name}</h4>
                <p>{layer.desc}</p>
              </div>
              {i < ENGINEERING_LAYERS.length - 1 && <div className="engineering-arrow">↓</div>}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

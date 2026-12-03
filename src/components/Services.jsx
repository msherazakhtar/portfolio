import React from 'react';
import './Services.css';

export default function Services() {
  const servicesList = [
    {
      id: '01',
      title: 'What to Learn: The Industry Roadmap',
      description: 'Cut through tutorial hell and tech-stack overwhelm. I outline the core computer science fundamentals, backend frameworks (like Spring Boot), and production tools that companies actually hire for today.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 19.5V5.5l6-2 6 2 6-2v14l-6 2-6-2-6 2Z" />
          <path d="M9 3.5v14M15 5.5v14M5.5 14l3-3 3 2 4-4 3 1" />
        </svg>
      )
    },
    {
      id: '02',
      title: 'How to Learn It: Deep Hands-On Practice',
      description: 'Move beyond copy-pasting code snippets. Master systematic problem-solving, clean code conventions, building production-ready architectures from scratch, and debugging complex runtime issues like a senior engineer.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2.5" y="3.5" width="19" height="17" rx="3" />
          <path d="M2.5 8h19M7 5.75h.01M10 5.75h.01M9 12l-3 2.5 3 2.5m6-5 3 2.5-3 2.5m-2-6-2 7" />
        </svg>
      )
    },
    {
      id: '03',
      title: 'Why to Learn It: Architectural Reasoning',
      description: 'Understand the "why" behind engineering choices: database normalization vs performance, monolithic vs microservice tradeoffs, security standards, and why companies pay top dollar for engineers who think in systems.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="9" y="2.5" width="6" height="5" rx="1" />
          <rect x="2.5" y="16.5" width="6" height="5" rx="1" />
          <rect x="15.5" y="16.5" width="6" height="5" rx="1" />
          <path d="M12 7.5v4m0 0H5.5v5m6.5-5h6.5v5" />
        </svg>
      )
    },
    {
      id: '04',
      title: '1-on-1 Code Reviews & FYP Guidance',
      description: 'Get senior-level code reviews on your personal repositories and Final Year Projects (FYP). Receive line-by-line constructive feedback on API design, database schemas, code smells, and performance optimization.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 3.5h8l3 3v14H5v-17h3Z" />
          <path d="M15.5 3.5v4h3.5M8 11h6m-6 4h3" />
          <path d="m14 16.5 2 2 4-4" />
        </svg>
      )
    },
    {
      id: '05',
      title: 'Technical Interviews & Portfolio Polish',
      description: 'Transform your GitHub profile from academic assignments into an impressive engineering portfolio. Learn how to articulate technical trade-offs and communicate with clarity during interviews.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="6" width="18" height="15" rx="2" />
          <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12h18m-12 0v2h6v-2" />
        </svg>
      )
    },
    {
      id: '06',
      title: 'Startup Engineering & Featstack Insights',
      description: 'Gain firsthand lessons from building my own tech startup, Featstack. Understand how real software teams plan features, ship to production, iterate rapidly, and solve genuine customer problems.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3 3 7.5v9L12 21l9-4.5v-9L12 3Z" />
          <path d="m3 7.5 9 4.5 9-4.5M12 12v9M8 5l9 4.5" />
        </svg>
      )
    }
  ];

  return (
    <section id="services" className="services-section">
      <div className="container">
        {/* Header Title */}
        <div className="services-header reveal-element">
          <h2 className="services-title">How I Guide Your Growth</h2>
          <p className="services-subtitle">
            A structured mentorship framework answering the 3 critical questions of tech growth: What to learn, How to master it, and Why it matters in production.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="services-grid">
          {servicesList.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-number">{service.id}</div>
              <div className="service-icon-wrapper">{service.icon}</div>
              <div className="service-info">
                <h3 className="service-name">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

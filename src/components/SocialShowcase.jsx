import React from 'react';
import './SocialShowcase.css';

export default function SocialShowcase() {
  const reels = [
    {
      id: 'reel-1',
      tag: 'Career Journey',
      title: 'From Unskilled Student to Technical Team Lead',
      desc: 'My journey from sixth-semester student to technical team lead.',
      link: 'https://www.instagram.com/evolvewithsheraz/reel/Df4hVYDMAlP/',
      image: '/reels/reel1.png',
      badge: 'Career Story'
    },
    {
      id: 'reel-2',
      tag: 'Internship Advice',
      title: "Why You Can't Get an Internship",
      desc: 'Practical advice on improving your chances of getting an internship.',
      link: 'https://www.instagram.com/evolvewithsheraz/reel/DeOGxNQMjAU/',
      image: '/reels/reel2.png',
      badge: 'Career Tips'
    },
    {
      id: 'reel-3',
      tag: 'What to Learn',
      title: 'Top 10 Career Paths for CS/IT Students',
      desc: 'A breakdown of career paths for CS and IT students.',
      link: 'https://www.instagram.com/evolvewithsheraz/reel/DeGwnG9MdlF/',
      image: '/reels/reel3.png',
      badge: 'Career Paths'
    }
  ];

  return (
    <section id="content" className="social-showcase-section">
      <div className="container">
        {/* Section Header */}
        <div className="social-showcase-header">
          <div className="instagram-brand-pill">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
            <span>Instagram Mentorship & Reels</span>
          </div>

          <h2 className="social-showcase-title">
            Watch Daily Guidance on <span className="highlight-instagram">@evolvewithsheraz</span>
          </h2>

          <p className="social-showcase-subtitle">
            Direct, actionable reels answering what to learn, how to master it, and how to kickstart your tech career.
          </p>
        </div>

        {/* Vertical Instagram Reels Grid */}
        <div className="reels-vertical-grid">
          {reels.map((reel) => (
            <a
              key={reel.id}
              href={reel.link}
              target="_blank"
              rel="noopener noreferrer"
              className="vertical-reel-card"
            >
              {/* Actual Instagram Reel Thumbnail Image */}
              <div className="reel-media-wrapper">
                <img
                  src={reel.image}
                  alt={reel.title}
                  className="reel-background-img"
                  loading="lazy"
                />
              </div>

              {/* Creator profile */}
              <div className="reel-top-bar">
                <div className="reel-creator-row">
                  <img src="/profile.png" alt="" className="reel-creator-avatar" />
                  <span className="reel-creator-handle">@evolvewithsheraz</span>
                </div>
              </div>

              <div className="reel-center-play" aria-hidden="true">
                <span className="reel-play-btn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="7 4 20 12 7 20 7 4" />
                  </svg>
                </span>
              </div>

            </a>
          ))}
        </div>

        {/* Follow Button */}
        <div className="social-showcase-cta reveal-element">
          <a
            href="https://www.instagram.com/evolvewithsheraz/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-filled-orange"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
            Follow @evolvewithsheraz for Daily Roadmaps
          </a>
        </div>
      </div>
    </section>
  );
}

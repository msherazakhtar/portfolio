import React, { useEffect, useRef } from 'react';
import './Testimonials.css';

export default function Testimonials() {
  const sectionRef = useRef(null);
  useEffect(() => {
    const section = sectionRef.current;
    const cards = [...section.querySelectorAll('.testimonial-card')];
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame;
    const update = () => {
      frame = null;
      const sectionTop = section.getBoundingClientRect().top;
      const distance = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -sectionTop / distance));
      cards.forEach((card, index) => {
        const arrival = Math.max(0, Math.min(1, progress * (cards.length + 1) - index - 0.35));
        const eased = arrival * arrival * (3 - 2 * arrival);
        const angle = [-3, 2, -1, -4][index];
        card.style.transform = motion.matches ? '' :
          `translateY(${(1 - eased) * (window.innerHeight + 100)}px) rotate(${angle + (1 - eased) * 8}deg)`;
        card.style.opacity = motion.matches ? '' : String(Math.min(1, arrival * 4));
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    motion.addEventListener('change', schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      motion.removeEventListener('change', schedule);
    };
  }, []);
  const feedbackList = [
    {
      name: 'Wasi Haider',
      role: 'Lecturer, Computer Science',
      quote: 'Heartfelt thanks to Mr. Sheraz Akhtar for his invaluable efforts in the FYP Headstart Program. His guidance provided our students with the structured backend support they needed.'
    },
    {
      name: 'Afshan Qasim',
      role: 'BS(IT) Student',
      quote: 'A huge thank you to Sir Sheraz for teaching us these core backend skills. The past few weeks have been an incredible learning journey, taking us from absolute basics to advanced configurations.'
    },
    {
      name: 'Uneeb Ahmed',
      role: 'Android Developer',
      quote: "This program was a game-changer. With Sir Sheraz's guidance I confidently chose Spring Boot, and it opened the door to so many backend learnings that now accelerate my mobile work."
    },
    {
      name: 'Kashaf Zahra',
      role: 'Frontend Developer',
      quote: 'Under Sir Sheraz\'s mentorship I learned how to stay disciplined and consistent. From APIs and databases to authentication—every session gave me something new and practical.'
    }
  ];

  return (
    <section id="testimonials" ref={sectionRef} className="testimonials-section">
      <div className="container testimonials-stage">
        {/* Header Title */}
        <div className="testimonials-header">
          <h2 className="testimonials-title">Mentorship Impact & Stories</h2>
          <p className="testimonials-subtitle">
            Real feedback from students, working developers, and university faculty transformed through structured guidance.
          </p>
        </div>

        {/* Testimonials Grid/Scroll */}
        <div className="testimonials-grid">
          {feedbackList.map((item, idx) => (
            <div key={idx} className="testimonial-card" style={{ zIndex: idx + 1 }}>
              <blockquote className="testimonial-quote">
                "{item.quote}"
              </blockquote>
              <div className="testimonial-author">
                <h3 className="testimonial-name">{item.name}</h3>
                <span className="testimonial-role">{item.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

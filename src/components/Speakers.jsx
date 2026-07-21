import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const speakers = [
  {
    name: 'Dr. Jane Doe',
    title: 'AI Research Scientist, Google',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    topic: 'The Future of Ethical AI',
  },
  {
    name: 'John Smith',
    title: 'Founder, TechForGood',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    topic: 'Building AI Solutions for Social Impact',
  },
  {
    name: 'Sarah Lee',
    title: 'Machine Learning Lead',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    topic: 'Optimizing Models for Real-world Data',
  },
];

export default function Speakers() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="speakers" ref={ref} style={{ padding: '8rem 0', position: 'relative' }}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}
        >
          <div className="section-label">
            <span className="material-symbols-rounded" style={{ fontSize: '0.9rem' }}>record_voice_over</span>
            Guest Speakers
          </div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{ textAlign: 'center', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, marginBottom: '1rem' }}
        >
          Learn from <span className="gradient-text">Industry Leaders</span>
        </motion.h2>

        <motion.p
           initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
           transition={{ duration: 0.6, delay: 0.2 }}
           style={{ textAlign: 'center', color: 'rgba(255,255,255,0.6)', marginBottom: '4rem', maxWidth: '600px', margin: '0 auto 4rem' }}
        >
          Gain insights from experts who are shaping the future of AI.
        </motion.p>

        <div className="speakers-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem',
        }}>
          {speakers.map((speaker, i) => (
            <motion.div
              key={speaker.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '24px',
                overflow: 'hidden',
                transition: 'transform 0.3s ease, border-color 0.3s ease',
                cursor: 'pointer',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.borderColor = 'rgba(66,133,244,0.3)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
              }}
            >
              <div style={{ height: '240px', overflow: 'hidden' }}>
                <img
                  src={speaker.image}
                  alt={speaker.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(30%) contrast(1.1)' }}
                />
              </div>
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#fff', marginBottom: '0.25rem' }}>
                  {speaker.name}
                </h3>
                <div style={{ fontSize: '0.85rem', color: '#4285F4', fontWeight: 500, marginBottom: '1rem' }}>
                  {speaker.title}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
                  <span className="material-symbols-rounded" style={{ fontSize: '1.1rem' }}>mic</span>
                  <span>{speaker.topic}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

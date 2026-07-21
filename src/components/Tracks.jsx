import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] },
  }),
};

const tracks = [
  {
    icon: 'health_and_safety',
    title: 'AI in Healthcare',
    desc: 'Build AI tools for diagnostics, mental health support, rural healthcare access, drug discovery, and patient care optimization.',
    tags: ['Medical AI', 'Diagnostics', 'Mental Health'],
  },
  {
    icon: 'school',
    title: 'AI in Education',
    desc: 'Personalized learning experiences, accessibility tools, language barriers, teacher support systems, and adaptive curricula.',
    tags: ['EdTech', 'Personalization', 'Accessibility'],
  },
  {
    icon: 'eco',
    title: 'AI & Climate',
    desc: 'Tackle climate change with AI-powered solutions for energy efficiency, disaster prediction, carbon tracking, and sustainability.',
    tags: ['Climate', 'Sustainability', 'Energy'],
  },
  {
    icon: 'accessibility_new',
    title: 'AI for Inclusion',
    desc: 'Create AI solutions that bridge the digital divide — assistive technology, language translation, economic empowerment.',
    tags: ['Inclusion', 'Assistive Tech', 'Language AI'],
  },
];

export default function Tracks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="tracks" ref={ref} style={{ padding: '8rem 0', position: 'relative', overflow: 'hidden' }}>
      <div className="section-container" style={{ maxWidth: '1000px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}
        >
          <div style={{ fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.15em', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase' }}>
            Hackathon Tracks
          </div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{ textAlign: 'center', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, marginBottom: '1rem' }}
        >
          Choose Your{' '}
          <span className="gradient-text">Challenge</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ textAlign: 'center', color: 'rgba(255,255,255,0.55)', fontSize: '1.05rem', maxWidth: '560px', margin: '0 auto 4rem' }}
        >
          Four tracks, one mission — use AI to create meaningful impact
        </motion.p>

        {/* Liquid Glass Bento Layout for Tracks */}
        <div className="tracks-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem',
        }}>
          {tracks.map((track, i) => (
            <motion.div
              key={track.title}
              variants={fadeUp} custom={i} initial="hidden" animate={inView ? 'visible' : 'hidden'}
              className="liquid-glass-3d"
              style={{
                padding: '2.5rem',
                display: 'flex', flexDirection: 'column',
                height: '100%', cursor: 'default'
              }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                <div style={{
                  width: '64px', height: '64px', borderRadius: '20px',
                  background: 'rgba(255,255,255,0.05)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2)'
                }}>
                  <span className="material-symbols-rounded google-icon-gradient" style={{ fontSize: '2rem' }}>
                    {track.icon}
                  </span>
                </div>
              </div>

              <h3 style={{ fontWeight: 700, fontSize: '1.5rem', color: '#fff', marginBottom: '1rem' }}>
                {track.title}
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '2rem', flex: 1 }}>
                {track.desc}
              </p>

              {/* Tags */}
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {track.tags.map(tag => (
                  <span key={tag} style={{
                    padding: '6px 16px',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '9999px',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    color: 'rgba(255,255,255,0.9)',
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

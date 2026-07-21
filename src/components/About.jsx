import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" ref={ref} style={{ padding: '8rem 0', position: 'relative', overflow: 'hidden' }}>
      
      {/* Background glow for the section */}
      <div style={{
        position: 'absolute', top: '20%', left: '-10%', width: '600px', height: '600px',
        background: 'radial-gradient(ellipse, rgba(138,43,226,0.06) 0%, transparent 60%)',
        filter: 'blur(80px)', pointerEvents: 'none',
      }} />

      <div className="section-container">
        {/* Section label */}
        <motion.div
          variants={fadeUp} custom={0} initial="hidden" animate={inView ? 'visible' : 'hidden'}
          style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}
        >
          <div className="section-label">
            <span className="material-symbols-rounded google-icon-gradient" style={{ fontSize: '1.2rem' }}>info</span>
            About the Event
          </div>
        </motion.div>

        {/* Heading */}
        <motion.h2
          variants={fadeUp} custom={1} initial="hidden" animate={inView ? 'visible' : 'hidden'}
          style={{ textAlign: 'center', fontSize: 'clamp(2.5rem, 6vw, 4rem)', fontWeight: 800, marginBottom: '1.5rem' }}
        >
          Where AI Meets <br />
          <span className="gradient-text">Humanity's Needs</span>
        </motion.h2>

        <motion.p
          variants={fadeUp} custom={2} initial="hidden" animate={inView ? 'visible' : 'hidden'}
          style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 4rem', fontSize: '1.15rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.8 }}
        >
          Aurora '26 is an intensive one-day hackathon challenging bright minds to build AI-powered solutions
          that address real humanitarian challenges — from healthcare and education to climate and accessibility.
        </motion.p>

        {/* 3D Liquid Glass Bento Layout instead of generic cards */}
        <div className="about-bento-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(12, 1fr)',
          gap: '1.5rem',
          marginBottom: '5rem'
        }}>
          
          {/* Main Large Block */}
          <motion.div
            variants={fadeUp} custom={3} initial="hidden" animate={inView ? 'visible' : 'hidden'}
            className="liquid-glass-3d"
            style={{
              gridColumn: 'span 12',
              padding: '3rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              textAlign: 'center',
              minHeight: '280px',
            }}
          >
            <div style={{
              width: '64px', height: '64px', borderRadius: '20px',
              background: 'rgba(255,255,255,0.05)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: '1.5rem', border: '1px solid rgba(255,255,255,0.1)'
            }}>
              <span className="material-symbols-rounded google-icon-gradient" style={{ fontSize: '2rem' }}>psychology</span>
            </div>
            <h3 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>AI for Humanity</h3>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.05rem', maxWidth: '800px', lineHeight: 1.7 }}>
              Solutions must leverage artificial intelligence to create positive, measurable impact on human lives. 
              We're looking for innovative applications of LLMs, computer vision, and predictive models that solve 
              real-world problems and push the boundaries of what technology can do for society.
            </p>
          </motion.div>

          {/* Left Sub Block */}
          <motion.div
            variants={fadeUp} custom={4} initial="hidden" animate={inView ? 'visible' : 'hidden'}
            className="liquid-glass-3d about-bento-left"
            style={{
              gridColumn: '1 / span 7',
              padding: '2.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '2rem'
            }}
          >
             <div style={{
              width: '60px', height: '60px', borderRadius: '16px', flexShrink: 0,
              background: 'rgba(66,133,244,0.1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span className="material-symbols-rounded" style={{ fontSize: '2rem', color: '#4285F4' }}>schedule</span>
            </div>
            <div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.5rem' }}>6-Hour Sprint</h3>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.95rem' }}>
                An intense, focused session of building and iterating. The clock starts at 9:30 AM sharp, pushing your rapid prototyping skills to the limit.
              </p>
            </div>
          </motion.div>

          {/* Right Sub Block */}
          <motion.div
            variants={fadeUp} custom={5} initial="hidden" animate={inView ? 'visible' : 'hidden'}
            className="liquid-glass-3d about-bento-right"
            style={{
              gridColumn: '8 / span 5',
              padding: '2.5rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}
          >
             <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
               <span className="material-symbols-rounded" style={{ fontSize: '1.8rem', color: '#EA4335' }}>location_on</span>
               <h3 style={{ fontSize: '1.4rem', fontWeight: 700 }}>Venue</h3>
             </div>
             <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.95rem' }}>
                Hosted at Sathyabama Institute of Science and Technology — Chennai's premier tech institution.
             </p>
          </motion.div>
        </div>

        {/* Organizer Info (Also upgraded to liquid glass) */}
        <motion.div
          variants={fadeUp} custom={6} initial="hidden" animate={inView ? 'visible' : 'hidden'}
          className="liquid-glass-3d about-organizer"
          style={{
            padding: '2.5rem 3rem',
            display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <svg width="48" height="48" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="48" stroke="#4285F4" strokeWidth="4"/>
              <path d="M28 50 A22 22 0 0 1 72 50" stroke="#EA4335" strokeWidth="8" strokeLinecap="round" fill="none"/>
              <path d="M28 50 A22 22 0 0 0 72 50" stroke="#34A853" strokeWidth="8" strokeLinecap="round" fill="none"/>
              <circle cx="50" cy="50" r="8" fill="#FBBC05"/>
              <circle cx="28" cy="50" r="6" fill="#4285F4"/>
              <circle cx="72" cy="50" r="6" fill="#4285F4"/>
            </svg>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.15em', color: '#4285F4', textTransform: 'uppercase', marginBottom: '4px' }}>Organized by</div>
              <div style={{ fontWeight: 800, fontSize: '1.2rem', color: '#fff' }}>Google Developer Student Club</div>
              <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.95rem' }}>Sathyabama Institute of Science and Technology</div>
            </div>
          </div>
          <div className="about-organizer-details" style={{ marginLeft: 'auto', display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
            {[
              { label: 'Department', value: 'School of Computing' },
              { label: 'Accreditation', value: 'NAAC A++' },
            ].map(item => (
              <div key={item.label} style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{item.label}</div>
                <div style={{ fontWeight: 700, fontSize: '1rem', color: '#fff' }}>{item.value}</div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}

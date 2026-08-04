import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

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
          style={{ textAlign: 'center', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, marginBottom: '4rem' }}
        >
          Coming <span className="gradient-text">Soon</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="liquid-glass-3d"
          style={{
            maxWidth: '600px',
            margin: '0 auto',
            padding: '4rem 2rem',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.5rem'
          }}
        >
          <div style={{
            width: '80px', height: '80px',
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: 'inset 0 2px 10px rgba(255,255,255,0.1)'
          }}>
            <span className="material-symbols-rounded google-icon-gradient" style={{ fontSize: '2.5rem' }}>record_voice_over</span>
          </div>

          <div>
            <h3 style={{ fontSize: '2rem', fontWeight: 700, color: '#fff', marginBottom: '0.5rem' }}>
              Speakers To Be Announced
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', lineHeight: 1.6 }}>
              Details will be announced by the organizers.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

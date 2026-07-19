import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function Teams() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="teams" ref={ref} style={{ padding: '8rem 0', position: 'relative' }}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}
        >
          <div className="section-label">
            <span className="material-symbols-rounded google-icon-gradient" style={{ fontSize: '0.9rem' }}>groups</span>
            Competing Teams
          </div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{ textAlign: 'center', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, marginBottom: '2rem' }}
        >
          The <span className="google-gradient-bg" style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Challengers</span>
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
            <span className="material-symbols-rounded google-icon-gradient" style={{ fontSize: '2.5rem' }}>hourglass_empty</span>
          </div>
          
          <div>
            <h3 style={{ fontSize: '2rem', fontWeight: 700, color: '#fff', marginBottom: '0.5rem' }}>
              Teams To Be Announced
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', lineHeight: 1.6 }}>
              The final 20 teams will be revealed here after the selection process is complete. Register now to secure your spot!
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

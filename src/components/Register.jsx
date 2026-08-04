import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function Register() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="register" ref={ref} style={{ padding: '8rem 0', position: 'relative' }}>
      
      {/* Intense background glow for CTA */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
        width: '60vw', height: '60vw',
        background: 'radial-gradient(circle, rgba(66,133,244,0.15) 0%, transparent 60%)',
        filter: 'blur(80px)', pointerEvents: 'none',
      }} />

      <div className="section-container" style={{ maxWidth: '900px' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="liquid-glass-3d"
          style={{
            padding: '4rem 2rem',
            textAlign: 'center',
            display: 'flex', flexDirection: 'column', alignItems: 'center'
          }}
        >
          <span className="material-symbols-rounded google-icon-gradient" style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>
            rocket_launch
          </span>
          
          <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', fontWeight: 800, marginBottom: '1rem', lineHeight: 1.1 }}>
            Ready to Build the <br />
            <span className="google-gradient-bg" style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Future?</span>
          </h2>
          
          <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.7)', marginBottom: '3rem', maxWidth: '500px' }}>
            Secure your spot at Aurora '26. Only 20 teams will be shortlisted — seats are strictly limited.
          </p>
          
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSe3qQnsvLuDy7x7sIqes4LXEnaKxvuWfDZmOJDb9-gs2nXmzA/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="register-cta-btn"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '12px',
              padding: '20px 56px',
              background: '#FFFFFF',
              color: '#02040A',
              fontWeight: 800,
              fontSize: '1.1rem',
              borderRadius: '9999px',
              textDecoration: 'none',
              boxShadow: '0 20px 40px rgba(255,255,255,0.2)',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.05) translateY(-4px)'; e.currentTarget.style.boxShadow = '0 25px 50px rgba(255,255,255,0.3)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1) translateY(0)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(255,255,255,0.2)'; }}
          >
            Register Now
            <span className="material-symbols-rounded" style={{ fontSize: '1.4rem' }}>arrow_forward</span>
          </a>
          
          <div style={{ marginTop: '2rem', fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Aurora '26 · 31st July 2026
          </div>
        </motion.div>
      </div>
    </section>
  );
}

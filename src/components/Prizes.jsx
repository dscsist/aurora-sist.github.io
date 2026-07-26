import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const prizes = [
  { place: 'Second Prize', amount: '₹4,000', icon: 'military_tech', color: '#c0c0c0', height: '280px', delay: 0.2 },
  { place: 'First Prize', amount: '₹8,000', icon: 'trophy', color: '#FFD700', height: '340px', delay: 0.1, highlight: true },
  { place: 'Third Prize', amount: '₹2,000', icon: 'military_tech', color: '#cd7f32', height: '250px', delay: 0.3 },
];

export default function Prizes() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="prizes" ref={ref} style={{ padding: '8rem 0', position: 'relative' }}>
      <div className="section-container" style={{ maxWidth: '1000px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}
        >
          <div className="section-label">
            <span className="material-symbols-rounded google-icon-gradient" style={{ fontSize: '0.9rem' }}>emoji_events</span>
            Rewards
          </div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{ textAlign: 'center', fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 800, marginBottom: '5rem' }}
        >
          Glory and <span className="google-gradient-bg" style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Prizes</span>
        </motion.h2>

        <div style={{
          display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'flex-end', gap: '1.5rem',
          minHeight: '400px'
        }}>
          {prizes.map((prize, i) => (
            <motion.div
              key={prize.place}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: prize.delay, ease: "easeOut" }}
              className={`liquid-glass-3d prize-card${prize.highlight ? ' prize-highlight' : ''}`}
              style={{
                height: prize.height,
                width: '100%', maxWidth: '280px',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start',
                padding: '2rem',
                position: 'relative',
                borderTop: `4px solid ${prize.color}`,
                transform: prize.highlight ? 'translateY(-20px)' : 'none',
              }}
            >
              <div style={{
                width: '70px', height: '70px', margin: '0 auto 1.5rem',
                background: `radial-gradient(circle, ${prize.color}33 0%, transparent 70%)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <span className="material-symbols-rounded" style={{ fontSize: prize.highlight ? '3.5rem' : '3rem', color: prize.color, textShadow: `0 0 20px ${prize.color}66` }}>
                  {prize.icon}
                </span>
              </div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
                {prize.place}
              </h3>
              <div style={{ fontSize: prize.highlight ? '2.8rem' : '2.2rem', fontWeight: 800, color: '#fff' }}>
                {prize.amount}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

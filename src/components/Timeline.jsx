import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const schedule = [
  { time: '09:00 AM', event: 'Registration & Opening Ceremony', icon: 'how_to_reg' },
  { time: '09:30 AM', event: 'Reporting Time — Hackathon Commences', icon: 'code', highlight: true },
  { time: '11:00 AM', event: 'Guest Speaker Session', icon: 'mic_external_on' },
  { time: '12:30 PM', event: 'Lunch Break & Networking', icon: 'restaurant' },
  { time: '02:00 PM', event: 'Code Submission & Judging', icon: 'upload_file', highlight: true },
  { time: '02:45 PM', event: 'Mentor Feedback & Networking', icon: 'groups' },
  { time: '03:00 PM', event: 'Awards & Closing Ceremony', icon: 'workspace_premium', highlight: true },
];

export default function Timeline() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="timeline" ref={ref} style={{ padding: '8rem 0', position: 'relative' }}>
      <div className="section-container" style={{ maxWidth: '800px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}
        >
          <div style={{ fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.15em', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase' }}>
            Event Schedule
          </div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{ textAlign: 'center', fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 800, marginBottom: '4rem' }}
        >
          The <span className="gradient-text">6-Hour Sprint</span>
        </motion.h2>

        {/* Timeline Path */}
        <div className="liquid-glass timeline-wrapper" style={{ padding: '3rem', position: 'relative' }}>
          {/* Vertical path line */}
          <div style={{
            position: 'absolute', top: '4rem', bottom: '4rem', left: '3.35rem',
            width: '2px', background: 'rgba(255,255,255,0.1)'
          }} />

          {schedule.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              className="timeline-row"
              style={{
                display: 'flex', alignItems: 'center', gap: '2rem',
                marginBottom: i < schedule.length - 1 ? '2.5rem' : 0,
                position: 'relative',
              }}
            >
              <div style={{
                width: '14px', height: '14px', borderRadius: '50%',
                background: item.highlight ? '#4DD0E1' : '#FFFFFF',
                boxShadow: item.highlight ? '0 0 15px #4DD0E1' : 'none',
                position: 'relative', zIndex: 2
              }} />

              <div className="timeline-card" style={{
                flex: 1,
                display: 'flex', alignItems: 'center', gap: '1.5rem',
                padding: '1.25rem 2rem',
                background: item.highlight ? 'rgba(77, 208, 225, 0.05)' : 'rgba(255,255,255,0.02)',
                border: item.highlight ? '1px solid rgba(77, 208, 225, 0.3)' : '1px solid rgba(255,255,255,0.05)',
                borderRadius: '16px',
                transition: 'transform 0.3s ease',
              }}>
                <span className="material-symbols-rounded google-icon-gradient" style={{ fontSize: '1.8rem' }}>
                  {item.icon}
                </span>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', fontWeight: 600, letterSpacing: '0.05em' }}>
                    {item.time}
                  </div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 600, color: item.highlight ? '#4DD0E1' : '#FFFFFF' }}>
                    {item.event}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <p style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)' }}>
          Please arrive on time — late arrivals may not be accommodated.
        </p>
      </div>
    </section>
  );
}

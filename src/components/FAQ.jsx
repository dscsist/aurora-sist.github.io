import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

const faqs = [
  {
    q: 'What is the team size limit?',
    a: 'Each team must consist of exactly 5 members. We encourage cross-disciplinary teams!',
  },
  {
    q: 'Are there any registration fees?',
    a: 'No, registration is completely free! We believe in equal opportunity for all talented builders.',
  },
  {
    q: 'Will hardware be provided?',
    a: 'You must bring your own laptops and chargers. We provide high-speed WiFi, food, and power outlets.',
  },
  {
    q: 'Can I participate remotely?',
    a: 'No, this is a fully offline event held at Sathyabama Institute of Science and Technology.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="faq" ref={ref} style={{ padding: '8rem 0', position: 'relative' }}>
      <div className="section-container" style={{ maxWidth: '800px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}
        >
          <div className="section-label">
            <span className="material-symbols-rounded google-icon-gradient" style={{ fontSize: '0.9rem' }}>help</span>
            Common Questions
          </div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{ textAlign: 'center', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, marginBottom: '4rem' }}
        >
          Got <span className="google-gradient-bg" style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Questions?</span>
        </motion.h2>

        <div className="liquid-glass-3d" style={{ padding: '2rem' }}>
          {faqs.map((faq, i) => (
            <div key={i} style={{ borderBottom: i < faqs.length - 1 ? '1px solid rgba(255,255,255,0.1)' : 'none' }}>
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                style={{
                  width: '100%',
                  background: 'none', border: 'none',
                  padding: '1.5rem 0',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  cursor: 'pointer',
                  textAlign: 'left',
                  color: '#fff',
                  fontFamily: 'inherit',
                }}
              >
                <span style={{ fontSize: '1.1rem', fontWeight: 600 }}>{faq.q}</span>
                <span className="material-symbols-rounded" style={{ 
                  color: open === i ? '#4DD0E1' : 'rgba(255,255,255,0.5)',
                  transform: open === i ? 'rotate(180deg)' : 'none',
                  transition: 'transform 0.3s ease, color 0.3s ease'
                }}>
                  expand_more
                </span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div style={{ paddingBottom: '1.5rem', color: 'rgba(255,255,255,0.7)', fontSize: '1rem', lineHeight: 1.6 }}>
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

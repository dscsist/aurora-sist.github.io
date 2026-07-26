import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

const faqs = [
  {
    q: 'What is Aurora \'26?',
    a: 'An AI for Good Hackathon organized by the Developer Student Club, Sathyabama, bringing together students to build impactful AI-powered solutions for real-world challenges.',
  },
  {
    q: 'Who can participate?',
    a: 'Any student of Sathyabama Institute of Science and Technology, from any department. Interdisciplinary teams are highly encouraged.',
  },
  {
    q: 'What is the team size?',
    a: 'Each team must have a minimum of 3 members and a maximum of 5.',
  },
  {
    q: 'What are the challenge tracks?',
    a: 'AI in Healthcare, AI in Education, AI for Climate & Sustainability, AI for Inclusion & Social Impact, and Open Innovation.',
  },
  {
    q: 'What are the project requirements?',
    a: 'Projects must be AI-powered, pre-built, and fully functional before the event. Ideas, presentations, mockups, wireframes, and partial prototypes will not be considered for judging.',
  },
  {
    q: 'How are teams selected?',
    a: 'Only 20 teams will be shortlisted, based on innovation, technical quality, project readiness, and relevance to the chosen track.',
  },
  {
    q: 'What is the judging criteria?',
    a: 'Innovation, AI implementation, technical complexity, real-world impact, user experience, quality of demonstration, scalability, and presentation.',
  },
  {
    q: 'What should we bring?',
    a: 'Laptops, hardware components, chargers, power adapters, extension boards, and an internet backup such as a mobile hotspot.',
  },
  {
    q: 'Is internet guaranteed at the venue?',
    a: 'No. Connectivity is not guaranteed throughout the event, so teams should carry their own internet backup.',
  },
  {
    q: 'Can I participate remotely?',
    a: 'No, Aurora \'26 is a fully offline event held at the AI Supercomputing Lab, SCAS, Sathyabama Institute of Science and Technology.',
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

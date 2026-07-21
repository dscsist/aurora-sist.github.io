import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

const faqsData = [
  {
    q: 'Who is eligible to participate in Aurora \'26?',
    aType: 'text',
    a: 'The hackathon is open to all students of Sathyabama Institute of Science and Technology, regardless of department or academic year.'
  },
  {
    q: 'What are the challenge tracks available?',
    aType: 'tracksList',
    intro: 'You can choose one of five tracks:',
    tracks: [
      { name: 'AI in Healthcare', desc: 'diagnostics, patient care, mental health, drug discovery, etc.' },
      { name: 'AI in Education', desc: 'personalized learning, tutors, accessibility, adaptive learning' },
      { name: 'AI for Climate & Sustainability', desc: 'smart agriculture, disaster prediction, waste management, carbon tracking' },
      { name: 'AI for Inclusion & Social Impact', desc: 'assistive technology, translation, financial inclusion, digital accessibility' },
      { name: 'Open Innovation', desc: 'any impactful AI solution addressing a real-world problem outside the listed tracks' }
    ]
  },
  {
    q: 'What is the team size requirement?',
    aType: 'text',
    a: 'Each team must consist of 3 to 5 members. Interdisciplinary teams across different departments are highly encouraged.'
  },
  {
    q: 'How many teams will be selected to present?',
    aType: 'text',
    a: 'Only 20 teams will be shortlisted to present live during Aurora \'26. Shortlisting is based on innovation, technical quality, project readiness, and relevance to the chosen track.'
  },
  {
    q: 'Can I build my project during the event?',
    aType: 'text',
    a: 'No. Aurora \'26 requires pre-built, fully functional projects. Your project must be completed, demonstrated live, and go well beyond a Minimum Viable Product (MVP).'
  },
  {
    q: 'Are hardware projects accepted?',
    aType: 'text',
    a: 'Yes! Both hardware and software AI-powered projects are welcome.'
  },
  {
    q: 'Can I submit just an idea, slide presentation, or wireframe?',
    aType: 'text',
    a: 'No. Submissions that consist only of ideas, pitch decks, UI mockups, wireframes, or partially completed prototypes will not be considered for judging.'
  },
  {
    q: 'Can we use pre-existing open-source AI models or libraries?',
    aType: 'text',
    a: 'Yes, you may use open-source libraries and publicly available AI models as long as they are properly acknowledged. However, the overall project must be your team\'s original work.'
  },
  {
    q: 'What time do we need to report on the event day?',
    aType: 'text',
    a: 'All participants must report by 9:30 AM for registration, verification, project setup, and demo preparation. Late arrivals may not be accommodated.'
  },
  {
    q: 'What equipment should our team bring?',
    aType: 'list',
    intro: 'Teams must bring all equipment necessary for their live demo, including:',
    list: [
      'Laptops, chargers, and power adapters',
      'Hardware components (if applicable)',
      'Extension boards',
      'Mobile hotspot (do not rely entirely on venue Wi-Fi, as continuous internet access is not guaranteed)'
    ]
  },
  {
    q: 'What are the cash prizes?',
    aType: 'prizes',
    prizesList: [
      { badge: '🥇 First Prize', amount: '₹8,000', color: '#FFD700' },
      { badge: '🥈 Second Prize', amount: '₹4,000', color: '#C0C0C0' },
      { badge: '🥉 Third Prize', amount: '₹2,000', color: '#CD7F32' },
    ]
  },
  {
    q: 'What are the primary judging criteria?',
    aType: 'judgingList',
    intro: 'Projects will be evaluated on 8 key parameters:',
    list: [
      'Innovation & Creativity',
      'AI Implementation',
      'Technical Complexity',
      'Real-World Impact',
      'User Experience & Design',
      'Quality of Working Demonstration',
      'Scalability & Feasibility',
      'Presentation & Communication'
    ],
    note: 'The decision of the judges is final and binding in all cases.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const toggleIndex = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" ref={ref} style={{ padding: '8rem 0', position: 'relative' }}>
      <div className="section-container" style={{ maxWidth: '850px' }}>
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}
        >
          <div className="section-label">
            <span className="material-symbols-rounded google-icon-gradient" style={{ fontSize: '0.9rem' }}>help</span>
            Common Questions
          </div>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{ textAlign: 'center', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, marginBottom: '4rem' }}
        >
          Frequently Asked <span className="google-gradient-bg" style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Questions</span>
        </motion.h2>

        {/* Single Liquid Glass Card with all Questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="liquid-glass-3d"
          style={{ padding: '1rem 2rem' }}
        >
          {faqsData.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                style={{
                  borderBottom: idx < faqsData.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none',
                  padding: '0.5rem 0'
                }}
              >
                <button
                  onClick={() => toggleIndex(idx)}
                  style={{
                    width: '100%',
                    background: 'none',
                    border: 'none',
                    padding: '1.2rem 0',
                    display: 'flex',
                    justify: 'space-between',
                    alignItems: 'center',
                    gap: '1rem',
                    cursor: 'pointer',
                    textAlign: 'left',
                    color: '#fff',
                    fontFamily: 'inherit',
                  }}
                >
                  <span style={{ fontSize: '1.08rem', fontWeight: 600, lineHeight: 1.4 }}>
                    {item.q}
                  </span>

                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: isOpen ? 'rgba(77, 208, 225, 0.15)' : 'rgba(255, 255, 255, 0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    justify: 'center',
                    flexShrink: 0,
                    transition: 'background 0.3s ease'
                  }}>
                    <span className="material-symbols-rounded" style={{
                      color: isOpen ? '#4DD0E1' : 'rgba(255,255,255,0.6)',
                      transform: isOpen ? 'rotate(180deg)' : 'none',
                      transition: 'transform 0.3s ease, color 0.3s ease',
                      fontSize: '1.2rem'
                    }}>
                      expand_more
                    </span>
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div style={{
                        paddingBottom: '1.25rem',
                        color: 'rgba(255,255,255,0.85)',
                        fontSize: '0.98rem',
                        lineHeight: 1.65
                      }}>
                        {item.aType === 'text' && (
                          <p>{item.a}</p>
                        )}

                        {item.aType === 'tracksList' && (
                          <div>
                            <p style={{ marginBottom: '0.75rem', color: '#fff', fontWeight: 500 }}>{item.intro}</p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                              {item.tracks.map((track, tIdx) => (
                                <div
                                  key={tIdx}
                                  style={{
                                    padding: '0.75rem 1rem',
                                    borderRadius: '14px',
                                    background: 'rgba(255, 255, 255, 0.03)',
                                    border: '1px solid rgba(255, 255, 255, 0.08)',
                                  }}
                                >
                                  <div style={{ fontWeight: 700, color: '#4DD0E1', fontSize: '0.95rem' }}>
                                    {track.name}
                                  </div>
                                  <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', marginTop: '0.2rem' }}>
                                    {track.desc}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {item.aType === 'list' && (
                          <div>
                            <p style={{ marginBottom: '0.75rem', color: '#fff', fontWeight: 500 }}>{item.intro}</p>
                            <ul style={{ listStyle: 'none', paddingLeft: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                              {item.list.map((li, lIdx) => (
                                <li key={lIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                                  <span className="material-symbols-rounded" style={{ color: '#4DD0E1', fontSize: '1.1rem', marginTop: '0.15rem' }}>
                                    check_circle
                                  </span>
                                  <span>{li}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {item.aType === 'prizes' && (
                          <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                            gap: '0.75rem',
                            marginTop: '0.5rem'
                          }}>
                            {item.prizesList.map((pz, pIdx) => (
                              <div
                                key={pIdx}
                                style={{
                                  padding: '1rem',
                                  borderRadius: '16px',
                                  background: 'rgba(255, 255, 255, 0.04)',
                                  border: `1px solid ${pz.color}40`,
                                  borderTop: `3px solid ${pz.color}`,
                                  textAlign: 'center'
                                }}
                              >
                                <div style={{ fontSize: '1rem', fontWeight: 700, color: '#fff', marginBottom: '0.25rem' }}>
                                  {pz.badge}
                                </div>
                                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: pz.color }}>
                                  {pz.amount}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {item.aType === 'judgingList' && (
                          <div>
                            <p style={{ marginBottom: '0.75rem', color: '#fff', fontWeight: 500 }}>{item.intro}</p>
                            <div style={{
                              display: 'grid',
                              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                              gap: '0.5rem',
                              marginBottom: '0.75rem'
                            }}>
                              {item.list.map((criterion, crIdx) => (
                                <div
                                  key={crIdx}
                                  style={{
                                    padding: '0.55rem 0.8rem',
                                    borderRadius: '10px',
                                    background: 'rgba(255, 255, 255, 0.03)',
                                    border: '1px solid rgba(255, 255, 255, 0.06)',
                                    fontSize: '0.88rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem'
                                  }}
                                >
                                  <span style={{
                                    width: '20px', height: '20px', borderRadius: '50%',
                                    background: 'rgba(77, 208, 225, 0.15)',
                                    color: '#4DD0E1',
                                    fontSize: '0.72rem',
                                    fontWeight: 700,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    flexShrink: 0
                                  }}>
                                    {crIdx + 1}
                                  </span>
                                  <span style={{ fontWeight: 500 }}>{criterion}</span>
                                </div>
                              ))}
                            </div>
                            {item.note && (
                              <div style={{
                                fontSize: '0.85rem',
                                fontStyle: 'italic',
                                color: 'rgba(255, 255, 255, 0.6)',
                                padding: '0.5rem 0.8rem',
                                borderRadius: '8px',
                                background: 'rgba(255, 255, 255, 0.02)',
                                borderLeft: '3px solid #4DD0E1'
                              }}>
                                Note: {item.note}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}



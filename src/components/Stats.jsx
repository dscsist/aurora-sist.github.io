import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

function CountUp({ target, suffix = '', prefix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const step = 16;
    const increment = target / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, step);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

const stats = [
  { icon: 'groups', value: 20, suffix: '', label: 'Teams', desc: 'Carefully Selected' },
  { icon: 'person', value: 100, suffix: '+', label: 'Participants', desc: 'Top Talent' },
  { icon: 'schedule', value: 6, suffix: 'h', label: 'Duration', desc: '9:00 AM - 3:15 PM' },
  { icon: 'emoji_events', value: 8000, prefix: '₹', suffix: '+', label: 'Prize Pool', desc: 'For Innovations' },
];

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} style={{ padding: '2rem 0 6rem', position: 'relative', zIndex: 10 }}>
      <div className="section-container" style={{ maxWidth: '1100px' }}>
        
        {/* Sleek unified 3D Liquid Glass Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="liquid-glass-3d"
          style={{
            padding: '0',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
          }}
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="stats-item"
              style={{
                flex: '1 1 200px',
                padding: '3rem 2rem',
                textAlign: 'center',
                borderRight: i !== stats.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none',
                position: 'relative',
              }}
            >
              <div style={{ marginBottom: '1rem' }}>
                <span className="material-symbols-rounded google-icon-gradient" style={{ fontSize: '2.5rem' }}>
                  {stat.icon}
                </span>
              </div>

              <div style={{
                fontSize: 'clamp(2.5rem, 4vw, 3.2rem)',
                fontWeight: 800,
                color: '#fff',
                lineHeight: 1,
                marginBottom: '0.5rem',
                letterSpacing: '-0.02em',
              }}>
                <CountUp target={stat.value} prefix={stat.prefix || ''} suffix={stat.suffix} />
              </div>
              <div style={{ fontWeight: 700, fontSize: '1rem', color: 'rgba(255,255,255,0.9)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {stat.label}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginTop: '6px' }}>
                {stat.desc}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

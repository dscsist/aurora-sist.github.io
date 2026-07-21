import { motion } from 'framer-motion';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="liquid-glass-3d" style={{
      padding: '4rem 0 2.5rem',
      position: 'relative',
      borderRadius: '32px 32px 0 0',
      borderBottom: 'none',
    }}>
      {/* Subtle gradient */}
      <div style={{
        position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: '600px', height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(66,133,244,0.8), transparent)',
        pointerEvents: 'none',
      }} />

      <div className="section-container">
        <div className="footer-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '3rem',
          marginBottom: '3rem',
        }}>
          {/* Brand column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
              <svg width="36" height="36" viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="48" stroke="#4285F4" strokeWidth="4" fill="rgba(66,133,244,0.1)"/>
                <path d="M28 50 A22 22 0 0 1 72 50" stroke="#EA4335" strokeWidth="8" strokeLinecap="round" fill="none"/>
                <path d="M28 50 A22 22 0 0 0 72 50" stroke="#34A853" strokeWidth="8" strokeLinecap="round" fill="none"/>
                <circle cx="50" cy="50" r="8" fill="#FBBC05"/>
                <circle cx="28" cy="50" r="6" fill="#4285F4"/>
                <circle cx="72" cy="50" r="6" fill="#4285F4"/>
              </svg>
              <div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 900, fontSize: '1.2rem', color: '#fff' }}>
                  AURORA '26
                </div>
                <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.06em' }}>
                  AI FOR HUMANITY
                </div>
              </div>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.8, maxWidth: '240px' }}>
              A 6-hour AI hackathon by GDSC Sathyabama. Building AI that matters for humanity.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontWeight: 700, fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
              Quick Links
            </h4>
            {['About', 'Tracks', 'Timeline', 'Speakers', 'Teams', 'FAQ'].map(link => (
              <a key={link} href={`#${link.toLowerCase()}`} style={{ display: 'block', color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem', marginBottom: '0.75rem', transition: 'color 0.2s ease' }}
                onMouseEnter={e => { e.currentTarget.style.color = '#4285F4'; }}
                onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; }}
              >
                {link}
              </a>
            ))}
          </div>

          {/* Event Info */}
          <div>
            <h4 style={{ fontWeight: 700, fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
              Event Details
            </h4>
            {[
              { icon: 'calendar_today', text: 'August 2026' },
              { icon: 'schedule', text: '6 Hours · 9:00 AM to 3:15 PM' },
              { icon: 'location_on', text: 'Sathyabama Institute' },
              { icon: 'place', text: 'Chennai, Tamil Nadu' },
              { icon: 'groups', text: '20 Teams · 5 Members Each' },
            ].map(item => (
              <div key={item.text} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '0.75rem' }}>
                <span className="material-symbols-rounded" style={{ fontSize: '1rem', color: '#4285F4', marginTop: '2px', minWidth: '16px' }}>{item.icon}</span>
                <span style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.5)' }}>{item.text}</span>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontWeight: 700, fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
              Connect
            </h4>
            <a href="mailto:gdsc@sathyabama.ac.in" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              color: 'rgba(255,255,255,0.55)', fontSize: '0.88rem',
              marginBottom: '1.5rem', textDecoration: 'none',
              transition: 'color 0.2s ease',
            }}
              onMouseEnter={e => { e.currentTarget.style.color = '#4285F4'; }}
              onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.55)'; }}
            >
              <span className="material-symbols-rounded" style={{ fontSize: '1rem' }}>mail</span>
              gdsc@sathyabama.ac.in
            </a>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Follow us</div>
              <div style={{ display: 'flex', gap: '10px' }}>
                {[
                  { icon: 'language', label: 'Website' },
                  { icon: 'alternate_email', label: 'Instagram' },
                  { icon: 'share', label: 'LinkedIn' },
                ].map(social => (
                  <a key={social.label} href="#" aria-label={social.label}
                    style={{
                      width: '38px', height: '38px',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: 'rgba(255,255,255,0.5)',
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(66,133,244,0.15)'; e.currentTarget.style.color = '#4285F4'; e.currentTarget.style.borderColor = 'rgba(66,133,244,0.3)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
                  >
                    <span className="material-symbols-rounded" style={{ fontSize: '1rem' }}>{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom" style={{
          paddingTop: '2rem',
          borderTop: '1px solid rgba(255,255,255,0.07)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem',
        }}>
          <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.3)' }}>
            © {year} Aurora '26 · Google Developer Student Club · Sathyabama Institute of Science and Technology
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {/* Google color dots */}
            {['#4285F4', '#EA4335', '#FBBC05', '#34A853'].map(color => (
              <div key={color} style={{ width: '8px', height: '8px', borderRadius: '50%', background: color, opacity: 0.7 }} />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

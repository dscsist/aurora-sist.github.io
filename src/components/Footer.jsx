import { motion } from 'framer-motion';

function InstagramIcon(props) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2c-2.716 0-3.056.012-4.123.06-1.064.05-1.79.218-2.427.465a4.902 4.902 0 0 0-1.771 1.153A4.902 4.902 0 0 0 2.525 5.45c-.247.637-.416 1.363-.465 2.427C2.012 8.944 2 9.284 2 12s.012 3.056.06 4.123c.05 1.064.218 1.79.465 2.427a4.902 4.902 0 0 0 1.153 1.771 4.902 4.902 0 0 0 1.771 1.153c.637.247 1.363.416 2.427.465 1.067.048 1.407.06 4.123.06s3.056-.012 4.123-.06c1.064-.05 1.79-.218 2.427-.465a4.902 4.902 0 0 0 1.771-1.153 4.902 4.902 0 0 0 1.153-1.771c.247-.637.416-1.363.465-2.427.048-1.067.06-1.407.06-4.123s-.012-3.056-.06-4.123c-.05-1.064-.218-1.79-.465-2.427a4.902 4.902 0 0 0-1.153-1.771A4.902 4.902 0 0 0 18.55 2.525c-.637-.247-1.363-.416-2.427-.465C15.056 2.012 14.716 2 12 2zm0 1.802c2.67 0 2.986.01 4.04.059.976.045 1.505.207 1.858.344.467.182.8.399 1.15.748.35.35.566.683.748 1.15.137.353.3.882.344 1.858.048 1.054.059 1.37.059 4.04s-.01 2.986-.059 4.04c-.045.976-.207 1.505-.344 1.858a3.1 3.1 0 0 1-.748 1.15 3.1 3.1 0 0 1-1.15.748c-.353.137-.882.3-1.858.344-1.054.048-1.37.059-4.04.059s-2.987-.01-4.04-.059c-.976-.045-1.505-.207-1.858-.344a3.1 3.1 0 0 1-1.15-.748 3.1 3.1 0 0 1-.748-1.15c-.137-.353-.3-.882-.344-1.858-.048-1.054-.059-1.37-.059-4.04s.01-2.986.059-4.04c.045-.976.207-1.505.344-1.858.182-.467.399-.8.748-1.15.35-.35.683-.566 1.15-.748.353-.137.882-.3 1.858-.344 1.054-.048 1.37-.059 4.04-.059z" />
      <path d="M12 6.865a5.135 5.135 0 1 0 0 10.27 5.135 5.135 0 0 0 0-10.27zm0 8.468a3.333 3.333 0 1 1 0-6.666 3.333 3.333 0 0 1 0 6.666z" />
      <circle cx="17.338" cy="6.662" r="1.2" />
    </svg>
  );
}

function LinkedinIcon(props) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.114 20.452H3.558V9h3.556v11.452z" />
    </svg>
  );
}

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
        <div style={{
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
              A 6-hour AI hackathon by the Developer Student Club, Sathyabama. Building AI that matters for humanity.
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
              { icon: 'calendar_today', text: '31st July 2026' },
              { icon: 'schedule', text: '6 Hours · 9:00 AM to 3:00 PM' },
              { icon: 'location_on', text: 'AI Supercomputing Lab, SCAS' },
              { icon: 'place', text: 'Chennai, Tamil Nadu' },
              { icon: 'groups', text: '20 Teams · 3-5 Members Each' },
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
                  { icon: 'language', label: 'Website', href: '#' },
                  { Icon: InstagramIcon, label: 'Instagram', href: 'https://www.instagram.com/dsc_sist/' },
                  { Icon: LinkedinIcon, label: 'LinkedIn', href: 'https://www.linkedin.com/company/gdsc-sist/posts/?feedView=all' },
                ].map(social => (
                  <a key={social.label} href={social.href} aria-label={social.label}
                    target={social.href !== '#' ? '_blank' : undefined}
                    rel={social.href !== '#' ? 'noopener noreferrer' : undefined}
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
                    {social.Icon ? <social.Icon /> : <span className="material-symbols-rounded" style={{ fontSize: '1rem' }}>{social.icon}</span>}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          paddingTop: '2rem',
          borderTop: '1px solid rgba(255,255,255,0.07)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem',
        }}>
          <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.3)' }}>
            © {year} Aurora '26 · Developer Student Club · Sathyabama Institute of Science and Technology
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

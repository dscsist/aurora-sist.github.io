import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { AuroraBackground } from './ui/aurora-background.jsx';
import { SparklesCore } from './ui/sparkles.jsx';
import { ShootingStars } from './ui/shooting-stars.jsx';
import { StarsBackground } from './ui/stars-background.jsx';

/* ── Hero Section ──────────────────────────────────────────── */
export default function Hero() {
  return (
    <AuroraBackground 
      id="home"
      className="bg-[#02040A] dark:bg-[#02040A]"
    >
      {/* Background Starry Sky from Aceternity */}
      <StarsBackground />
      <ShootingStars />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 1.5rem', maxWidth: '1000px', margin: '0 auto', paddingTop: '4rem' }}>
        
        {/* Reduced size GDSC tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '2.5rem' }}
        >
          <div className="liquid-glass-3d" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '6px 16px',
            borderRadius: '9999px',
            fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em',
            color: 'rgba(255,255,255,0.85)',
            textTransform: 'uppercase'
          }}>
            {/* Small GDG Logo */}
            <svg width="14" height="14" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="48" stroke="#4285F4" strokeWidth="6"/>
              <path d="M28 50 A22 22 0 0 1 72 50" stroke="#EA4335" strokeWidth="12" strokeLinecap="round" fill="none"/>
              <path d="M28 50 A22 22 0 0 0 72 50" stroke="#34A853" strokeWidth="12" strokeLinecap="round" fill="none"/>
              <circle cx="50" cy="50" r="8" fill="#FBBC05"/>
              <circle cx="28" cy="50" r="6" fill="#4285F4"/>
              <circle cx="72" cy="50" r="6" fill="#4285F4"/>
            </svg>
            Developer Student Club • Sathyabama
          </div>
        </motion.div>

        {/* Main heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="relative"
        >
          <div style={{ fontSize: 'clamp(0.85rem, 2vw, 1.1rem)', fontWeight: 700, letterSpacing: '0.2em', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
            Organizes A 6-Hour Hackathon
          </div>

          <h1 style={{
            fontSize: 'clamp(3.5rem, 10vw, 8rem)',
            fontWeight: 900,
            letterSpacing: '-0.04em',
            lineHeight: 1,
            color: '#FFFFFF',
            whiteSpace: 'nowrap', // Forces AURORA '26 to a single line
            background: 'linear-gradient(180deg, #FFFFFF 20%, #A5F3FC 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 0 80px rgba(0, 188, 212, 0.4)',
            marginBottom: '0.5rem',
            position: 'relative',
            zIndex: 10
          }}>
            AURORA '26
          </h1>

          {/* Aceternity Sparkles layered behind the AI FOR HUMANITY text, below AURORA '26 */}
          <div className="w-full absolute inset-0 h-full mt-[100px] pointer-events-none">
            <SparklesCore
              id="tsparticlesfullpage"
              background="transparent"
              minSize={0.6}
              maxSize={2}
              particleDensity={80}
              className="w-full h-[150px]"
              particleColor="#FFFFFF"
            />
          </div>

          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px',
            marginBottom: '2rem', position: 'relative', zIndex: 10
          }}>
             <div style={{
                fontSize: 'clamp(1rem, 3vw, 1.8rem)',
                fontWeight: 700,
                letterSpacing: '0.15em',
                background: 'linear-gradient(90deg, #FFFFFF, #E2E8F0)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textTransform: 'uppercase',
              }}>
                AI FOR HUMANITY
              </div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          style={{ 
            fontSize: 'clamp(0.85rem, 2vw, 1.1rem)', 
            color: 'rgba(255,255,255,0.8)', 
            marginBottom: '3.5rem', 
            maxWidth: '600px', 
            margin: '0 auto 3.5rem', 
            lineHeight: 1.7,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            fontWeight: 600,
            position: 'relative',
            zIndex: 10
          }}
        >
          BUILD FOR HUMANITY. BUILD FOR IMPACT. BUILD THE FUTURE.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
          style={{ display: 'flex', gap: '1.25rem', justifyContent: 'center', flexWrap: 'wrap', position: 'relative', zIndex: 10 }}
        >
          <a
            href="#register"
            style={{
              padding: '16px 40px',
              background: '#FFFFFF',
              color: '#02040A',
              fontWeight: 700,
              fontSize: '1rem',
              borderRadius: '9999px',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              textDecoration: 'none',
              letterSpacing: '0.05em'
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.03)'; e.currentTarget.style.boxShadow = '0 0 30px rgba(255,255,255,0.4)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            Register Team
          </a>
          <a
            href="#about"
            className="liquid-glass-3d"
            style={{
              padding: '16px 40px',
              color: '#FFFFFF',
              fontWeight: 700,
              fontSize: '1rem',
              borderRadius: '9999px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              textDecoration: 'none',
              letterSpacing: '0.05em'
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = ''; }}
          >
            Explore Event
          </a>
        </motion.div>
      </div>
    </AuroraBackground>
  );
}

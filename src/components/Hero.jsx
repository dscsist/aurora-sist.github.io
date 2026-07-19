import { motion } from 'framer-motion';
import { SparklesCore } from './ui/sparkles';
import { ShootingStars } from './ui/shooting-stars';
import { StarsBackground } from './ui/stars-background';
import { BackgroundLines } from './ui/background-lines';
import { AuroraBackground } from './ui/aurora-background';


/* ── Beautiful CSS-driven Aurora Wave ──────────────────────── */
// Instead of a rigid canvas, we use a sweeping SVG/CSS wave for the "aurora converging at the bottom center"
function AuroraWave() {
  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      zIndex: 1,
      overflow: 'hidden',
      pointerEvents: 'none',
      willChange: 'auto',
    }}>
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          y: ['0%', '10%', '0%'],
          opacity: [0.6, 0.9, 0.6],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          bottom: '-30%', left: '50%',
          transform: 'translateX(-50%)',
          width: '120vw',
          height: '80vh',
          background: 'radial-gradient(ellipse at bottom center, rgba(66, 133, 244, 0.6) 0%, rgba(138, 43, 226, 0.4) 40%, transparent 70%)',
          filter: 'blur(100px)',
          willChange: 'transform, opacity',
          backfaceVisibility: 'hidden',
        }}
      />
      <motion.div
        animate={{
          rotate: [0, 10, -10, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          bottom: '-10%', left: '30%',
          width: '80vw',
          height: '60vh',
          background: 'radial-gradient(ellipse at center, rgba(0, 255, 200, 0.2) 0%, transparent 60%)',
          filter: 'blur(80px)',
          transformOrigin: 'bottom center',
          willChange: 'transform',
          backfaceVisibility: 'hidden',
        }}
      />
    </div>
  );
}

/* ── Hero Section ──────────────────────────────────────────── */
export default function Hero() {
  return (
    <AuroraBackground 
      showRadialGradient={false}
      className="bg-transparent !min-h-[100vh] dark w-full"
    >
      <section id="home" className="w-full" style={{ 
        position: 'relative', 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        overflow: 'hidden',
      }}>
        {/* Subtle base dark overlay (so aurora is visible but not too bright) */}
        <div style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          background: 'radial-gradient(circle at top center, rgba(2, 4, 10, 0.4) 0%, rgba(2, 4, 10, 0.7) 60%, #02040A 100%)',
        }} />
        
        {/* Aurora Wave (on top of animated AuroraBackground) */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 2 }}>
          <AuroraWave />
        </div>
      
      {/* Stars Background */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 2, opacity: 0.85 }}>
        <StarsBackground className="absolute inset-0 pointer-events-none" />
      </div>
      
      {/* Shooting Stars */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 3 }}>
        <ShootingStars 
          className="absolute inset-0 pointer-events-none"
          starColor="#FFFFFF"
          trailColor="#4285F4"
        />
      </div>
      
      {/* Background Lines */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 4, opacity: 0.45 }}>
        <BackgroundLines className="absolute inset-0 pointer-events-none bg-transparent" />
      </div>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 1.5rem', maxWidth: '1000px', margin: '0 auto', paddingTop: '4rem', width: '100%' }}>
        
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
          style={{ position: 'relative' }}
        >
          <div style={{ fontSize: 'clamp(0.85rem, 2vw, 1.1rem)', fontWeight: 700, letterSpacing: '0.2em', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
            Organizes A 6-Hour Hackathon
          </div>

          <div style={{ position: 'relative', display: 'inline-flex', flexDirection: 'column', alignItems: 'stretch', width: 'fit-content', maxWidth: '100%', margin: '0 auto' }}>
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
              display: 'block',
            }}>
              AURORA '26
            </h1>
            
            {/* Sparkle line follows the title width responsively */}
            <div className="relative mx-auto my-2 h-12 w-full max-w-full">
              <div className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-transparent via-indigo-500 to-transparent blur-sm" />
              <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />
              <div className="absolute inset-x-[28%] top-1/2 h-[5px] -translate-y-1/2 bg-gradient-to-r from-transparent via-sky-500 to-transparent blur-sm" />
              <div className="absolute inset-x-[28%] top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-sky-500 to-transparent" />
              <SparklesCore
                background="transparent"
                minSize={0.4}
                maxSize={1}
                particleDensity={1200}
                className="h-full w-full"
                particleColor="#FFFFFF"
              />
            </div>
          </div>

          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px',
            marginBottom: '2rem',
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
            fontWeight: 600
          }}
        >
          BUILD FOR HUMANITY. BUILD FOR IMPACT. BUILD THE FUTURE.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
          style={{ display: 'flex', gap: '1.25rem', justifyContent: 'center', flexWrap: 'wrap' }}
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
    </section>
  </AuroraBackground>
  );
}

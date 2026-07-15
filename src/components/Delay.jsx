import { motion } from 'framer-motion';
import ShootingStars from './ShootingStars';
import SunHalftone from './SunHalftone';
import SpaceshipHalftone from './SpaceshipHalftone';

const STARS = [
  { name: 'Sirius', lightYears: 8.6, anchor: 'Light that left around when your parents were born' },
  { name: 'Polaris', lightYears: 433, anchor: 'Light that left before the Mughal Empire existed' },
  { name: 'Betelgeuse', lightYears: 548, anchor: 'Light that left before Columbus sailed' },
  { name: 'Andromeda Galaxy', lightYears: 2500000, anchor: 'Light that left before humans were human' },
];

export default function Delay() {
  return (
    <section style={{
      position: 'relative',
      minHeight: '100vh',
      background: 'var(--bg-nav)',
      padding: '140px 24px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      overflow: 'hidden',
    }}>
      <ShootingStars count={6} />

      {/* Sun, top-right */}
      <div style={{ position: 'absolute', top: '6%', right: '8%', opacity: 0.85, zIndex: 0 }}>
        <SunHalftone size={140} cellSize={4} />
      </div>

      {/* Spaceship, drifting slowly */}
      <motion.div
        style={{ position: 'absolute', top: '22%', left: '4%', zIndex: 0, opacity: 0.8 }}
        animate={{ x: [0, 40, 0], y: [0, 15, 0], rotate: [0, 3, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      >
        <SpaceshipHalftone width={150} />
      </motion.div>

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
        <motion.h2
          className="display"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1 }}
          style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', textAlign: 'center', maxWidth: '700px', marginBottom: '16px' }}
        >
          The sky doesn't show you now.
        </motion.h2>

        <motion.p
          className="mono"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          style={{ fontSize: '0.8rem', marginBottom: '100px', letterSpacing: '0.05em' }}
        >
          IT SHOWS YOU HOW LONG AGO
        </motion.p>

        <div style={{
          width: '100%',
          maxWidth: '1000px',
          display: 'flex',
          flexDirection: 'column',
          gap: '64px',
        }}>
          {STARS.map((star, i) => (
            <motion.div
              key={star.name}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.9, delay: i * 0.15 }}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr auto',
                alignItems: 'baseline',
                borderBottom: '1px solid rgba(139,143,158,0.2)',
                paddingBottom: '20px',
              }}
            >
              <div>
                <h3 className="display" style={{ fontSize: '1.4rem', marginBottom: '6px' }}>
                  {star.name}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', fontWeight: 300 }}>
                  {star.anchor}
                </p>
              </div>
              <p className="mono" style={{ fontSize: '0.85rem', whiteSpace: 'nowrap', color: 'var(--gold)' }}>
                {star.lightYears.toLocaleString()} light-years
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
import { motion } from 'framer-motion';
import TelescopeHalftone from './TelescopeHalftone';
import BookHalftone from './BookHalftone';
import SignalWaveHalftone from './SignalWaveHalftone';
import PrismHalftone from './PrismHalftone';

const SOURCES = [
  {
    id: '01',
    citation: 'Carroll, B. W., & Ostlie, D. A. (2017). An Introduction to Modern Astrophysics (2nd ed.). Cambridge University Press.',
    note: 'The light-travel-time figures used throughout this site are drawn from standard stellar distance calculations.',
  },
  {
    id: '02',
    citation: 'Kirshner, R. P. (2002). The Extravagant Universe: Exploding Stars, Dark Energy, and the Accelerating Cosmos. Princeton University Press.',
    note: 'Background on redshift and how spectral shift reveals a star\'s motion.',
  },
  {
    id: '03',
    citation: 'NASA/JPL. Arecibo Message (1974). Interstellar radio transmission, Arecibo Observatory.',
    note: 'Source for the 1974 transmission referenced in "The Other Direction."',
  },
  {
    id: '04',
    citation: 'Kaler, J. B. (1997). Stars and Their Spectra: An Introduction to the Spectral Sequence. Cambridge University Press.',
    note: 'Reference for spectroscopy and how elements are identified in starlight.',
  },
  {
    id: '05',
    citation: 'European Southern Observatory. "How Far Away Is It?" Public outreach series, ESO.',
    note: 'General audience explanation of distance-time relationships in astronomy, adapted for the timeline copy.',
  },
];

export default function Sources() {
  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100vh',
        background: 'var(--bg-deep)',
        padding: '160px 24px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* background halftone imagery */}
      <div style={{ position: 'absolute', top: '60px', left: '20px', opacity: 0.65, pointerEvents: 'none', zIndex: 0 }}>
        <TelescopeHalftone width={230} tint="232, 199, 122" />
      </div>
      <div style={{ position: 'absolute', top: '180px', right: '30px', opacity: 0.6, pointerEvents: 'none', zIndex: 0 }}>
        <PrismHalftone width={260} tint="232, 199, 122" />
      </div>
      <div style={{ position: 'absolute', bottom: '220px', left: '10px', opacity: 0.6, pointerEvents: 'none', zIndex: 0 }}>
        <SignalWaveHalftone width={280} tint="232, 199, 122" />
      </div>
      <div style={{ position: 'absolute', bottom: '60px', right: '20px', opacity: 0.62, pointerEvents: 'none', zIndex: 0 }}>
        <BookHalftone width={240} tint="232, 199, 122" />
      </div>
      
      <motion.p
        className="mono"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        style={{ fontSize: '0.75rem', letterSpacing: '0.15em', marginBottom: '20px', position: 'relative', zIndex: 1 }}
      >
        SOURCES &amp; FURTHER READING
      </motion.p>

      <motion.h2
        className="display"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1, delay: 0.15 }}
        style={{
          fontSize: 'clamp(1.6rem, 3.5vw, 2.6rem)',
          textAlign: 'center',
          maxWidth: '700px',
          marginBottom: '24px',
          lineHeight: 1.3,
          position: 'relative',
          zIndex: 1,
          color: 'var(--gold)',
        }}
      >
        None of this is invented. It's just retold.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
        style={{
          color: 'var(--text-muted)',
          fontSize: '0.9rem',
          maxWidth: '520px',
          textAlign: 'center',
          marginBottom: '90px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        Every claim on this site — the delay, the decoding, the message we
        already sent — traces back to real astronomy. Here's where it came from.
      </motion.p>

      <div style={{ width: '100%', maxWidth: '760px', position: 'relative', zIndex: 1 }}>
        {SOURCES.map((source, i) => (
          <motion.div
            key={source.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
            style={{
              display: 'flex',
              gap: '24px',
              padding: '26px 0',
              borderTop: '1px solid rgba(139,143,158,0.18)',
              background: 'rgba(5,7,13,0.55)',
            }}
          >
            <p
              className="mono"
              style={{
                fontSize: '0.8rem',
                color: 'var(--gold)',
                flexShrink: 0,
                width: '32px',
              }}
            >
              {source.id}
            </p>

            <div>
              <p
                style={{
                  fontSize: '0.92rem',
                  color: 'var(--text-primary)',
                  fontWeight: 300,
                  lineHeight: 1.6,
                  marginBottom: '8px',
                }}
              >
                {source.citation}
              </p>
              <p
                className="mono"
                style={{
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                  lineHeight: 1.6,
                }}
              >
                {source.note}
              </p>
            </div>
          </motion.div>
        ))}

        <div style={{ borderTop: '1px solid rgba(139,143,158,0.18)' }} />
      </div>
    </section>
  );
}
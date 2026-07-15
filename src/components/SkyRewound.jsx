import { motion } from 'framer-motion';
import TimeScrubber from './TimeScrubber';
import { SignalCardLeft, SignalCardRight } from './SignalCard';

export default function SkyRewound() {
  return (
    <section style={{
      position: 'relative',
      minHeight: '100vh',
      background: 'var(--bg-nav)',
      padding: '140px 24px 100px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      overflow: 'hidden',
    }}>
      <motion.p
        className="mono"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        style={{ fontSize: '0.75rem', letterSpacing: '0.15em', marginBottom: '20px' }}
      >
        THE SKY, REWOUND
      </motion.p>

      <motion.h2
        className="display"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1, delay: 0.15 }}
        style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', textAlign: 'center', maxWidth: '700px', marginBottom: '20px' }}
      >
        Pull the thread of time.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
        style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: '600px', textAlign: 'center', marginBottom: '70px' }}
      >
        Every star has its own delay. The further back you go, the more of the sky opens up to you.
      </motion.p>

      <div
        style={{
          width: '100%',
          maxWidth: '1300px',
          display: 'flex',
          alignItems: 'stretch',
          justifyContent: 'center',
          gap: '28px',
          flexWrap: 'wrap',
        }}
      >
        <SignalCardLeft />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, delay: 0.2 }}
          style={{ flex: '2 1 500px', maxWidth: '900px', display: 'flex', justifyContent: 'center' }}
        >
          <TimeScrubber />
        </motion.div>

        <SignalCardRight />
      </div>
    </section>
  );
}
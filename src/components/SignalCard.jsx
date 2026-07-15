import { motion } from 'framer-motion';
import AlienHalftone from './AlienHalftone';
import SpaceshipHalftone from './SpaceshipHalftone';

const CARD_GOLD = '#C9A961';

export function SignalCardLeft() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 1 }}
      style={{
        flex: '1 1 240px',
        maxWidth: '260px',
        background: CARD_GOLD,
        borderRadius: '28px',
        padding: '40px 28px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignSelf: 'stretch',
      }}
    >
      <div>
        <p
          className="mono"
          style={{ fontSize: '0.7rem', letterSpacing: '0.12em', color: '#2E2410', marginBottom: '14px' }}
        >
          THE OTHER DIRECTION
        </p>
        <h3
          className="display"
          style={{ fontSize: 'clamp(1.15rem, 2vw, 1.5rem)', color: '#1A1408', lineHeight: 1.35 }}
        >
          We've been sending our own light outward too.
        </h3>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.25 }}
        style={{ marginTop: '28px' }}
      >
        <SpaceshipHalftone width={190} tint="26, 20, 8" />
      </motion.div>
    </motion.div>
  );
}

export function SignalCardRight() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 1, delay: 0.15 }}
      style={{
        flex: '1 1 240px',
        maxWidth: '260px',
        background: CARD_GOLD,
        borderRadius: '28px',
        padding: '40px 28px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignSelf: 'stretch',
      }}
    >
      <p style={{ fontSize: '0.88rem', color: '#1A1408', fontWeight: 300, lineHeight: 1.7 }}>
        In 1974, a radio message left Earth aimed at a star cluster 25,000
        light-years away. If anything answers, whoever sent the reply will
        already be gone — and so, most likely, will we. Every signal we send
        is a message to a future neither of us gets to see.
      </p>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
        style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', marginTop: '20px' }}
      >
        <AlienHalftone width={48} tint="26, 20, 8" variant="a" />
        <AlienHalftone width={40} tint="26, 20, 8" variant="b" />
        <AlienHalftone width={44} tint="26, 20, 8" variant="c" />
      </motion.div>
    </motion.div>
  );
}
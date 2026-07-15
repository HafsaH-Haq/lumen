import { motion } from 'framer-motion';

export default function Closing() {
  return (
    <section style={{
      minHeight: '70vh',
      background: 'var(--bg-deep)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '100px 24px 60px',
    }}>
      <motion.h2
        className="display"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1.2 }}
        style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.6rem)', maxWidth: '650px', lineHeight: 1.4, marginBottom: '60px' }}
      >
        By the time this reaches you, it's already history.
      </motion.h2>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.4 }}
        style={{ width: '40px', height: '1px', background: 'var(--gold)', marginBottom: '40px' }}
      />

      <motion.p
        className="mono"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.6 }}
        style={{ fontSize: '0.7rem', letterSpacing: '0.15em' }}
      >
        LUMEN — AN OBSERVATORY OF LIGHT AND TIME
      </motion.p>
    </section>
  );
}
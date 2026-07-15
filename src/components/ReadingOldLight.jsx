import { motion } from 'framer-motion';

const CONCEPTS = [
  {
    tag: 'SPECTROSCOPY',
    title: 'Light carries a fingerprint.',
    body: 'Split starlight through a prism and it breaks into a barcode of dark lines — each one left by a specific element burning in that star. We\'re not guessing what stars are made of. We\'re reading it.',
  },
  {
    tag: 'REDSHIFT',
    title: 'Light stretches when it runs.',
    body: 'A star moving away from us has light stretched toward red; moving closer, squeezed toward blue. The color itself tells you how a star is moving through space, thousands of years before its light ever reached you.',
  },
  {
    tag: 'THE TELESCOPE',
    title: 'A telescope is a time machine with a lens.',
    body: 'Every telescope built bigger doesn\'t just magnify — it collects older light, from further away. Each generation of instruments reaches a little deeper into the past.',
  },
];

export default function ReadingOldLight() {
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
      }}
    >
      <motion.p
        className="mono"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        style={{ fontSize: '0.75rem', letterSpacing: '0.15em', marginBottom: '20px' }}
      >
        READING OLD LIGHT
      </motion.p>

      <motion.h2
        className="display"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1, delay: 0.15 }}
        style={{
          fontSize: 'clamp(1.8rem, 4vw, 3rem)',
          textAlign: 'center',
          maxWidth: '750px',
          marginBottom: '24px',
          lineHeight: 1.3,
        }}
      >
        We don't just see old light. We decode it.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
        style={{
          color: 'var(--text-muted)',
          fontSize: '0.95rem',
          maxWidth: '560px',
          textAlign: 'center',
          marginBottom: '100px',
        }}
      >
        Distance and time are only half the story. The other half is what
        that ancient light actually tells us once it gets here.
      </motion.p>

      <div
        style={{
          width: '100%',
          maxWidth: '1100px',
          display: 'flex',
          gap: '32px',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        {CONCEPTS.map((concept, i) => (
          <motion.div
            key={concept.tag}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: i * 0.15 }}
            style={{
              flex: '1 1 280px',
              maxWidth: '340px',
              borderTop: '1px solid rgba(232,199,122,0.35)',
              paddingTop: '24px',
            }}
          >
            <p
              className="mono"
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.1em',
                color: 'var(--gold)',
                marginBottom: '18px',
              }}
            >
              {String(i + 1).padStart(2, '0')} — {concept.tag}
            </p>
            <h3
              className="display"
              style={{
                fontSize: '1.3rem',
                marginBottom: '14px',
                lineHeight: 1.35,
              }}
            >
              {concept.title}
            </h3>
            <p
              style={{
                fontSize: '0.9rem',
                color: 'var(--text-muted)',
                fontWeight: 300,
                lineHeight: 1.75,
              }}
            >
              {concept.body}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.9 }}
        className="mono"
        style={{
          marginTop: '100px',
          fontSize: '0.8rem',
          color: 'var(--text-muted)',
          letterSpacing: '0.05em',
          textAlign: 'center',
          maxWidth: '520px',
        }}
      >
        None of this tells us what a star is doing right now. Only ever what it was doing.
      </motion.p>
    </section>
  );
}
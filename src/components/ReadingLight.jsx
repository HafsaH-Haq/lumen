import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import Starfield from './Starfield';
import TelescopeHalftone from './TelescopeHalftone';
import ObserverHalftone from './ObserverHalftone';
import PlanetHalftone from './PlanetHalftone';
import RingedPlanet from './RingedPlanet';

const CONCEPTS = [
  {
    label: '01',
    title: 'Spectroscopy',
    text: 'Every element burns a different signature into light. Split starlight through a prism and you get a barcode — read it, and you know exactly what a star is made of, from a thousand light-years away.',
  },
  {
    label: '02',
    title: 'Redshift',
    text: "As the universe expands, light stretches toward red on its way to us. The more red-shifted a galaxy's light, the faster it's moving away — and the farther back in time we're seeing it.",
  },
  {
    label: '03',
    title: 'Telescopes',
    text: "A telescope isn't magnifying distance — it's collecting light. Bigger mirrors gather more of it, pulling in photons too faint and too old for the human eye to catch on its own.",
  },
];

export default function ReadingLight() {
  return (
    <section style={{
      position: 'relative',
      minHeight: '100vh',
      background: 'var(--bg-deep)',
      padding: '140px 24px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      overflow: 'hidden',
    }}>
      <Canvas
        camera={{ position: [0, 0, 15], fov: 60 }}
        style={{ position: 'absolute', inset: 0, opacity: 0.5, zIndex: 0 }}
      >
        <Starfield />
      </Canvas>

      {/* Mars, top-right */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.85 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        style={{ position: 'absolute', top: '6%', right: '8%', zIndex: 0 }}
      >
        <PlanetHalftone size={90} cellSize={4} tint="210, 130, 95" bands={false} />
      </motion.div>

      {/* Saturn, bottom-left */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.8 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay: 0.3 }}
        style={{ position: 'absolute', bottom: '8%', left: '4%', zIndex: 0 }}
      >
        <RingedPlanet size={100} cellSize={4} tint="222, 190, 140" />
      </motion.div>

      {/* Small moon, mid-left */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.7 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay: 0.5 }}
        style={{ position: 'absolute', top: '40%', left: '10%', zIndex: 0 }}
      >
        <PlanetHalftone size={50} cellSize={3} tint="180, 178, 170" bands={false} />
      </motion.div>

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
        <motion.p
          className="mono"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          style={{ fontSize: '0.75rem', letterSpacing: '0.15em', marginBottom: '20px' }}
        >
          HOW WE DECODE OLD LIGHT
        </motion.p>

        <motion.h2
          className="display"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, delay: 0.15 }}
          style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', textAlign: 'center', maxWidth: '750px', marginBottom: '80px' }}
        >
          Light carries more than it looks like.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1 }}
          style={{
            marginBottom: '80px',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            gap: '-20px',
          }}
        >
          <div style={{ marginRight: '-10px', zIndex: 1 }}>
            <ObserverHalftone width={110} />
          </div>
          <div style={{ opacity: 0.9 }}>
            <TelescopeHalftone />
          </div>
        </motion.div>

        <div style={{
          width: '100%',
          maxWidth: '1000px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '48px',
        }}>
          {CONCEPTS.map((concept, i) => (
            <motion.div
              key={concept.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.9, delay: i * 0.15 }}
            >
              <p className="mono" style={{ fontSize: '0.75rem', color: 'var(--gold)', marginBottom: '10px' }}>
                {concept.label}
              </p>
              <h3 className="display" style={{ fontSize: '1.3rem', marginBottom: '12px' }}>
                {concept.title}
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', fontWeight: 300, lineHeight: 1.6 }}>
                {concept.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
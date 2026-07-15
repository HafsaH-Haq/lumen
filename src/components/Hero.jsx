import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import Starfield from './Starfield';
import AstronautHalftone from './AstronautHalftone';
import PlanetHalftone from './PlanetHalftone';
import OrbitLines from './OrbitLines';

export default function Hero() {
  return (
    <section style={{ position: 'relative', minHeight: '100vh', width: '100%', background: 'var(--bg-deep)', overflow: 'hidden' }}>
      <Canvas
        camera={{ position: [0, 0, 15], fov: 60 }}
        style={{ position: 'absolute', inset: 0, opacity: 0.85, zIndex: 0 }}
      >
        <Starfield />
      </Canvas>

      <OrbitLines />

      {/* Jupiter, top-left */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.9 }}
        transition={{ duration: 1.6, delay: 0.3 }}
        style={{ position: 'absolute', top: '7%', left: '5%', zIndex: 0 }}
      >
        <PlanetHalftone size={165} cellSize={5} tint="222, 178, 122" bands={true} />
      </motion.div>

      {/* Neptune, bottom-right */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85 }}
        transition={{ duration: 1.6, delay: 0.6 }}
        style={{ position: 'absolute', bottom: '8%', right: '6%', zIndex: 0 }}
      >
        <PlanetHalftone size={120} cellSize={4} tint="120, 160, 220" bands={false} />
      </motion.div>

      <div style={{
        position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column',
        alignItems: 'center', paddingTop: '80px', textAlign: 'center'
      }}>
        <motion.p
          className="mono"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          style={{ fontSize: '0.75rem', letterSpacing: '0.15em', marginBottom: '24px' }}
        >
          LUMEN — AN OBSERVATORY OF LIGHT AND TIME
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          style={{ width: 'min(420px, 80vw)', marginBottom: '40px' }}
        >
          <AstronautHalftone />
        </motion.div>

        <motion.h1
          className="display"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          style={{ fontSize: 'clamp(1.8rem, 4.5vw, 3.2rem)', maxWidth: '850px', lineHeight: 1.2, padding: '0 24px' }}
        >
          You are not looking at the sky.<br />You are looking at the past.
        </motion.h1>

        <motion.p
          className="mono"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          style={{ marginTop: '20px', fontSize: '0.8rem', color: 'var(--text-muted)', paddingBottom: '80px' }}
        >
          SOME OF THIS LIGHT LEFT BEFORE YOU WERE BORN
        </motion.p>
      </div>
    </section>
  );
}
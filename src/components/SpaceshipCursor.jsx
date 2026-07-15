import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function SpaceshipCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // spring smoothing so it trails slightly instead of snapping
  const springX = useSpring(cursorX, { damping: 22, stiffness: 300, mass: 0.4 });
  const springY = useSpring(cursorY, { damping: 22, stiffness: 300, mass: 0.4 });

  const rotation = useRef(0);
  const lastPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      const dx = e.clientX - lastPos.current.x;
      const dy = e.clientY - lastPos.current.y;
      if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
        rotation.current = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
      }
      lastPos.current = { x: e.clientX, y: e.clientY };
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [cursorX, cursorY]);

  return (
    <motion.div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    >
      <motion.svg
        width="34"
        height="34"
        viewBox="0 0 34 34"
        style={{ rotate: rotation.current }}
        animate={{ rotate: rotation.current }}
        transition={{ type: 'spring', damping: 20, stiffness: 200 }}
      >
        {/* trailing exhaust glow */}
        <ellipse cx="17" cy="26" rx="4" ry="7" fill="#E8C77A" opacity="0.35" />

        {/* hull */}
        <path
          d="M17 3 C21 10, 22 17, 19 26 L15 26 C12 17, 13 10, 17 3 Z"
          fill="#F2F0EA"
          stroke="#4A5A8C"
          strokeWidth="0.8"
        />

        {/* cockpit window */}
        <circle cx="17" cy="13" r="3" fill="#0A0E1A" stroke="#E8C77A" strokeWidth="0.8" />

        {/* side fins */}
        <path d="M15 20 L9 26 L15 24 Z" fill="#4A5A8C" />
        <path d="M19 20 L25 26 L19 24 Z" fill="#4A5A8C" />
      </motion.svg>
    </motion.div>
  );
}
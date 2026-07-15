import { useRef, useEffect } from 'react';
import { renderHalftone } from '../utils/halftone';

const WIDTH = 220;
const HEIGHT = 140;
const CELL = 4;

function drawSignalWave(ctx) {
  ctx.strokeStyle = '#cfc6ad';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';

  // three concentric radiating arcs, like a signal/broadcast icon
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(30, 70, 40 + i * 32, -0.7, 0.7);
    ctx.stroke();
  }

  // source dot
  ctx.fillStyle = '#cfc6ad';
  ctx.beginPath();
  ctx.arc(30, 70, 9, 0, Math.PI * 2);
  ctx.fill();
}

export default function SignalWaveHalftone({ width = 160, tint = '139, 143, 158', opacity = 1 }) {
  const canvasRef = useRef();

  useEffect(() => {
    const offscreen = document.createElement('canvas');
    offscreen.width = WIDTH;
    offscreen.height = HEIGHT;
    const offCtx = offscreen.getContext('2d');
    offCtx.clearRect(0, 0, WIDTH, HEIGHT);
    offCtx.fillStyle = '#000000';
    offCtx.fillRect(0, 0, WIDTH, HEIGHT);
    drawSignalWave(offCtx);

    const canvas = canvasRef.current;
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    const ctx = canvas.getContext('2d');
    renderHalftone(offCtx, ctx, WIDTH, HEIGHT, CELL, tint);
  }, [tint]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width, height: (width * HEIGHT) / WIDTH, display: 'block', opacity }}
    />
  );
}
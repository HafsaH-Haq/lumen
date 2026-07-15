import { useRef, useEffect } from 'react';
import { renderHalftone } from '../utils/halftone';

const WIDTH = 220;
const HEIGHT = 120;
const CELL = 4;

function drawSpaceshipSilhouette(ctx) {
  ctx.clearRect(0, 0, WIDTH, HEIGHT);
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  ctx.fillStyle = '#cfc6ad';

  // main saucer body
  ctx.beginPath();
  ctx.ellipse(110, 68, 95, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  // lower hull curve
  ctx.beginPath();
  ctx.moveTo(35, 68);
  ctx.quadraticCurveTo(110, 100, 185, 68);
  ctx.quadraticCurveTo(110, 82, 35, 68);
  ctx.closePath();
  ctx.fill();

  // dome
  ctx.beginPath();
  ctx.ellipse(110, 42, 42, 34, 0, Math.PI, 0);
  ctx.fill();

  // dome highlight window
  ctx.fillStyle = '#000000';
  ctx.beginPath();
  ctx.ellipse(110, 40, 26, 18, 0, Math.PI, 0);
  ctx.fill();

  // fin lights along the rim
  ctx.fillStyle = '#cfc6ad';
  for (let i = 0; i < 6; i++) {
    const x = 45 + i * 26;
    ctx.beginPath();
    ctx.ellipse(x, 70, 5, 3, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // landing beam
  ctx.beginPath();
  ctx.moveTo(95, 90);
  ctx.lineTo(125, 90);
  ctx.lineTo(140, 118);
  ctx.lineTo(80, 118);
  ctx.closePath();
  ctx.fill();
}

export default function SpaceshipHalftone({ width = 140, tint = '232, 223, 200' }) {
  const canvasRef = useRef();

  useEffect(() => {
    const offscreen = document.createElement('canvas');
    offscreen.width = WIDTH;
    offscreen.height = HEIGHT;
    const offCtx = offscreen.getContext('2d');
    drawSpaceshipSilhouette(offCtx);

    const canvas = canvasRef.current;
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    const ctx = canvas.getContext('2d');
    renderHalftone(offCtx, ctx, WIDTH, HEIGHT, CELL, tint);
  }, [tint]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width, height: (width * HEIGHT) / WIDTH, display: 'block' }}
    />
  );
}
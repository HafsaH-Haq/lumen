import { useRef, useEffect } from 'react';
import { renderHalftone } from '../utils/halftone';

const WIDTH = 200;
const HEIGHT = 160;
const CELL = 4;

function drawPrism(ctx) {
  ctx.fillStyle = '#cfc6ad';

  // triangle prism
  ctx.beginPath();
  ctx.moveTo(70, 20);
  ctx.lineTo(30, 100);
  ctx.lineTo(110, 100);
  ctx.closePath();
  ctx.fill();

  // incoming beam
  ctx.fillRect(0, 55, 32, 4);

  // outgoing split beams (fanning out)
  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.translate(105, 65);
    ctx.rotate(-0.3 + i * 0.15);
    ctx.fillRect(0, -2, 90, 3);
    ctx.restore();
  }
}

export default function PrismHalftone({ width = 150, tint = '139, 143, 158', opacity = 1 }) {
  const canvasRef = useRef();

  useEffect(() => {
    const offscreen = document.createElement('canvas');
    offscreen.width = WIDTH;
    offscreen.height = HEIGHT;
    const offCtx = offscreen.getContext('2d');
    offCtx.clearRect(0, 0, WIDTH, HEIGHT);
    offCtx.fillStyle = '#000000';
    offCtx.fillRect(0, 0, WIDTH, HEIGHT);
    drawPrism(offCtx);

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
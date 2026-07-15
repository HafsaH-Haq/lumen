import { useRef, useEffect } from 'react';
import { renderHalftone } from '../utils/halftone';

const WIDTH = 200;
const HEIGHT = 140;
const CELL = 4;

function drawBook(ctx) {
  ctx.fillStyle = '#cfc6ad';

  // left page
  ctx.beginPath();
  ctx.moveTo(100, 20);
  ctx.lineTo(20, 35);
  ctx.lineTo(20, 120);
  ctx.lineTo(100, 110);
  ctx.closePath();
  ctx.fill();

  // right page
  ctx.beginPath();
  ctx.moveTo(100, 20);
  ctx.lineTo(180, 35);
  ctx.lineTo(180, 120);
  ctx.lineTo(100, 110);
  ctx.closePath();
  ctx.fill();

  // spine shadow line
  ctx.fillStyle = '#000000';
  ctx.beginPath();
  ctx.moveTo(98, 21);
  ctx.lineTo(102, 21);
  ctx.lineTo(102, 111);
  ctx.lineTo(98, 111);
  ctx.closePath();
  ctx.fill();

  // faux text lines, left page
  ctx.fillStyle = '#000000';
  for (let i = 0; i < 5; i++) {
    ctx.fillRect(32, 48 + i * 12, 55 - i * 3, 3);
  }
  // faux text lines, right page
  for (let i = 0; i < 5; i++) {
    ctx.fillRect(112, 48 + i * 12, 55 - i * 3, 3);
  }
}

export default function BookHalftone({ width = 140, tint = '139, 143, 158', opacity = 1 }) {
  const canvasRef = useRef();

  useEffect(() => {
    const offscreen = document.createElement('canvas');
    offscreen.width = WIDTH;
    offscreen.height = HEIGHT;
    const offCtx = offscreen.getContext('2d');
    offCtx.clearRect(0, 0, WIDTH, HEIGHT);
    offCtx.fillStyle = '#000000';
    offCtx.fillRect(0, 0, WIDTH, HEIGHT);
    drawBook(offCtx);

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
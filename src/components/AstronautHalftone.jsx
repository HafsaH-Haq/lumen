import { useRef, useEffect } from 'react';
import { renderHalftone } from '../utils/halftone';

const WIDTH = 420;
const HEIGHT = 520;
const CELL = 6;

function drawAstronautSilhouette(ctx) {
  ctx.clearRect(0, 0, WIDTH, HEIGHT);
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  ctx.fillStyle = '#555555';
  ctx.beginPath();
  ctx.ellipse(210, 470, 190, 130, 0, Math.PI, 2 * Math.PI);
  ctx.fill();

  ctx.fillStyle = '#888888';
  ctx.beginPath();
  ctx.ellipse(210, 400, 140, 60, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#e8dfc8';
  ctx.beginPath();
  ctx.ellipse(200, 260, 155, 165, -0.05, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#111111';
  ctx.beginPath();
  ctx.ellipse(215, 265, 110, 125, -0.05, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#dcd3ba';
  ctx.beginPath();
  ctx.ellipse(170, 210, 22, 60, -0.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#a89f88';
  ctx.beginPath();
  ctx.ellipse(255, 300, 14, 40, -0.3, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#cfc6ad';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(70, 330);
  ctx.quadraticCurveTo(10, 280, 40, 200);
  ctx.stroke();

  ctx.fillStyle = '#cfc6ad';
  ctx.beginPath();
  ctx.arc(40, 200, 8, 0, Math.PI * 2);
  ctx.fill();
}

export default function AstronautHalftone() {
  const canvasRef = useRef();

  useEffect(() => {
    const offscreen = document.createElement('canvas');
    offscreen.width = WIDTH;
    offscreen.height = HEIGHT;
    const offCtx = offscreen.getContext('2d');
    drawAstronautSilhouette(offCtx);

    const canvas = canvasRef.current;
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    const ctx = canvas.getContext('2d');
    renderHalftone(offCtx, ctx, WIDTH, HEIGHT, CELL, '232, 223, 200');
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: '100%', maxWidth: '420px', height: 'auto', display: 'block', margin: '0 auto' }}
    />
  );
}
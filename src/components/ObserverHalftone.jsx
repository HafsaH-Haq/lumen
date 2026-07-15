import { useRef, useEffect } from 'react';
import { renderHalftone } from '../utils/halftone';

const WIDTH = 160;
const HEIGHT = 320;
const CELL = 5;

function drawObserverSilhouette(ctx) {
  ctx.clearRect(0, 0, WIDTH, HEIGHT);
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  ctx.fillStyle = '#cfc6ad';

  // legs
  ctx.beginPath();
  ctx.moveTo(55, 320);
  ctx.lineTo(60, 210);
  ctx.lineTo(78, 210);
  ctx.lineTo(80, 320);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(85, 320);
  ctx.lineTo(82, 210);
  ctx.lineTo(100, 210);
  ctx.lineTo(105, 320);
  ctx.closePath();
  ctx.fill();

  // torso (slightly leaning forward toward telescope)
  ctx.beginPath();
  ctx.moveTo(50, 215);
  ctx.quadraticCurveTo(45, 140, 60, 100);
  ctx.lineTo(110, 95);
  ctx.quadraticCurveTo(120, 145, 110, 215);
  ctx.closePath();
  ctx.fill();

  // head
  ctx.beginPath();
  ctx.ellipse(78, 65, 26, 30, -0.1, 0, Math.PI * 2);
  ctx.fill();

  // arm reaching up/forward to eyepiece
  ctx.beginPath();
  ctx.moveTo(105, 110);
  ctx.quadraticCurveTo(140, 100, 150, 70);
  ctx.lineTo(160, 78);
  ctx.quadraticCurveTo(148, 118, 112, 128);
  ctx.closePath();
  ctx.fill();

  // back arm, resting
  ctx.beginPath();
  ctx.moveTo(58, 115);
  ctx.quadraticCurveTo(35, 150, 40, 205);
  ctx.lineTo(55, 205);
  ctx.quadraticCurveTo(52, 155, 68, 122);
  ctx.closePath();
  ctx.fill();
}

export default function ObserverHalftone({ width = 130 }) {
  const canvasRef = useRef();

  useEffect(() => {
    const offscreen = document.createElement('canvas');
    offscreen.width = WIDTH;
    offscreen.height = HEIGHT;
    const offCtx = offscreen.getContext('2d');
    drawObserverSilhouette(offCtx);

    const canvas = canvasRef.current;
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    const ctx = canvas.getContext('2d');
    renderHalftone(offCtx, ctx, WIDTH, HEIGHT, CELL, '232, 223, 200');
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ width, height: (width * HEIGHT) / WIDTH, display: 'block' }}
    />
  );
}
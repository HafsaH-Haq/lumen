import { useRef, useEffect } from 'react';
import { renderHalftone } from '../utils/halftone';

const WIDTH = 120;
const HEIGHT = 200;
const CELL = 4;

function drawAlienA(ctx) {
  // slender, classic grey — same as before
  ctx.fillStyle = '#cfc6ad';
  ctx.beginPath();
  ctx.moveTo(45, 200); ctx.lineTo(48, 140); ctx.lineTo(58, 140); ctx.lineTo(56, 200);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(62, 200); ctx.lineTo(62, 140); ctx.lineTo(72, 140); ctx.lineTo(75, 200);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(42, 145); ctx.quadraticCurveTo(38, 95, 48, 65); ctx.lineTo(72, 65);
  ctx.quadraticCurveTo(82, 95, 78, 145); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(46, 75); ctx.quadraticCurveTo(20, 90, 15, 130); ctx.lineTo(22, 132);
  ctx.quadraticCurveTo(30, 95, 52, 82); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(74, 75); ctx.quadraticCurveTo(100, 90, 105, 130); ctx.lineTo(98, 132);
  ctx.quadraticCurveTo(90, 95, 68, 82); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8dfc8';
  ctx.beginPath(); ctx.ellipse(60, 32, 30, 34, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#111111';
  ctx.beginPath(); ctx.ellipse(46, 32, 10, 14, -0.2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(74, 32, 10, 14, 0.2, 0, Math.PI * 2); ctx.fill();
}

function drawAlienB(ctx) {
  // shorter, stockier, arms crossed low, rounder head
  ctx.fillStyle = '#cfc6ad';
  ctx.beginPath();
  ctx.moveTo(48, 200); ctx.lineTo(50, 155); ctx.lineTo(60, 155); ctx.lineTo(58, 200);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(64, 200); ctx.lineTo(64, 155); ctx.lineTo(74, 155); ctx.lineTo(76, 200);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(44, 158); ctx.quadraticCurveTo(40, 110, 50, 80); ctx.lineTo(74, 80);
  ctx.quadraticCurveTo(84, 110, 80, 158); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(48, 88); ctx.quadraticCurveTo(30, 110, 38, 140); ctx.lineTo(48, 138);
  ctx.quadraticCurveTo(42, 112, 55, 95); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(76, 88); ctx.quadraticCurveTo(94, 110, 86, 140); ctx.lineTo(76, 138);
  ctx.quadraticCurveTo(82, 112, 69, 95); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8dfc8';
  ctx.beginPath(); ctx.ellipse(62, 48, 34, 38, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#111111';
  ctx.beginPath(); ctx.ellipse(48, 48, 11, 15, -0.15, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(76, 48, 11, 15, 0.15, 0, Math.PI * 2); ctx.fill();
}

function drawAlienC(ctx) {
  // tall, one arm raised in greeting, narrow head tilted
  ctx.fillStyle = '#cfc6ad';
  ctx.beginPath();
  ctx.moveTo(46, 200); ctx.lineTo(49, 138); ctx.lineTo(58, 138); ctx.lineTo(56, 200);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(63, 200); ctx.lineTo(63, 138); ctx.lineTo(72, 138); ctx.lineTo(74, 200);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(43, 142); ctx.quadraticCurveTo(38, 90, 50, 58); ctx.lineTo(70, 58);
  ctx.quadraticCurveTo(80, 90, 76, 142); ctx.closePath(); ctx.fill();
  // arm down
  ctx.beginPath();
  ctx.moveTo(46, 68); ctx.quadraticCurveTo(22, 85, 18, 125); ctx.lineTo(25, 127);
  ctx.quadraticCurveTo(33, 90, 52, 75); ctx.closePath(); ctx.fill();
  // arm raised
  ctx.beginPath();
  ctx.moveTo(72, 65); ctx.quadraticCurveTo(95, 45, 100, 15); ctx.lineTo(93, 12);
  ctx.quadraticCurveTo(86, 40, 66, 72); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8dfc8';
  ctx.beginPath(); ctx.ellipse(58, 28, 27, 32, -0.08, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#111111';
  ctx.beginPath(); ctx.ellipse(45, 28, 9, 13, -0.25, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(70, 28, 9, 13, 0.1, 0, Math.PI * 2); ctx.fill();
}

const VARIANTS = { a: drawAlienA, b: drawAlienB, c: drawAlienC };

export default function AlienHalftone({ width = 70, tint = '232, 223, 200', variant = 'a' }) {
  const canvasRef = useRef();

  useEffect(() => {
    const offscreen = document.createElement('canvas');
    offscreen.width = WIDTH;
    offscreen.height = HEIGHT;
    const offCtx = offscreen.getContext('2d');
    offCtx.clearRect(0, 0, WIDTH, HEIGHT);
    offCtx.fillStyle = '#000000';
    offCtx.fillRect(0, 0, WIDTH, HEIGHT);
    (VARIANTS[variant] || drawAlienA)(offCtx);

    const canvas = canvasRef.current;
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    const ctx = canvas.getContext('2d');
    renderHalftone(offCtx, ctx, WIDTH, HEIGHT, CELL, tint);
  }, [tint, variant]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width, height: (width * HEIGHT) / WIDTH, display: 'block' }}
    />
  );
}
export function renderHalftone(sourceCtx, targetCtx, width, height, cellSize, colorRgb = '232, 223, 200') {
  const imageData = sourceCtx.getImageData(0, 0, width, height).data;
  targetCtx.clearRect(0, 0, width, height);

  for (let y = 0; y < height; y += cellSize) {
    for (let x = 0; x < width; x += cellSize) {
      let total = 0;
      let count = 0;
      for (let dy = 0; dy < cellSize; dy++) {
        for (let dx = 0; dx < cellSize; dx++) {
          const px = x + dx;
          const py = y + dy;
          if (px >= width || py >= height) continue;
          const idx = (py * width + px) * 4;
          total += (imageData[idx] + imageData[idx + 1] + imageData[idx + 2]) / 3;
          count++;
        }
      }
      const brightness = total / count / 255;
      if (brightness < 0.05) continue;

      const size = brightness * cellSize * 0.95;
      const cx = x + cellSize / 2;
      const cy = y + cellSize / 2;

      targetCtx.fillStyle = `rgba(${colorRgb}, ${0.4 + brightness * 0.6})`;

      const useSquare = (x + y) % 17 === 0;
      if (useSquare) {
        targetCtx.fillRect(cx - size / 2, cy - size / 2, size, size);
      } else {
        targetCtx.beginPath();
        targetCtx.arc(cx, cy, size / 2, 0, Math.PI * 2);
        targetCtx.fill();
      }
    }
  }
}
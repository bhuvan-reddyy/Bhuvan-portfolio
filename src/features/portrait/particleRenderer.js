// Ordered dithering preserves tiny facial details on a coarse square grid.
const dither = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const colors = [
  "#19232e",
  "#293a4d",
  "#405970",
  "#64829b",
  "#9db7ca",
  "#dfedf3",
];

export function portraitTone(red, green, blue, x, y) {
  const light = (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255;
  const chroma = Math.max(red, green, blue) - Math.min(red, green, blue);
  // The source headshot has a flat, neutral midtone backdrop.
  const backdrop = chroma < 17 && light > 0.43 && light < 0.64;
  const brightness = Math.pow(Math.min(1, light * 1.28), 0.82);
  const offset = (dither[(y % 4) * 4 + (x % 4)] - 7.5) / 16;
  return backdrop
    ? -1
    : Math.min(
        colors.length - 1,
        Math.floor(brightness * colors.length + offset) - 1,
      );
}

function random(seed) {
  const value = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return value - Math.floor(value);
}

export function createPortraitScene(canvas, image, compact) {
  const context = canvas.getContext("2d");
  const sampler = document.createElement("canvas");
  const sampleContext = sampler.getContext("2d");
  if (!context || !sampleContext || !canvas.clientWidth || !canvas.clientHeight)
    return null;

  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  context.setTransform(ratio, 0, 0, ratio, 0, 0);

  const cell = compact ? 3 : Math.max(4, Math.min(5.5, width / 255));
  const portraitWidth = compact
    ? Math.min(width * 1.03, height * 1.12)
    : Math.min(width * 0.84, height * 1.36);
  const portraitHeight =
    (portraitWidth * image.naturalHeight) / image.naturalWidth;
  const centerX = width * (compact ? 0.54 : 0.73);
  const centerY = height * (compact ? 0.6 : 0.59);
  const left = Math.round((centerX - portraitWidth / 2) / cell) * cell;
  const top = Math.round((centerY - portraitHeight / 2) / cell) * cell;
  const columns = Math.max(1, Math.round(portraitWidth / cell));
  const rows = Math.max(1, Math.round(portraitHeight / cell));

  sampler.width = columns;
  sampler.height = rows;
  sampleContext.drawImage(image, 0, 0, columns, rows);
  const pixels = sampleContext.getImageData(0, 0, columns, rows).data;
  const groups = colors.map(() => []);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const index = (y * columns + x) * 4;
      const tone = portraitTone(
        pixels[index],
        pixels[index + 1],
        pixels[index + 2],
        x,
        y,
      );
      if (tone < 0) continue;
      const targetX = left + x * cell;
      const targetY = top + y * cell;
      const angle = random(index + 1) * Math.PI * 2;
      const spread = 0.45 + random(index + 3) * 0.68;
      const startX = centerX + Math.cos(angle) * width * spread;
      const startY = centerY + Math.sin(angle) * height * spread;
      groups[tone].push({
        targetX,
        targetY,
        startX,
        startY,
        delay: random(index + 2) * 0.42,
      });
    }
  }

  function draw(progress) {
    context.clearRect(0, 0, width, height);
    // A few dim pixels continue beyond the silhouette to soften the crop.
    context.fillStyle = "rgba(144,181,205,.14)";
    for (let index = 0; index < (compact ? 35 : 105); index++) {
      const x = Math.floor((random(index + 101) * width) / cell) * cell;
      const y = Math.floor((random(index + 302) * height) / cell) * cell;
      context.fillRect(x, y, cell * 0.58, cell * 0.58);
    }
    groups.forEach((points, tone) => {
      context.fillStyle = colors[tone];
      for (const point of points) {
        const fraction = Math.min(
          1,
          Math.max(0, (progress - point.delay) / (1 - point.delay)),
        );
        if (fraction === 0) continue;
        const travel = 1 - Math.pow(1 - fraction, 3);
        const x = point.startX + (point.targetX - point.startX) * travel;
        const y = point.startY + (point.targetY - point.startY) * travel;
        const size = cell * (tone < 2 ? 0.71 : 0.97);
        context.fillRect(Math.round(x), Math.round(y), size, size);
      }
    });
  }

  return { draw };
}

import * as THREE from 'three';

function makeCanvas(width = 256, height = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

export function createBoardFormedConcreteTexture() {
  const canvas = makeCanvas(512, 512);
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#cfcbc2';
  ctx.fillRect(0, 0, 512, 512);

  // Formwork plank bands
  const bandHeight = 64;
  for (let y = 0; y < 512; y += bandHeight) {
    const shade = 198 + ((y / bandHeight) % 3) * 5;
    ctx.fillStyle = `rgb(${shade}, ${shade - 3}, ${shade - 9})`;
    ctx.fillRect(0, y, 512, bandHeight - 2);
    ctx.fillStyle = 'rgba(40, 44, 48, 0.14)';
    ctx.fillRect(0, y + bandHeight - 2, 512, 2);
  }

  // Subtle aggregate grain
  for (let i = 0; i < 3200; i += 1) {
    const x = (i * 73) % 512;
    const y = (i * 137) % 512;
    const alpha = (i % 5) * 0.015;
    ctx.fillStyle = i % 2 === 0 ? `rgba(255,255,255,${alpha})` : `rgba(30,34,38,${alpha})`;
    ctx.fillRect(x, y, 2, 2);
  }

  // Formwork tie-rod recesses
  const ties = [
    [128, 96],
    [384, 96],
    [128, 224],
    [384, 224],
    [128, 352],
    [384, 352],
    [128, 480],
    [384, 480],
  ];
  for (const [tx, ty] of ties) {
    ctx.beginPath();
    ctx.arc(tx, ty, 4, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(40, 44, 48, 0.28)';
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createTravertineTexture() {
  const canvas = makeCanvas(512, 512);
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#ddd6c7';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 90; i += 1) {
    const y = (i * 19) % 512;
    const h = 2 + (i % 4);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(176, 162, 138, 0.16)' : 'rgba(255, 252, 245, 0.22)';
    ctx.fillRect(0, y, 512, h);
  }

  // Slab joints
  ctx.strokeStyle = 'rgba(70, 68, 62, 0.18)';
  ctx.lineWidth = 2;
  for (let y = 128; y < 512; y += 128) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }
  for (let x = 256; x < 512; x += 256) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createOakTimberTexture() {
  const canvas = makeCanvas(512, 512);
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#8d6847';
  ctx.fillRect(0, 0, 512, 512);

  const plankWidth = 64;
  for (let x = 0; x < 512; x += plankWidth) {
    const delta = ((x / plankWidth) % 3) * 7 - 7;
    ctx.fillStyle = `rgb(${141 + delta}, ${104 + delta}, ${71 + delta})`;
    ctx.fillRect(x, 0, plankWidth - 2, 512);

    ctx.fillStyle = 'rgba(42, 28, 16, 0.25)';
    ctx.fillRect(x + plankWidth - 2, 0, 2, 512);

    for (let g = 0; g < 22; g += 1) {
      const gx = x + 4 + ((g * 13) % (plankWidth - 8));
      ctx.fillStyle = 'rgba(55, 36, 20, 0.12)';
      ctx.fillRect(gx, 0, 1, 512);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 3);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

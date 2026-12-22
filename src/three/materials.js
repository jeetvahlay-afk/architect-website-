import * as THREE from 'three';

function createSeededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0xffffffff;
  };
}

function configureTexture(texture, repeatX, repeatY, isColor, maxAnisotropy) {
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeatX, repeatY);
  texture.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  texture.anisotropy = Math.min(8, Math.max(1, maxAnisotropy));
  return texture;
}

function createArchitecturalConcreteMaps(maxAnisotropy) {
  const size = 512;
  const albedo = document.createElement('canvas');
  albedo.width = size;
  albedo.height = size;
  const bump = document.createElement('canvas');
  bump.width = size;
  bump.height = size;

  const ctx = albedo.getContext('2d');
  const bCtx = bump.getContext('2d');
  const rand = createSeededRandom(104729);

  ctx.fillStyle = '#a8a8a3';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Subtle horizontal architectural formwork panels (strict neutral greyscale)
  const bands = 8;
  const bandHeight = size / bands;
  for (let i = 0; i < bands; i++) {
    const y = i * bandHeight;
    const toneDelta = Math.round((rand() - 0.5) * 14);
    const v = 168 + toneDelta;
    ctx.fillStyle = `rgb(${v},${v},${v - 2})`;
    ctx.fillRect(0, y, size, bandHeight - 2);

    ctx.fillStyle = 'rgba(72, 72, 70, 0.34)';
    ctx.fillRect(0, y + bandHeight - 2, size, 2);
    bCtx.fillStyle = 'rgb(48,48,48)';
    bCtx.fillRect(0, y + bandHeight - 2, size, 2);
  }

  // Fine mineral aggregate speckle
  for (let i = 0; i < 4200; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const w = 1 + rand() * 2.5;
    const alpha = 0.03 + rand() * 0.06;
    const light = rand() > 0.5;
    ctx.fillStyle = light ? `rgba(246,246,244,${alpha})` : `rgba(82,82,80,${alpha})`;
    ctx.fillRect(x, y, w, w);
    bCtx.fillStyle = light ? `rgba(164,164,164,${alpha})` : `rgba(92,92,92,${alpha})`;
    bCtx.fillRect(x, y, w, w);
  }

  // Precision formwork tie-rod recesses
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const x = (col + 0.5) * (size / 4);
      const y = (row + 0.5) * (size / 4);
      ctx.fillStyle = 'rgba(68, 68, 66, 0.44)';
      ctx.beginPath();
      ctx.arc(x, y, 2.2, 0, Math.PI * 2);
      ctx.fill();
      bCtx.fillStyle = '#242424';
      ctx.beginPath();
      bCtx.arc(x, y, 2.8, 0, Math.PI * 2);
      bCtx.fill();
    }
  }

  return {
    map: configureTexture(new THREE.CanvasTexture(albedo), 2, 1.5, true, maxAnisotropy),
    bumpMap: configureTexture(new THREE.CanvasTexture(bump), 2, 1.5, false, maxAnisotropy),
  };
}

function createPrecastCladdingMaps(maxAnisotropy) {
  const size = 512;
  const albedo = document.createElement('canvas');
  albedo.width = size;
  albedo.height = size;
  const bump = document.createElement('canvas');
  bump.width = size;
  bump.height = size;

  const ctx = albedo.getContext('2d');
  const bCtx = bump.getContext('2d');
  const rand = createSeededRandom(31415);

  ctx.fillStyle = '#bdbdb8';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#868686';
  bCtx.fillRect(0, 0, size, size);

  // Subtle honed mineral veining
  for (let i = 0; i < 48; i++) {
    const y = rand() * size;
    const h = 1 + rand() * 4;
    const alpha = 0.04 + rand() * 0.08;
    ctx.fillStyle = rand() > 0.5 ? `rgba(172,172,168,${alpha})` : `rgba(244,244,241,${alpha})`;
    ctx.fillRect(0, y, size, h);
  }

  // Crisp Swiss ashlar precast joint lines
  const rows = 4;
  const rowH = size / rows;
  ctx.strokeStyle = 'rgba(72, 72, 70, 0.34)';
  ctx.lineWidth = 2;
  bCtx.strokeStyle = '#363636';
  bCtx.lineWidth = 2;
  for (let r = 0; r < rows; r++) {
    const y = r * rowH;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(size, y);
    ctx.stroke();
    bCtx.beginPath();
    bCtx.moveTo(0, y);
    bCtx.lineTo(size, y);
    bCtx.stroke();

    const offset = r % 2 === 0 ? 0 : size / 4;
    for (let x = offset; x < size; x += size / 2) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + rowH);
      ctx.stroke();
      bCtx.beginPath();
      bCtx.moveTo(x, y);
      bCtx.lineTo(x, y + rowH);
      bCtx.stroke();
    }
  }

  return {
    map: configureTexture(new THREE.CanvasTexture(albedo), 2.4, 1.4, true, maxAnisotropy),
    bumpMap: configureTexture(new THREE.CanvasTexture(bump), 2.4, 1.4, false, maxAnisotropy),
  };
}

function createSoffitSlatsMap(maxAnisotropy) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = createSeededRandom(8841);

  ctx.fillStyle = '#383836';
  ctx.fillRect(0, 0, size, size);

  const slats = 16;
  const slatH = size / slats;
  for (let i = 0; i < slats; i++) {
    const d = Math.round((rand() - 0.5) * 10);
    const v = 64 + d;
    ctx.fillStyle = `rgb(${v}, ${v}, ${v - 2})`;
    ctx.fillRect(0, i * slatH + 1, size, slatH - 2);
    ctx.fillStyle = 'rgba(18, 18, 17, 0.78)';
    ctx.fillRect(0, (i + 1) * slatH - 2, size, 2);
  }

  return configureTexture(new THREE.CanvasTexture(canvas), 2, 2, true, maxAnisotropy);
}

function createForecourtPavingMap(maxAnisotropy) {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = createSeededRandom(7201);

  ctx.fillStyle = '#8a8a85';
  ctx.fillRect(0, 0, size, size);

  const step = size / 4;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const delta = Math.round((rand() - 0.5) * 12);
      const v = 138 + delta;
      ctx.fillStyle = `rgb(${v}, ${v}, ${v - 2})`;
      ctx.fillRect(c * step + 1, r * step + 1, step - 2, step - 2);
    }
  }

  ctx.strokeStyle = 'rgba(54, 54, 52, 0.34)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 4; i++) {
    const p = i * step;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }

  return configureTexture(new THREE.CanvasTexture(canvas), 6, 5, true, maxAnisotropy);
}

function createPlinthStrataMap(maxAnisotropy) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = createSeededRandom(5519);

  // Subtle vertical geological cutaway gradient in neutral monochrome
  const grad = ctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0, '#4a4a47');
  grad.addColorStop(0.32, '#3a3a37');
  grad.addColorStop(0.68, '#2b2b29');
  grad.addColorStop(1, '#1e1e1d');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Fine mineral strata lines
  for (let y = 0; y < size; y += 6) {
    const alpha = 0.06 + rand() * 0.1;
    ctx.fillStyle = rand() > 0.45 ? `rgba(218,218,214,${alpha})` : `rgba(12,12,11,${alpha})`;
    ctx.fillRect(0, y, size, 1 + Math.floor(rand() * 2));
  }

  return configureTexture(new THREE.CanvasTexture(canvas), 3, 1, true, maxAnisotropy);
}

export function createArchitecturalMaterials(maxAnisotropy, isSoftwareGl) {
  const concreteMaps = createArchitecturalConcreteMaps(maxAnisotropy);
  const precastMaps = createPrecastCladdingMaps(maxAnisotropy);
  const soffitMap = createSoffitSlatsMap(maxAnisotropy);
  const pavingMap = createForecourtPavingMap(maxAnisotropy);
  const strataMap = createPlinthStrataMap(maxAnisotropy);

  const concrete = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: concreteMaps.map,
    bumpMap: concreteMaps.bumpMap,
    bumpScale: 0.025,
    roughness: 0.84,
    metalness: 0.03,
  });

  const concreteLight = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: precastMaps.map,
    bumpMap: precastMaps.bumpMap,
    bumpScale: 0.02,
    roughness: 0.68,
    metalness: 0.02,
  });

  const concreteDark = new THREE.MeshStandardMaterial({
    color: 0x565652,
    bumpMap: concreteMaps.bumpMap,
    bumpScale: 0.024,
    roughness: 0.86,
    metalness: 0.04,
  });

  const footingConcrete = new THREE.MeshStandardMaterial({
    color: 0x747470,
    roughness: 0.92,
    metalness: 0.02,
  });

  const basalt = new THREE.MeshStandardMaterial({
    color: 0x2d2d2b,
    roughness: 0.62,
    metalness: 0.05,
  });

  const strataSide = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: strataMap,
    roughness: 0.92,
    metalness: 0.02,
  });

  const soffitSlats = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: soffitMap,
    roughness: 0.72,
    metalness: 0.04,
  });

  const steelBlack = new THREE.MeshStandardMaterial({
    color: 0x181817,
    roughness: 0.34,
    metalness: 0.86,
  });

  const steelBrushed = new THREE.MeshStandardMaterial({
    color: 0x767672,
    roughness: 0.32,
    metalness: 0.84,
  });

  const craneFrame = new THREE.MeshStandardMaterial({
    color: 0x2b2b29,
    roughness: 0.38,
    metalness: 0.82,
  });

  const rebar = new THREE.MeshStandardMaterial({
    color: 0x3b3b38,
    roughness: 0.58,
    metalness: 0.76,
  });

  const scaffold = new THREE.MeshStandardMaterial({
    color: 0x9b9b96,
    roughness: 0.38,
    metalness: 0.78,
  });

  const glass = new THREE.MeshPhysicalMaterial({
    color: 0xd6dce0,
    metalness: 0.1,
    roughness: 0.07,
    transmission: isSoftwareGl ? 0 : 0.62,
    transparent: true,
    opacity: isSoftwareGl ? 0.34 : 0.88,
    ior: 1.52,
    thickness: 0.32,
    reflectivity: 0.88,
    depthWrite: false,
  });

  const skylightGlass = new THREE.MeshPhysicalMaterial({
    color: 0xe8e8e5,
    metalness: 0.06,
    roughness: 0.18,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
  });

  // Neutral alabaster gallery light wash (strictly zero yellow/orange tint)
  const interiorGlow = new THREE.MeshStandardMaterial({
    color: 0xf4f4f0,
    emissive: 0xf0f0ec,
    emissiveIntensity: 0.45,
    roughness: 0.68,
    metalness: 0.0,
  });

  const water = new THREE.MeshPhysicalMaterial({
    color: 0x1a1c1e,
    roughness: 0.04,
    metalness: 0.22,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    transparent: true,
    opacity: 0.92,
  });

  const siteSurface = new THREE.MeshStandardMaterial({
    color: 0x7e7e7a,
    roughness: 0.94,
    metalness: 0.0,
  });

  const tableFloor = new THREE.MeshStandardMaterial({
    color: 0x10100f,
    roughness: 0.94,
    metalness: 0.02,
  });

  const forecourt = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: pavingMap,
    roughness: 0.84,
    metalness: 0.02,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });

  const gravel = new THREE.MeshStandardMaterial({
    color: 0x454542,
    roughness: 0.96,
    metalness: 0.0,
  });

  const soilPit = new THREE.MeshStandardMaterial({
    color: 0x262624,
    roughness: 0.96,
    metalness: 0.0,
  });

  const foliageTrunk = new THREE.MeshStandardMaterial({
    color: 0x3f3f3c,
    roughness: 0.92,
    metalness: 0.0,
  });

  const foliageLeaf = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.86,
    metalness: 0.0,
  });

  const cadEdgeLine = new THREE.LineBasicMaterial({
    color: 0xfafafa,
    transparent: true,
    opacity: 0.68,
  });

  const contourLine = new THREE.LineBasicMaterial({
    color: 0xd8d8d4,
    transparent: true,
    opacity: 0.42,
  });

  const cableLine = new THREE.LineBasicMaterial({
    color: 0xb8b8b3,
    transparent: true,
    opacity: 0.82,
  });

  const textures = [
    concreteMaps.map,
    concreteMaps.bumpMap,
    precastMaps.map,
    precastMaps.bumpMap,
    soffitMap,
    pavingMap,
    strataMap,
  ];

  const allMaterials = [
    concrete,
    concreteLight,
    concreteDark,
    footingConcrete,
    basalt,
    strataSide,
    soffitSlats,
    steelBlack,
    steelBrushed,
    craneFrame,
    rebar,
    scaffold,
    glass,
    skylightGlass,
    interiorGlow,
    water,
    siteSurface,
    tableFloor,
    forecourt,
    gravel,
    soilPit,
    foliageTrunk,
    foliageLeaf,
    cadEdgeLine,
    contourLine,
    cableLine,
  ];

  return {
    concrete,
    concreteLight,
    concreteDark,
    footingConcrete,
    basalt,
    strataSide,
    soffitSlats,
    steelBlack,
    steelBrushed,
    craneFrame,
    rebar,
    scaffold,
    glass,
    skylightGlass,
    interiorGlow,
    water,
    siteSurface,
    tableFloor,
    forecourt,
    gravel,
    soilPit,
    foliageTrunk,
    foliageLeaf,
    cadEdgeLine,
    contourLine,
    cableLine,
    dispose: () => {
      textures.forEach((tex) => tex.dispose());
      allMaterials.forEach((mat) => mat.dispose());
    },
  };
}

import * as THREE from 'three';
import { createRadialContactShadowTexture } from './webglSupport.js';

// Shared architectural datum constants (strict mathematical alignment)
const PLINTH_W = 29.0;
const PLINTH_D = 20.6;
const PLINTH_HALF_W = PLINTH_W / 2;
const PLINTH_HALF_D = PLINTH_D / 2;

const PIT_MIN_X = -7.8;
const PIT_MAX_X = 5.6;
const PIT_MIN_Z = -4.6;
const PIT_MAX_Z = 4.2;
const PIT_DEPTH_Y = -0.34;

const L1_FLOOR = 0.28;
const L1_CEIL = 3.58;
const L2_SLAB_TOP = 4.02;
const L2_CEIL = 7.12;
const ROOF_TOP = 7.64;
const PARAPET_TOP = 7.92;

const _vA = new THREE.Vector3();
const _vB = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _mid = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _quat = new THREE.Quaternion();

function addBox(
  parent,
  w,
  h,
  d,
  material,
  x,
  y,
  z,
  castShadow = true,
  receiveShadow = true,
  edgeCollector,
) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = receiveShadow;
  parent.add(mesh);

  if (edgeCollector) {
    const edges = new THREE.EdgesGeometry(geo, 22);
    const lines = new THREE.LineSegments(edges, edgeCollector.material);
    lines.position.copy(mesh.position);
    edgeCollector.target.add(lines);
  }
  return mesh;
}

function addCylinderBetween(
  parent,
  p1,
  p2,
  radius,
  material,
  radialSegments = 6,
  castShadow = false,
) {
  _vA.set(p1[0], p1[1], p1[2]);
  _vB.set(p2[0], p2[1], p2[2]);
  _dir.subVectors(_vB, _vA);
  const len = _dir.length();
  _mid.addVectors(_vA, _vB).multiplyScalar(0.5);

  const geo = new THREE.CylinderGeometry(radius, radius, len, radialSegments);
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.copy(_mid);
  _quat.setFromUnitVectors(_up, _dir.normalize());
  mesh.quaternion.copy(_quat);
  mesh.castShadow = castShadow;
  parent.add(mesh);
  return mesh;
}

function addPerimeterContourLoop(parent, halfW, halfD, y, material) {
  const pts = [
    new THREE.Vector3(-halfW, y, -halfD),
    new THREE.Vector3(halfW, y, -halfD),
    new THREE.Vector3(halfW, y, halfD),
    new THREE.Vector3(-halfW, y, halfD),
  ];
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const loop = new THREE.LineLoop(geo, material);
  parent.add(loop);
  return loop;
}

function buildCutawayContourPlinth(root, materials, edgeGroup) {
  const plinth = new THREE.Group();
  plinth.name = 'cutaway-contour-plinth';

  // Bottom bedrock stratum (Y: -1.62 .. -1.18) with subtle shadow reveal overhang
  addBox(plinth, PLINTH_W + 0.16, 0.44, PLINTH_D + 0.16, materials.basalt, 0, -1.4, 0, false, true);
  // Lower geological stratum (Y: -1.18 .. -0.76) with clean inset shadow groove
  addBox(plinth, PLINTH_W - 0.18, 0.42, PLINTH_D - 0.18, materials.strataSide, 0, -0.97, 0, false, true);
  // Mid sub-grade contour band (Y: -0.76 .. -0.34)
  addBox(plinth, PLINTH_W, 0.42, PLINTH_D, materials.strataSide, 0, -0.55, 0, false, true);

  // Top plinth deck framed cleanly around the recessed Stage 01 excavation pit (Y: -0.34 .. 0.00)
  const deckH = 0.34;
  const deckY = -deckH / 2;

  // Left terrace wing (X: -14.5 .. -7.8)
  const leftW = PIT_MIN_X - -PLINTH_HALF_W;
  addBox(plinth, leftW, deckH, PLINTH_D, materials.siteSurface, -PLINTH_HALF_W + leftW / 2, deckY, 0, false, true);

  // Right terrace wing (X: 5.6 .. 14.5)
  const rightW = PLINTH_HALF_W - PIT_MAX_X;
  addBox(plinth, rightW, deckH, PLINTH_D, materials.siteSurface, PIT_MAX_X + rightW / 2, deckY, 0, false, true);

  // Rear terrace wing (X: -7.8 .. 5.6, Z: -10.3 .. -4.6)
  const midW = PIT_MAX_X - PIT_MIN_X;
  const midX = (PIT_MIN_X + PIT_MAX_X) / 2;
  const rearD = PIT_MIN_Z - -PLINTH_HALF_D;
  addBox(plinth, midW, deckH, rearD, materials.siteSurface, midX, deckY, -PLINTH_HALF_D + rearD / 2, false, true);

  // Front terrace wing (X: -7.8 .. 5.6, Z: 4.2 .. 10.3)
  const frontD = PLINTH_HALF_D - PIT_MAX_Z;
  addBox(plinth, midW, deckH, frontD, materials.siteSurface, midX, deckY, PIT_MAX_Z + frontD / 2, false, true);

  // Crisp subtle hairline elevation contour bands around all four sides of the cutaway plinth
  addPerimeterContourLoop(plinth, PLINTH_HALF_W + 0.09, PLINTH_HALF_D + 0.09, -1.18, materials.contourLine);
  addPerimeterContourLoop(plinth, PLINTH_HALF_W - 0.08, PLINTH_HALF_D - 0.08, -0.76, materials.contourLine);
  addPerimeterContourLoop(plinth, PLINTH_HALF_W + 0.015, PLINTH_HALF_D + 0.015, -0.34, materials.contourLine);
  addPerimeterContourLoop(plinth, PLINTH_HALF_W + 0.015, PLINTH_HALF_D + 0.015, 0.005, materials.contourLine);

  // Sculpted organic contour terrace plates on rear-west corner (cropped flush to plinth edges)
  const contourOneShape = new THREE.Shape();
  contourOneShape.moveTo(-PLINTH_HALF_W, PLINTH_HALF_D);
  contourOneShape.lineTo(1.5, PLINTH_HALF_D);
  contourOneShape.bezierCurveTo(-1.0, 8.2, -5.2, 6.2, -8.8, 6.1);
  contourOneShape.bezierCurveTo(-11.4, 6.0, -13.0, 4.9, -PLINTH_HALF_W, 4.5);
  contourOneShape.closePath();

  const contourOneGeo = new THREE.ExtrudeGeometry(contourOneShape, {
    depth: 0.16,
    bevelEnabled: false,
    curveSegments: 24,
  });
  contourOneGeo.rotateX(-Math.PI / 2);
  const contourOne = new THREE.Mesh(contourOneGeo, materials.siteSurface);
  contourOne.position.y = 0;
  contourOne.receiveShadow = true;
  contourOne.castShadow = true;
  plinth.add(contourOne);

  const c1Edges = new THREE.LineSegments(new THREE.EdgesGeometry(contourOneGeo, 18), materials.cadEdgeLine);
  edgeGroup.add(c1Edges);

  const contourTwoShape = new THREE.Shape();
  contourTwoShape.moveTo(-PLINTH_HALF_W, PLINTH_HALF_D);
  contourTwoShape.lineTo(-3.4, PLINTH_HALF_D);
  contourTwoShape.bezierCurveTo(-5.8, 8.9, -8.2, 7.6, -11.4, 7.2);
  contourTwoShape.bezierCurveTo(-12.8, 7.0, -13.8, 6.4, -PLINTH_HALF_W, 6.2);
  contourTwoShape.closePath();

  const contourTwoGeo = new THREE.ExtrudeGeometry(contourTwoShape, {
    depth: 0.16,
    bevelEnabled: false,
    curveSegments: 24,
  });
  contourTwoGeo.rotateX(-Math.PI / 2);
  const contourTwo = new THREE.Mesh(contourTwoGeo, materials.concreteLight);
  contourTwo.position.y = 0.16;
  contourTwo.receiveShadow = true;
  contourTwo.castShadow = true;
  plinth.add(contourTwo);

  const c2Edges = new THREE.LineSegments(new THREE.EdgesGeometry(contourTwoGeo, 18), materials.cadEdgeLine);
  c2Edges.position.y = 0.16;
  edgeGroup.add(c2Edges);

  // Subtle architectural north/datum ticks engraved flush onto plinth top edge
  const edgeMat = materials.contourLine;
  for (let x = -12; x <= 12; x += 4) {
    const geo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(x, 0.01, PLINTH_HALF_D - 0.55),
      new THREE.Vector3(x, 0.01, PLINTH_HALF_D),
    ]);
    plinth.add(new THREE.Line(geo, edgeMat));
  }

  root.add(plinth);
  return plinth;
}

function buildLatticeTowerCrane(parent, materials, edgeCollector) {
  const craneBaseX = -11.4;
  const craneBaseZ = -1.8;

  // Heavy stepped concrete ballast pad + steel base anchor frame
  addBox(parent, 2.7, 0.42, 2.7, materials.concreteDark, craneBaseX, 0.21, craneBaseZ, true, true, edgeCollector);
  addBox(parent, 1.55, 0.26, 1.55, materials.steelBlack, craneBaseX, 0.55, craneBaseZ, true, true);

  // Vertical lattice mast chords (4 corner angles)
  const mastHalf = 0.36;
  const mastBottom = 0.68;
  const mastHeight = 11.4;
  const mastCenterY = mastBottom + mastHeight / 2;
  for (const ox of [-mastHalf, mastHalf]) {
    for (const oz of [-mastHalf, mastHalf]) {
      addBox(
        parent,
        0.09,
        mastHeight,
        0.09,
        materials.craneFrame,
        craneBaseX + ox,
        mastCenterY,
        craneBaseZ + oz,
      );
    }
  }

  // Horizontal mast ties & true diagonal X-bracing struts on all 4 faces
  const bayH = 1.65;
  const bays = Math.floor(mastHeight / bayH);
  for (let i = 0; i <= bays; i++) {
    const y = mastBottom + i * bayH;
    addBox(parent, mastHalf * 2 + 0.08, 0.055, 0.055, materials.craneFrame, craneBaseX, y, craneBaseZ - mastHalf, false);
    addBox(parent, mastHalf * 2 + 0.08, 0.055, 0.055, materials.craneFrame, craneBaseX, y, craneBaseZ + mastHalf, false);
    addBox(parent, 0.055, 0.055, mastHalf * 2 + 0.08, materials.craneFrame, craneBaseX - mastHalf, y, craneBaseZ, false);
    addBox(parent, 0.055, 0.055, mastHalf * 2 + 0.08, materials.craneFrame, craneBaseX + mastHalf, y, craneBaseZ, false);

    if (i < bays) {
      const yNext = y + bayH;
      const even = i % 2 === 0;
      const x0 = craneBaseX - mastHalf;
      const x1 = craneBaseX + mastHalf;
      const z0 = craneBaseZ - mastHalf;
      const z1 = craneBaseZ + mastHalf;
      if (even) {
        addCylinderBetween(parent, [x0, y, z1], [x1, yNext, z1], 0.024, materials.steelBrushed);
        addCylinderBetween(parent, [x1, y, z0], [x0, yNext, z0], 0.024, materials.steelBrushed);
        addCylinderBetween(parent, [x0, y, z0], [x0, yNext, z1], 0.024, materials.steelBrushed);
        addCylinderBetween(parent, [x1, y, z1], [x1, yNext, z0], 0.024, materials.steelBrushed);
      } else {
        addCylinderBetween(parent, [x1, y, z1], [x0, yNext, z1], 0.024, materials.steelBrushed);
        addCylinderBetween(parent, [x0, y, z0], [x1, yNext, z0], 0.024, materials.steelBrushed);
        addCylinderBetween(parent, [x0, y, z1], [x0, yNext, z0], 0.024, materials.steelBrushed);
        addCylinderBetween(parent, [x1, y, z0], [x1, yNext, z1], 0.024, materials.steelBrushed);
      }
    }
  }

  // Rotating Jib Assembly
  const craneJib = new THREE.Group();
  craneJib.position.set(craneBaseX, mastBottom + mastHeight, craneBaseZ);

  // Slewing ring & operator cab with glass wrap
  addBox(craneJib, 1.15, 0.34, 1.15, materials.steelBlack, 0, 0.17, 0);
  addBox(craneJib, 1.18, 1.12, 0.92, materials.steelBlack, 0.45, 0.88, 0.82);
  addBox(craneJib, 0.92, 0.68, 0.06, materials.glass, 0.45, 0.95, 1.29, false, false);
  addBox(craneJib, 0.06, 0.68, 0.68, materials.glass, 1.05, 0.95, 0.82, false, false);

  // Triangular lattice main jib extending over the pavilion footprint
  const jibY = 0.72;
  const jibLen = 17.8;
  const jibW = 0.48;
  const jibH = 0.78;
  // Two bottom chords + single apex chord
  addBox(craneJib, jibLen, 0.075, 0.075, materials.craneFrame, jibLen / 2 - 0.5, jibY, -jibW / 2);
  addBox(craneJib, jibLen, 0.075, 0.075, materials.craneFrame, jibLen / 2 - 0.5, jibY, jibW / 2);
  addBox(craneJib, jibLen - 0.6, 0.075, 0.075, materials.craneFrame, jibLen / 2 - 0.6, jibY + jibH, 0);

  const jBays = 10;
  const jStep = jibLen / jBays;
  for (let i = 0; i < jBays; i++) {
    const xA = -0.5 + i * jStep;
    const xB = xA + jStep;
    const xMid = (xA + xB) / 2;
    addCylinderBetween(craneJib, [xA, jibY, -jibW / 2], [xMid, jibY + jibH, 0], 0.02, materials.steelBrushed);
    addCylinderBetween(craneJib, [xA, jibY, jibW / 2], [xMid, jibY + jibH, 0], 0.02, materials.steelBrushed);
    addCylinderBetween(craneJib, [xMid, jibY + jibH, 0], [xB, jibY, -jibW / 2], 0.02, materials.steelBrushed);
    addCylinderBetween(craneJib, [xMid, jibY + jibH, 0], [xB, jibY, jibW / 2], 0.02, materials.steelBrushed);
    addCylinderBetween(craneJib, [xA, jibY, -jibW / 2], [xA, jibY, jibW / 2], 0.02, materials.steelBrushed);
  }

  // Rear counter-jib + stepped concrete counterweight slabs + winch drum
  const cjLen = 5.4;
  addBox(craneJib, cjLen, 0.14, 0.56, materials.craneFrame, -cjLen / 2 - 0.1, jibY, 0);
  addBox(craneJib, 1.55, 0.92, 0.92, materials.concreteLight, -4.65, jibY + 0.52, 0);
  addBox(craneJib, 0.92, 0.56, 0.72, materials.steelBlack, -2.1, jibY + 0.36, 0);

  // A-frame apex mast above slewing ring
  const apexTop = [0, 2.95, 0];
  addCylinderBetween(craneJib, [-0.42, jibY, -0.36], apexTop, 0.055, materials.craneFrame, 6, true);
  addCylinderBetween(craneJib, [-0.42, jibY, 0.36], apexTop, 0.055, materials.craneFrame, 6, true);
  addCylinderBetween(craneJib, [0.42, jibY, -0.36], apexTop, 0.055, materials.craneFrame, 6, true);
  addCylinderBetween(craneJib, [0.42, jibY, 0.36], apexTop, 0.055, materials.craneFrame, 6, true);

  // Crisp taut diagonal suspension stay cables (front jib + rear counter-jib)
  const stayPts = [
    new THREE.Vector3(...apexTop), new THREE.Vector3(10.8, jibY + jibH, 0),
    new THREE.Vector3(...apexTop), new THREE.Vector3(15.6, jibY + jibH, 0),
    new THREE.Vector3(...apexTop), new THREE.Vector3(-4.8, jibY + 0.95, 0.25),
    new THREE.Vector3(...apexTop), new THREE.Vector3(-4.8, jibY + 0.95, -0.25),
  ];
  const stays = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(stayPts), materials.cableLine);
  craneJib.add(stays);

  // Trolley carriage, double vertical hoist cables & hook assembly
  const trolleyX = 11.2;
  addBox(craneJib, 0.68, 0.2, 0.68, materials.steelBlack, trolleyX, jibY - 0.14, 0);
  const hoistPts = [
    new THREE.Vector3(trolleyX - 0.1, jibY - 0.2, 0), new THREE.Vector3(trolleyX - 0.1, -3.1, 0),
    new THREE.Vector3(trolleyX + 0.1, jibY - 0.2, 0), new THREE.Vector3(trolleyX + 0.1, -3.1, 0),
  ];
  craneJib.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(hoistPts), materials.cableLine));
  addBox(craneJib, 0.38, 0.36, 0.2, materials.steelBrushed, trolleyX, -3.28, 0);
  addBox(craneJib, 0.08, 0.24, 0.08, materials.steelBlack, trolleyX, -3.56, 0);

  parent.add(craneJib);
  return craneJib;
}

function buildBracedScaffolding(parent, materials) {
  // Positioned cleanly on the east flank (clearing the X = 9.0 roof cantilever with a 0.45 m gap)
  const xIn = 9.45;
  const xOut = 10.45;
  const zBays = [-3.6, -1.2, 1.2, 3.6];
  const deckHeights = [2.0, 4.0, 6.0];
  const maxH = 7.4;

  // Vertical standards + baseplates
  for (const z of zBays) {
    addBox(parent, 0.075, maxH, 0.075, materials.scaffold, xIn, maxH / 2, z);
    addBox(parent, 0.075, maxH, 0.075, materials.scaffold, xOut, maxH / 2, z);
    addBox(parent, 0.24, 0.06, 0.24, materials.steelBlack, xIn, 0.03, z);
    addBox(parent, 0.24, 0.06, 0.24, materials.steelBlack, xOut, 0.03, z);
  }

  // Plank decks, ledgers, transoms, double guardrails, toe boards & diagonal X-braces
  for (const h of deckHeights) {
    addBox(parent, 0.94, 0.06, 7.36, materials.concreteDark, (xIn + xOut) / 2, h, 0, true, true);
    // Double outer safety guardrails + low toe board
    addBox(parent, 0.04, 0.04, 7.36, materials.scaffold, xOut, h + 1.0, 0, false);
    addBox(parent, 0.04, 0.04, 7.36, materials.scaffold, xOut, h + 0.5, 0, false);
    addBox(parent, 0.03, 0.14, 7.36, materials.steelBlack, xOut - 0.02, h + 0.09, 0, false);
    // End guardrails
    for (const endZ of [-3.6, 3.6]) {
      addBox(parent, xOut - xIn, 0.04, 0.04, materials.scaffold, (xIn + xOut) / 2, h + 1.0, endZ, false);
      addBox(parent, xOut - xIn, 0.04, 0.04, materials.scaffold, (xIn + xOut) / 2, h + 0.5, endZ, false);
    }
  }

  // Diagonal bracing across outer scaffold bays + internal diagonal access stair flights
  for (let i = 0; i < zBays.length - 1; i++) {
    const zA = zBays[i];
    const zB = zBays[i + 1];
    addCylinderBetween(parent, [xOut, 0.1, zA], [xOut, 2.0, zB], 0.022, materials.scaffold);
    addCylinderBetween(parent, [xOut, 2.0, zA], [xOut, 4.0, zB], 0.022, materials.scaffold);
    addCylinderBetween(parent, [xOut, 4.0, zA], [xOut, 6.0, zB], 0.022, materials.scaffold);

    // Angled steel access stair stringers in middle bay
    if (i === 1) {
      addCylinderBetween(parent, [xIn + 0.25, 0.05, zA], [xOut - 0.25, 2.0, zB], 0.035, materials.steelBlack);
      addCylinderBetween(parent, [xOut - 0.25, 2.0, zA], [xIn + 0.25, 4.0, zB], 0.035, materials.steelBlack);
      addCylinderBetween(parent, [xIn + 0.25, 4.0, zA], [xOut - 0.25, 6.0, zB], 0.035, materials.steelBlack);
    }
  }
}

function buildMinimalistTrees(parent, materials) {
  // Architectural multi-branch trees with layered muted monochrome canopy discs
  const specs = [
    { x: -11.6, y: 0.0, z: 5.0, scale: 1.02 },
    { x: -11.8, y: 0.16, z: -6.0, scale: 0.96 },
    { x: 11.8, y: 0.0, z: 4.5, scale: 0.98 },
    { x: 11.8, y: 0.0, z: -4.6, scale: 1.1 },
    { x: 5.8, y: 0.0, z: -7.6, scale: 0.92 },
  ];

  const leafTones = [
    new THREE.Color(0x474945),
    new THREE.Color(0x5b5d59),
    new THREE.Color(0x70726e),
  ];

  const clusterGeo = new THREE.IcosahedronGeometry(1.0, 2);
  const clustersPerTree = 5;
  const canopies = new THREE.InstancedMesh(
    clusterGeo,
    materials.foliageLeaf,
    specs.length * clustersPerTree,
  );
  canopies.castShadow = true;
  canopies.receiveShadow = true;

  const dummy = new THREE.Object3D();
  let idx = 0;

  specs.forEach(({ x, y, z, scale }, treeIdx) => {
    const trunkH = 2.4 * scale;
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08 * scale, 0.15 * scale, trunkH, 8),
      materials.foliageTrunk,
    );
    trunk.position.set(x, y + trunkH / 2, z);
    trunk.castShadow = true;
    parent.add(trunk);

    // Subtle square tree grate inset flush with ground
    addBox(parent, 0.95 * scale, 0.04, 0.95 * scale, materials.steelBlack, x, y + 0.02, z, false, true);

    // Secondary sculpted branching limbs
    const branchTop = [x, y + trunkH * 0.72, z];
    const branchTips = [
      [x + 0.75 * scale, y + 3.2 * scale, z + 0.45 * scale],
      [x - 0.68 * scale, y + 3.05 * scale, z - 0.52 * scale],
      [x + 0.18 * scale, y + 3.55 * scale, z - 0.62 * scale],
      [x - 0.25 * scale, y + 3.7 * scale, z + 0.35 * scale],
    ];
    for (const tip of branchTips) {
      addCylinderBetween(parent, branchTop, tip, 0.045 * scale, materials.foliageTrunk, 6, true);
    }

    // Layered horizontal architectural canopy pads (fine smooth icosahedrons)
    const canopyNodes = [
      { dx: 0, dy: 3.65, dz: 0, sx: 1.55, sy: 0.62, sz: 1.45 },
      { dx: 0.78, dy: 3.22, dz: 0.46, sx: 1.15, sy: 0.48, sz: 1.08 },
      { dx: -0.72, dy: 3.1, dz: -0.48, sx: 1.18, sy: 0.46, sz: 1.05 },
      { dx: 0.2, dy: 3.88, dz: -0.58, sx: 0.95, sy: 0.44, sz: 0.92 },
      { dx: -0.22, dy: 4.02, dz: 0.3, sx: 0.88, sy: 0.42, sz: 0.86 },
    ];

    canopyNodes.forEach((node, nIdx) => {
      dummy.position.set(x + node.dx * scale, y + node.dy * scale, z + node.dz * scale);
      dummy.rotation.set(0, treeIdx * 1.1 + nIdx * 0.7, 0);
      dummy.scale.set(node.sx * scale, node.sy * scale, node.sz * scale);
      dummy.updateMatrix();
      canopies.setMatrixAt(idx, dummy.matrix);
      canopies.setColorAt(idx, leafTones[(treeIdx + nIdx) % leafTones.length]);
      idx += 1;
    });
  });

  canopies.computeBoundingSphere();
  if (canopies.instanceColor) {
    canopies.instanceColor.needsUpdate = true;
  }
  parent.add(canopies);
}

export function buildConstructionModel(materials) {
  const root = new THREE.Group();
  root.name = 'rk-construction-5-stage';

  // Per-layer opt-in CAD technical edge-line groups (hidden stages never leak floating wireframes)
  const cadEdgeGroups = [];
  const createEdgeCollector = (owner, name) => {
    const group = new THREE.Group();
    group.name = `${name}-cad-edges`;
    owner.add(group);
    cadEdgeGroups.push(group);
    return { target: group, material: materials.cadEdgeLine };
  };

  // Studio drafting table floor supporting the cutaway plinth (seated flush beneath base)
  const tableFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(180, 180),
    materials.tableFloor,
  );
  tableFloor.rotation.x = -Math.PI / 2;
  tableFloor.position.y = -1.64;
  tableFloor.receiveShadow = true;
  root.add(tableFloor);

  // Soft contact shadow directly under the cutaway plinth base
  const contactShadowTex = createRadialContactShadowTexture();
  const shadowMat = new THREE.MeshBasicMaterial({
    map: contactShadowTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.56,
  });
  const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(38, 28), shadowMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.set(0, -1.625, 0);
  root.add(shadowPlane);

  // Cutaway topographic plinth base with contour lines (always visible)
  const plinthEdgeGroup = new THREE.Group();
  plinthEdgeGroup.name = 'plinth-cad-edges';
  buildCutawayContourPlinth(root, materials, plinthEdgeGroup);
  root.add(plinthEdgeGroup);
  cadEdgeGroups.push(plinthEdgeGroup);

  // ------------------------------------------------------------------
  // Stage 01: Excavation Pit, Footings & Substructure
  // ------------------------------------------------------------------
  const excavationAndFootings = new THREE.Group();
  excavationAndFootings.name = 'stage-1-foundation';

  const pitW = PIT_MAX_X - PIT_MIN_X;
  const pitD = PIT_MAX_Z - PIT_MIN_Z;
  const pitCX = (PIT_MIN_X + PIT_MAX_X) / 2;
  const pitCZ = (PIT_MIN_Z + PIT_MAX_Z) / 2;

  // Shored excavation pit lining walls & compacted gravel blinding bed
  addBox(excavationAndFootings, pitW, 0.08, pitD, materials.gravel, pitCX, PIT_DEPTH_Y + 0.04, pitCZ, false, true);
  addBox(excavationAndFootings, pitW, 0.34, 0.22, materials.concreteDark, pitCX, PIT_DEPTH_Y + 0.17, PIT_MIN_Z + 0.11);
  addBox(excavationAndFootings, pitW, 0.34, 0.22, materials.concreteDark, pitCX, PIT_DEPTH_Y + 0.17, PIT_MAX_Z - 0.11);
  addBox(excavationAndFootings, 0.22, 0.34, pitD, materials.concreteDark, PIT_MIN_X + 0.11, PIT_DEPTH_Y + 0.17, pitCZ);
  addBox(excavationAndFootings, 0.22, 0.34, pitD, materials.concreteDark, PIT_MAX_X - 0.11, PIT_DEPTH_Y + 0.17, pitCZ);

  const colXs = [-6.4, -2.0, 2.0, 4.2];
  const colZs = [-3.4, 2.6];

  const rebarGeo = new THREE.CylinderGeometry(0.026, 0.026, 1.15, 6);
  const starterBars = new THREE.InstancedMesh(rebarGeo, materials.rebar, colXs.length * colZs.length * 4 + 4);
  const dummy = new THREE.Object3D();
  let barIdx = 0;

  // Isolated pad footings + starter rebar cages inside excavation pit
  for (const cx of colXs) {
    for (const cz of colZs) {
      addBox(excavationAndFootings, 1.5, 0.32, 1.5, materials.footingConcrete, cx, PIT_DEPTH_Y + 0.22, cz);
      for (const [ox, oz] of [[-0.14, -0.14], [0.14, -0.14], [-0.14, 0.14], [0.14, 0.14]]) {
        dummy.position.set(cx + ox, 0.54, cz + oz);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        starterBars.setMatrixAt(barIdx++, dummy.matrix);
      }
    }
  }

  // East steel transfer column foundation pad (flush outside pit)
  addBox(excavationAndFootings, 1.25, 0.28, 1.25, materials.footingConcrete, 7.4, -0.12, 3.6);
  for (const [ox, oz] of [[-0.12, -0.12], [0.12, -0.12], [-0.12, 0.12], [0.12, 0.12]]) {
    dummy.position.set(7.4 + ox, 0.45, 3.6 + oz);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    starterBars.setMatrixAt(barIdx++, dummy.matrix);
  }
  starterBars.computeBoundingSphere();
  excavationAndFootings.add(starterBars);

  // Continuous grade tie beams connecting column footings
  for (const cz of colZs) {
    addBox(excavationAndFootings, 11.4, 0.24, 0.32, materials.footingConcrete, -1.1, PIT_DEPTH_Y + 0.26, cz);
  }
  for (const cx of colXs) {
    addBox(excavationAndFootings, 0.32, 0.24, 6.4, materials.footingConcrete, cx, PIT_DEPTH_Y + 0.26, -0.4);
  }

  // Shear core mat foundation footing
  addBox(excavationAndFootings, 3.4, 0.36, 3.6, materials.concreteDark, -4.0, PIT_DEPTH_Y + 0.22, -1.7);
  root.add(excavationAndFootings);

  // ------------------------------------------------------------------
  // Stage 02: Structural Framework & Cantilevered Massing
  // ------------------------------------------------------------------
  const structuralFrame = new THREE.Group();
  structuralFrame.name = 'stage-2-framework';
  const stage2Edges = createEdgeCollector(structuralFrame, 'stage-2');

  // Pit closure slab + crisp floating ground plinth deck (shadow reveal at grade)
  addBox(structuralFrame, pitW, 0.14, pitD, materials.concreteDark, pitCX, -0.07, pitCZ, false, true);
  addBox(structuralFrame, 12.0, L1_FLOOR, 7.8, materials.basalt, -1.2, L1_FLOOR / 2, -0.3, true, true, stage2Edges);

  // Hollow reinforced concrete shear/service core (rising flush to ROOF_TOP)
  const coreH = ROOF_TOP - L1_FLOOR;
  const coreY = L1_FLOOR + coreH / 2;
  addBox(structuralFrame, 2.8, coreH, 0.3, materials.concrete, -4.0, coreY, -3.05, true, true, stage2Edges);
  addBox(structuralFrame, 2.8, coreH, 0.3, materials.concrete, -4.0, coreY, -0.35, true, true, stage2Edges);
  addBox(structuralFrame, 0.3, coreH, 3.0, materials.concrete, -5.25, coreY, -1.7, true, true, stage2Edges);
  addBox(structuralFrame, 0.3, coreH, 3.0, materials.concrete, -2.75, coreY, -1.7, true, true, stage2Edges);

  // Ground floor structural columns (L1_FLOOR -> L1_CEIL)
  const l1ColH = L1_CEIL - L1_FLOOR;
  const l1ColY = L1_FLOOR + l1ColH / 2;
  for (const cx of colXs) {
    for (const cz of colZs) {
      addBox(structuralFrame, 0.38, l1ColH, 0.38, materials.concrete, cx, l1ColY, cz, true, true, stage2Edges);
    }
  }

  // Slender matte-black cylindrical steel transfer column supporting east cantilever
  const transferCol = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, L1_CEIL, 16),
    materials.steelBlack,
  );
  transferCol.position.set(7.4, L1_CEIL / 2, 3.6);
  transferCol.castShadow = true;
  transferCol.receiveShadow = true;
  structuralFrame.add(transferCol);
  addBox(structuralFrame, 0.56, 0.08, 0.56, materials.steelBlack, 7.4, 0.04, 3.6);
  addBox(structuralFrame, 0.56, 0.08, 0.56, materials.steelBlack, 7.4, L1_CEIL - 0.04, 3.6);

  // Dramatic cantilevered upper floor slab (X: -7.4 .. +8.4, Z: -4.0 .. +4.4)
  addBox(structuralFrame, 15.8, L2_SLAB_TOP - L1_CEIL, 8.4, materials.concreteLight, 0.5, (L1_CEIL + L2_SLAB_TOP) / 2, 0.2, true, true, stage2Edges);
  // Crisp matte-black recessed shadow band underneath cantilever slab edge
  addBox(structuralFrame, 15.64, 0.08, 8.24, materials.steelBlack, 0.5, L1_CEIL + 0.04, 0.2, false, true);

  // Upper floor columns aligned to structural bays (L2_SLAB_TOP -> L2_CEIL)
  const l2ColH = L2_CEIL - L2_SLAB_TOP;
  const l2ColY = L2_SLAB_TOP + l2ColH / 2;
  for (const cx of [-6.4, -2.0, 2.0, 6.2, 7.6]) {
    for (const cz of [-3.4, 3.6]) {
      addBox(structuralFrame, 0.3, l2ColH, 0.3, materials.steelBlack, cx, l2ColY, cz, true, true);
    }
  }

  // Sculpted cantilevered roof overhang slab (X: -8.0 .. +9.0, Z: -4.4 .. +4.9)
  addBox(structuralFrame, 17.0, ROOF_TOP - L2_CEIL, 9.3, materials.concreteLight, 0.5, (L2_CEIL + ROOF_TOP) / 2, 0.25, true, true, stage2Edges);
  // Steel structural roof girders strictly concealed beneath ROOF_TOP
  for (const cx of [-6.4, -2.0, 2.0, 6.2, 7.6]) {
    addBox(structuralFrame, 0.16, 0.24, 7.6, materials.steelBlack, cx, L2_CEIL - 0.12, 0.1);
  }
  root.add(structuralFrame);

  // ------------------------------------------------------------------
  // Stage 03: Building Envelope, Recessed Curtain Walls & Skylight
  // ------------------------------------------------------------------
  const buildingEnvelope = new THREE.Group();
  buildingEnvelope.name = 'stage-3-envelope';
  const stage3Edges = createEdgeCollector(buildingEnvelope, 'stage-3');

  // Rear & West board-formed concrete enclosure walls capped flush between slabs
  addBox(buildingEnvelope, 11.6, l1ColH, 0.3, materials.concrete, -1.2, l1ColY, -3.85, true, true, stage3Edges);
  addBox(buildingEnvelope, 0.3, l1ColH, 7.1, materials.concrete, -6.95, l1ColY, -0.45, true, true, stage3Edges);

  addBox(buildingEnvelope, 15.4, l2ColH, 0.3, materials.concrete, 0.5, l2ColY, -3.85, true, true, stage3Edges);
  addBox(buildingEnvelope, 0.3, l2ColH, 8.1, materials.concrete, -7.25, l2ColY, 0.05, true, true, stage3Edges);

  // Deeply recessed low-iron glazing curtain walls
  const addGlassWall = (w, h, d, x, y, z) => {
    const g = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), materials.glass);
    g.position.set(x, y, z);
    g.renderOrder = 2;
    buildingEnvelope.add(g);
  };

  addGlassWall(11.3, l1ColH, 0.07, -1.15, l1ColY, 3.16);
  addGlassWall(0.07, l1ColH, 6.9, 4.5, l1ColY, -0.3);
  addGlassWall(15.2, l2ColH, 0.07, 0.5, l2ColY, 4.02);
  addGlassWall(0.07, l2ColH, 7.8, 8.08, l2ColY, 0.08);

  // Slim matte-black steel mullions snapped cleanly to glazing heights
  for (let i = 0; i <= 6; i++) {
    const mx = -6.4 + i * 1.82;
    addBox(buildingEnvelope, 0.06, l1ColH, 0.14, materials.steelBlack, mx, l1ColY, 3.18);
  }
  for (let i = 0; i <= 8; i++) {
    const mx = -6.8 + i * 1.86;
    addBox(buildingEnvelope, 0.06, l2ColH, 0.14, materials.steelBlack, mx, l2ColY, 4.04);
  }
  for (let i = 0; i <= 4; i++) {
    const mz = -3.4 + i * 1.65;
    addBox(buildingEnvelope, 0.14, l1ColH, 0.06, materials.steelBlack, 4.52, l1ColY, mz);
  }
  for (let i = 0; i <= 4; i++) {
    const mz = -3.4 + i * 1.85;
    addBox(buildingEnvelope, 0.14, l2ColH, 0.06, materials.steelBlack, 8.1, l2ColY, mz);
  }

  // Roof perimeter low parapet coping + matte-black cap flashing
  const paraH = PARAPET_TOP - ROOF_TOP;
  const paraY = ROOF_TOP + paraH / 2;
  addBox(buildingEnvelope, 17.0, paraH, 0.28, materials.concreteDark, 0.5, paraY, 4.76, true, true, stage3Edges);
  addBox(buildingEnvelope, 17.0, paraH, 0.28, materials.concreteDark, 0.5, paraY, -4.26, true, true, stage3Edges);
  addBox(buildingEnvelope, 0.28, paraH, 9.3, materials.concreteDark, -7.86, paraY, 0.25, true, true, stage3Edges);
  addBox(buildingEnvelope, 0.28, paraH, 9.3, materials.concreteDark, 8.86, paraY, 0.25, true, true, stage3Edges);

  addBox(buildingEnvelope, 17.12, 0.05, 0.34, materials.steelBlack, 0.5, PARAPET_TOP + 0.025, 4.76);
  addBox(buildingEnvelope, 17.12, 0.05, 0.34, materials.steelBlack, 0.5, PARAPET_TOP + 0.025, -4.26);
  addBox(buildingEnvelope, 0.34, 0.05, 9.42, materials.steelBlack, -7.86, PARAPET_TOP + 0.025, 0.25);
  addBox(buildingEnvelope, 0.34, 0.05, 9.42, materials.steelBlack, 8.86, PARAPET_TOP + 0.025, 0.25);

  // Architectural roof skylight lantern rising cleanly from flat roof
  addBox(buildingEnvelope, 5.4, 0.36, 3.2, materials.basalt, 1.2, ROOF_TOP + 0.18, 0.2, true, true, stage3Edges);
  addBox(buildingEnvelope, 5.56, 0.06, 3.36, materials.steelBlack, 1.2, ROOF_TOP + 0.39, 0.2);
  const skyPane = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.08, 2.9), materials.skylightGlass);
  skyPane.position.set(1.2, ROOF_TOP + 0.44, 0.2);
  buildingEnvelope.add(skyPane);
  for (let i = -2; i <= 2; i++) {
    addBox(buildingEnvelope, 0.06, 0.12, 2.96, materials.steelBlack, 1.2 + i * 1.0, ROOF_TOP + 0.48, 0.2);
  }
  root.add(buildingEnvelope);

  // ------------------------------------------------------------------
  // Stage 04: Finishing, Louvres, Soffits, Stairs & Neutral Wash
  // ------------------------------------------------------------------
  const interiorAndExteriorFinish = new THREE.Group();
  interiorAndExteriorFinish.name = 'stage-4-finishing';
  const stage4Edges = createEdgeCollector(interiorAndExteriorFinish, 'stage-4');

  // Honed precast vertical blade piers flanking facade transitions
  addBox(interiorAndExteriorFinish, 0.34, l2ColH, 0.85, materials.concreteLight, -7.35, l2ColY, 4.02, true, true, stage4Edges);
  addBox(interiorAndExteriorFinish, 0.34, l2ColH, 0.85, materials.concreteLight, 8.28, l2ColY, 4.02, true, true, stage4Edges);
  addBox(interiorAndExteriorFinish, 2.4, l1ColH, 0.22, materials.concreteLight, -5.85, l1ColY, 3.45, true, true, stage4Edges);

  // Vertical matte-black brise-soleil louvres across upper south-west facade
  const finGeo = new THREE.BoxGeometry(0.06, l2ColH - 0.06, 0.28);
  const finCount = 18;
  const finMesh = new THREE.InstancedMesh(finGeo, materials.steelBlack, finCount);
  finMesh.castShadow = true;
  finMesh.receiveShadow = true;
  for (let i = 0; i < finCount; i++) {
    dummy.position.set(-6.75 + i * 0.36, l2ColY, 4.26);
    dummy.rotation.set(0, Math.PI * 0.16, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    finMesh.setMatrixAt(i, dummy.matrix);
  }
  finMesh.computeBoundingSphere();
  interiorAndExteriorFinish.add(finMesh);

  // Dark slatted architectural soffits beneath overhangs + crisp neutral linear light strips
  addBox(interiorAndExteriorFinish, 15.6, 0.06, 1.15, materials.soffitSlats, 0.5, L1_CEIL - 0.03, 3.72, false, true);
  addBox(interiorAndExteriorFinish, 3.7, 0.06, 8.2, materials.soffitSlats, 6.45, L1_CEIL - 0.03, 0.2, false, true);
  addBox(interiorAndExteriorFinish, 16.8, 0.06, 0.86, materials.soffitSlats, 0.5, L2_CEIL - 0.03, 4.44, false, true);

  // Recessed alabaster linear soffit LED strips
  addBox(interiorAndExteriorFinish, 14.2, 0.03, 0.08, materials.interiorGlow, 0.4, L1_CEIL - 0.065, 3.65, false, false);
  addBox(interiorAndExteriorFinish, 0.08, 0.03, 6.4, materials.interiorGlow, 6.45, L1_CEIL - 0.065, 0.2, false, false);

  // Minimalist interior partitions + alabaster ceiling gallery wash planes (no orange blobs)
  addBox(interiorAndExteriorFinish, 0.2, l1ColH - 0.2, 4.6, materials.concreteLight, 0.2, l1ColY, 0.2);
  addBox(interiorAndExteriorFinish, 8.8, 0.08, 3.6, materials.interiorGlow, -0.4, L1_CEIL - 0.26, 0.4, false, false);
  addBox(interiorAndExteriorFinish, 10.6, 0.08, 4.2, materials.interiorGlow, 1.2, L2_CEIL - 0.26, 0.4, false, false);

  // Floating concrete arrival steps leading smoothly up to L1_FLOOR (0.28)
  addBox(interiorAndExteriorFinish, 4.6, 0.14, 1.25, materials.concreteLight, -2.0, 0.07, 4.45, true, true, stage4Edges);
  addBox(interiorAndExteriorFinish, 4.6, 0.14, 0.85, materials.concreteLight, -2.0, 0.21, 3.9, true, true, stage4Edges);
  // Subtle recessed LED shadow strip under bottom arrival step
  addBox(interiorAndExteriorFinish, 4.4, 0.03, 0.06, materials.interiorGlow, -2.0, 0.025, 5.08, false, false);

  // Sculptural cantilevered matte-black steel entry canopy portal
  addBox(interiorAndExteriorFinish, 4.8, 0.12, 1.65, materials.steelBlack, -2.0, 3.12, 3.95, true, true);
  root.add(interiorAndExteriorFinish);

  // ------------------------------------------------------------------
  // Stage 05: Forecourt, Reflecting Pool, Stepping Stones & Trees
  // ------------------------------------------------------------------
  const landscapeAndSiteComplete = new THREE.Group();
  landscapeAndSiteComplete.name = 'stage-5-completed';
  const stage5Edges = createEdgeCollector(landscapeAndSiteComplete, 'stage-5');

  // Flush precision limestone forecourt deck across active zone
  addBox(landscapeAndSiteComplete, 20.4, 0.04, 15.2, materials.forecourt, 0.6, 0.02, 1.2, false, true);

  // Dark basalt-coped mirror reflecting pool tucked dramatically beneath the east cantilever
  const poolCX = 5.3;
  const poolCZ = 6.1;
  const poolW = 6.8;
  const poolD = 4.4;
  addBox(landscapeAndSiteComplete, poolW + 0.44, 0.16, 0.24, materials.basalt, poolCX, 0.08, poolCZ - poolD / 2 - 0.1, true, true, stage5Edges);
  addBox(landscapeAndSiteComplete, poolW + 0.44, 0.16, 0.24, materials.basalt, poolCX, 0.08, poolCZ + poolD / 2 + 0.1, true, true, stage5Edges);
  addBox(landscapeAndSiteComplete, 0.24, 0.16, poolD, materials.basalt, poolCX - poolW / 2 - 0.1, 0.08, poolCZ, true, true, stage5Edges);
  addBox(landscapeAndSiteComplete, 0.24, 0.16, poolD, materials.basalt, poolCX + poolW / 2 + 0.1, 0.08, poolCZ, true, true, stage5Edges);

  const poolWater = new THREE.Mesh(new THREE.PlaneGeometry(poolW, poolD), materials.water);
  poolWater.rotation.x = -Math.PI / 2;
  poolWater.position.set(poolCX, 0.125, poolCZ);
  landscapeAndSiteComplete.add(poolWater);

  // Four floating concrete stepping stones across the west arrival approach
  for (let i = 0; i < 4; i++) {
    addBox(landscapeAndSiteComplete, 1.35, 0.09, 0.72, materials.concreteLight, -2.0, 0.06, 5.7 + i * 1.05, true, true);
  }

  // Minimalist matte-black architectural bollards along southern court
  for (let i = 0; i < 4; i++) {
    addBox(landscapeAndSiteComplete, 0.1, 0.72, 0.1, materials.steelBlack, -6.4 + i * 3.1, 0.36, 8.2);
  }

  buildMinimalistTrees(landscapeAndSiteComplete, materials);
  root.add(landscapeAndSiteComplete);

  // ------------------------------------------------------------------
  // Active Construction Site Equipment (Stages 01–03 ONLY)
  // ------------------------------------------------------------------
  const constructionProps = new THREE.Group();
  constructionProps.name = 'stage-construction-props';
  const propsEdges = createEdgeCollector(constructionProps, 'props');

  const craneJib = buildLatticeTowerCrane(constructionProps, materials, propsEdges);
  buildBracedScaffolding(constructionProps, materials);

  // Material staging pallet pad on west-front corner (strictly clear of reflecting pool)
  addBox(constructionProps, 3.2, 0.06, 2.2, materials.gravel, -11.0, 0.03, 5.4, false, true);
  addBox(constructionProps, 2.2, 0.42, 1.3, materials.concreteLight, -11.0, 0.27, 5.4, true, true, propsEdges);
  addBox(constructionProps, 1.9, 0.34, 1.05, materials.concrete, -11.0, 0.65, 5.4, true, true);

  root.add(constructionProps);

  return {
    root,
    excavationAndFootings,
    structuralFrame,
    buildingEnvelope,
    interiorAndExteriorFinish,
    landscapeAndSiteComplete,
    constructionProps,
    cadEdgeGroups,
    craneJib,
    tableFloor,
    contactShadowTex,
  };
}

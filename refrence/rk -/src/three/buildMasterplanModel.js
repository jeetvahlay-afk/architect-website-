import * as THREE from 'three';

export const MASTERPLAN_BUILDINGS = [
  {
    id: 'pavilion-cluster',
    label: 'Primary Pavilion',
    role: 'Central Cultural / Living Volume',
    orientation: 'Oriented toward central water court with deep cantilevered solar overhang',
    relationship: 'Anchors the pedestrian axis and frames views across the landscape basin.',
  },
  {
    id: 'courtyard-block',
    label: 'Courtyard Wing',
    role: 'Sheltered Residential / Studio Cluster',
    orientation: 'Inward-facing U-massing shielding living terraces from street edge noise',
    relationship: 'Links directly to the central green spine via shaded colonnade paths.',
  },
  {
    id: 'civic-block',
    label: 'North Multi-Bay Block',
    role: 'Commercial / Studio Office Massing',
    orientation: 'Stepped 4-story volume placed along the north boundary to avoid shading courtyards',
    relationship: 'Buffers primary arrival road while stepping down smoothly toward open space.',
  },
];

export function buildMasterplanModel() {
  const root = new THREE.Group();
  root.name = 'rk-masterplan-study';

  const disposedGeometries = [];
  const disposedMaterials = [];

  const trackGeo = (g) => {
    disposedGeometries.push(g);
    return g;
  };
  const trackMat = (m) => {
    disposedMaterials.push(m);
    return m;
  };

  const matGround = trackMat(new THREE.MeshStandardMaterial({ color: 0xded8cc, roughness: 0.94, metalness: 0.02 }));
  const matPlinth = trackMat(new THREE.MeshStandardMaterial({ color: 0x56524b, roughness: 0.9, metalness: 0.03 }));
  const matRoad = trackMat(new THREE.MeshStandardMaterial({ color: 0x3b3833, roughness: 0.88, metalness: 0.04 }));
  const matWalkway = trackMat(new THREE.MeshStandardMaterial({ color: 0xc2b9aa, roughness: 0.85, metalness: 0.02 }));
  const matGreen = trackMat(new THREE.MeshStandardMaterial({ color: 0x6b7763, roughness: 0.9, metalness: 0.0 }));
  const matWater = trackMat(new THREE.MeshPhysicalMaterial({ color: 0x334752, roughness: 0.08, metalness: 0.15, clearcoat: 0.9 }));
  const matTree = trackMat(new THREE.MeshStandardMaterial({ color: 0x4f5c48, roughness: 0.88, metalness: 0.0 }));
  const matBoundary = trackMat(new THREE.LineBasicMaterial({ color: 0x8c6b4a, transparent: true, opacity: 0.95 }));
  const matEdge = trackMat(new THREE.LineBasicMaterial({ color: 0x231f1b, transparent: true, opacity: 0.35 }));

  const matPavilion = trackMat(new THREE.MeshStandardMaterial({ color: 0xfaf8f4, roughness: 0.65, metalness: 0.04 }));
  const matCourtyard = trackMat(new THREE.MeshStandardMaterial({ color: 0xe6dfd3, roughness: 0.72, metalness: 0.03 }));
  const matCivic = trackMat(new THREE.MeshStandardMaterial({ color: 0xcfc7b8, roughness: 0.7, metalness: 0.05 }));

  const addBox = (parent, w, h, d, mat, x, y, z, withEdges = false) => {
    const geo = trackGeo(new THREE.BoxGeometry(w, h, d));
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    if (withEdges) {
      const edges = trackGeo(new THREE.EdgesGeometry(geo, 20));
      const line = new THREE.LineSegments(edges, matEdge);
      line.position.copy(mesh.position);
      parent.add(line);
    }
    return mesh;
  };

  // Base site plinth (always visible)
  const siteBase = new THREE.Group();
  addBox(siteBase, 34, 0.9, 26, matPlinth, 0, -0.55, 0);
  addBox(siteBase, 34, 0.2, 26, matGround, 0, 0, 0);
  root.add(siteBase);

  // Layer 1: Site Boundary
  const siteBoundary = new THREE.Group();
  const bPts = [
    new THREE.Vector3(-16.2, 0.16, -12.2),
    new THREE.Vector3(16.2, 0.16, -12.2),
    new THREE.Vector3(16.2, 0.16, 12.2),
    new THREE.Vector3(-16.2, 0.16, 12.2),
  ];
  const boundaryLoop = new THREE.LineLoop(trackGeo(new THREE.BufferGeometry().setFromPoints(bPts)), matBoundary);
  siteBoundary.add(boundaryLoop);
  for (const [bx, bz] of [[-16.2, -12.2], [16.2, -12.2], [16.2, 12.2], [-16.2, 12.2]]) {
    addBox(siteBoundary, 0.35, 0.5, 0.35, matRoad, bx, 0.25, bz);
  }
  root.add(siteBoundary);

  // Layer 2: Circulation & Access Routes
  const circulationRoutes = new THREE.Group();
  addBox(circulationRoutes, 32.4, 0.06, 2.6, matRoad, 0, 0.12, -9.6);
  addBox(circulationRoutes, 2.2, 0.06, 18.0, matRoad, -12.8, 0.12, 0.4);
  // Central pedestrian spine connecting zones
  addBox(circulationRoutes, 22.0, 0.07, 1.8, matWalkway, 0.5, 0.13, 1.2);
  addBox(circulationRoutes, 1.6, 0.07, 11.5, matWalkway, -1.2, 0.13, -2.5);
  root.add(circulationRoutes);

  // Layer 3: Landscape & Water Open Spaces
  const landscapeZones = new THREE.Group();
  addBox(landscapeZones, 14.5, 0.08, 4.6, matGreen, 0.2, 0.12, 3.8);
  addBox(landscapeZones, 7.2, 0.08, 8.2, matGreen, 11.4, 0.12, 2.2);
  addBox(landscapeZones, 7.8, 0.09, 4.8, matWater, 4.5, 0.11, 7.8);

  const treeGeo = trackGeo(new THREE.IcosahedronGeometry(0.62, 1));
  const treePositions = [
    [-5.8, 0.65, 4.2], [-3.2, 0.65, 5.4], [1.4, 0.65, 4.6],
    [10.2, 0.65, -0.5], [12.8, 0.65, 3.2], [11.2, 0.65, 5.5],
    [-8.6, 0.65, 7.2], [9.8, 0.65, 8.0],
  ];
  const trees = new THREE.InstancedMesh(treeGeo, matTree, treePositions.length);
  trees.castShadow = true;
  const dummy = new THREE.Object3D();
  treePositions.forEach(([tx, ty, tz], i) => {
    dummy.position.set(tx, ty, tz);
    dummy.scale.set(1, 0.72, 1);
    dummy.updateMatrix();
    trees.setMatrixAt(i, dummy.matrix);
  });
  trees.computeBoundingSphere();
  landscapeZones.add(trees);
  root.add(landscapeZones);

  // Layer 4: Selectable Architectural Building Volumes
  const buildings = new THREE.Group();

  const pavilionGroup = new THREE.Group();
  pavilionGroup.name = 'pavilion-cluster';
  addBox(pavilionGroup, 7.6, 0.3, 5.2, matCourtyard, 1.8, 0.25, 7.4, true);
  addBox(pavilionGroup, 6.4, 2.1, 4.0, matPavilion, 1.2, 1.45, 7.2, true);
  addBox(pavilionGroup, 7.8, 0.26, 4.8, matPavilion, 1.6, 2.6, 7.2, true);
  buildings.add(pavilionGroup);

  const courtyardGroup = new THREE.Group();
  courtyardGroup.name = 'courtyard-block';
  addBox(courtyardGroup, 7.4, 2.4, 2.1, matCourtyard, -6.2, 1.3, -2.2, true);
  addBox(courtyardGroup, 2.2, 2.4, 6.4, matCourtyard, -8.8, 1.3, 1.8, true);
  addBox(courtyardGroup, 5.6, 1.8, 2.0, matPavilion, -6.2, 1.0, 4.0, true);
  buildings.add(courtyardGroup);

  const civicGroup = new THREE.Group();
  civicGroup.name = 'civic-block';
  addBox(civicGroup, 9.6, 4.4, 4.4, matCivic, 3.8, 2.3, -4.4, true);
  addBox(civicGroup, 5.4, 5.8, 3.8, matPavilion, 6.4, 3.0, -4.6, true);
  buildings.add(civicGroup);

  root.add(buildings);

  return {
    root,
    siteBoundary,
    circulationRoutes,
    landscapeZones,
    buildings,
    buildingGroups: {
      'pavilion-cluster': pavilionGroup,
      'courtyard-block': courtyardGroup,
      'civic-block': civicGroup,
    },
    dispose: () => {
      disposedGeometries.forEach((g) => g.dispose());
      disposedMaterials.forEach((m) => m.dispose());
    },
  };
}

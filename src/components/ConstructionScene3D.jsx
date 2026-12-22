import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  Box,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Layers,
  RotateCcw,
  Tag,
} from 'lucide-react';
import {
  CONSTRUCTION_STAGES,
  getStageSpec,
  stepStage,
} from '../lib/construction.js';
import { buildConstructionModel } from '../three/buildConstructionModel.js';
import { LIGHTING_PRESETS } from '../three/lightingPresets.js';
import { createArchitecturalMaterials } from '../three/materials.js';
import {
  afterDraw,
  detectWebGLSupport,
  disposeObject3D,
} from '../three/webglSupport.js';
import { GENERATED_MEDIA } from '../data/siteConfig.js';
import { useTheme } from '../context/ThemeContext.jsx';

const _camPos = new THREE.Vector3();
const _camTarget = new THREE.Vector3();
const _tmpColor = new THREE.Color();
const _projVec = new THREE.Vector3();

const EXPLODED_OFFSETS = {
  excavationAndFootings: 0,
  structuralFrame: 2.3,
  buildingEnvelope: 4.8,
  interiorAndExteriorFinish: 7.1,
  landscapeAndSiteComplete: -0.65,
  constructionProps: 2.3,
};

const ANNOTATION_ANCHORS = [
  {
    id: 'foundation',
    code: 'A1',
    label: 'Pad Footings & Grade Beams',
    spec: 'RC isolated footings + perimeter retaining curb',
    layerKey: 'excavationAndFootings',
    point: [-4.0, 0.1, 2.6],
  },
  {
    id: 'frame',
    code: 'A2',
    label: 'RC Shear Core & Cantilever Slab',
    spec: 'Cast-in-place core + steel transfer column',
    layerKey: 'structuralFrame',
    point: [5.4, 3.85, 3.2],
  },
  {
    id: 'envelope',
    code: 'A3',
    label: 'Curtain-Wall Glazing & Skylight',
    spec: 'Recessed low-iron glazing + roof lantern',
    layerKey: 'buildingEnvelope',
    point: [1.2, 7.95, 0.2],
  },
  {
    id: 'finish',
    code: 'A4',
    label: 'Brise-Soleil Fins & Arrival Steps',
    spec: 'Anodized solar louvres + floating concrete steps',
    layerKey: 'interiorAndExteriorFinish',
    point: [-5.4, 5.6, 4.3],
  },
  {
    id: 'site',
    code: 'A5',
    label: 'Basalt Reflecting Basin & Court',
    spec: 'Limestone forecourt + east cantilever water plane',
    layerKey: 'landscapeAndSiteComplete',
    point: [5.3, 0.25, 6.1],
  },
];

export function ConstructionScene3D({
  stageId,
  onStageChange,
  isExploded = false,
  onExplodedChange,
  highlightAssembly = 'all',
  onHighlightChange,
  showAnnotations = true,
  onAnnotationsChange,
  transparentBackdrop = false,
  embedded = false,
}) {
  const { theme } = useTheme();
  const isDarkTheme = theme === 'dark';
  const mountRef = useRef(null);
  const [lightingId, setLightingId] = useState('dusk');
  const [showCadLines, setShowCadLines] = useState(true);
  const [isDockOpen, setIsDockOpen] = useState(true);
  const [webglStatus, setWebglStatus] = useState('loading');
  const [projectedPins, setProjectedPins] = useState([]);

  const stageRef = useRef(stageId);
  const lightingRef = useRef('dusk');
  const showCadRef = useRef(true);
  const explodedRef = useRef(isExploded);
  const highlightRef = useRef(highlightAssembly);
  const annotationsRef = useRef(showAnnotations);
  const layersRef = useRef(null);
  const highlightBoxRef = useRef(null);
  const desiredCamRef = useRef({
    pos: getStageSpec(stageId).camera.position,
    target: getStageSpec(stageId).camera.target,
    active: false,
  });
  const triggerRenderRef = useRef(null);

  useEffect(() => {
    stageRef.current = stageId;
    const spec = getStageSpec(stageId);
    const camPos = [...spec.camera.position];
    const camTarget = [...spec.camera.target];
    if (explodedRef.current) {
      camPos[0] *= 1.18;
      camPos[1] += 4.2;
      camPos[2] *= 1.18;
      camTarget[1] += 2.2;
    }
    desiredCamRef.current = {
      pos: camPos,
      target: camTarget,
      active: true,
    };
    const layers = layersRef.current;
    if (layers) {
      layers.excavationAndFootings.visible = spec.visibleLayers.excavationAndFootings;
      layers.structuralFrame.visible = spec.visibleLayers.structuralFrame;
      layers.buildingEnvelope.visible = spec.visibleLayers.buildingEnvelope;
      layers.interiorAndExteriorFinish.visible = spec.visibleLayers.interiorAndExteriorFinish;
      layers.landscapeAndSiteComplete.visible = spec.visibleLayers.landscapeAndSiteComplete;
      layers.constructionProps.visible = spec.visibleLayers.constructionProps;
    }
    triggerRenderRef.current?.();
  }, [stageId]);

  useEffect(() => {
    explodedRef.current = isExploded;
    const spec = getStageSpec(stageRef.current);
    const camPos = [...spec.camera.position];
    const camTarget = [...spec.camera.target];
    if (isExploded) {
      camPos[0] *= 1.18;
      camPos[1] += 4.2;
      camPos[2] *= 1.18;
      camTarget[1] += 2.2;
    }
    desiredCamRef.current = {
      pos: camPos,
      target: camTarget,
      active: true,
    };
    triggerRenderRef.current?.();
  }, [isExploded]);

  useEffect(() => {
    highlightRef.current = highlightAssembly;
    triggerRenderRef.current?.();
  }, [highlightAssembly]);

  useEffect(() => {
    annotationsRef.current = showAnnotations;
    if (!showAnnotations) {
      setProjectedPins([]);
    } else {
      triggerRenderRef.current?.();
    }
  }, [showAnnotations]);

  useEffect(() => {
    lightingRef.current = lightingId;
    triggerRenderRef.current?.();
  }, [lightingId]);

  useEffect(() => {
    const box = highlightBoxRef.current;
    if (box && box.material) {
      box.material.color?.setHex(isDarkTheme ? 0x60a5fa : 0xc69e73);
      triggerRenderRef.current?.();
    }
  }, [isDarkTheme]);

  useEffect(() => {
    showCadRef.current = showCadLines;
    const layers = layersRef.current;
    if (layers) {
      for (const group of layers.cadEdgeGroups) {
        group.visible = showCadLines;
      }
    }
    triggerRenderRef.current?.();
  }, [showCadLines]);

  const handleResetCamera = () => {
    const spec = getStageSpec(stageRef.current);
    const camPos = [...spec.camera.position];
    const camTarget = [...spec.camera.target];
    if (explodedRef.current) {
      camPos[0] *= 1.18;
      camPos[1] += 4.2;
      camPos[2] *= 1.18;
      camTarget[1] += 2.2;
    }
    desiredCamRef.current = {
      pos: camPos,
      target: camTarget,
      active: true,
    };
    triggerRenderRef.current?.();
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) {
      return;
    }

    const report = detectWebGLSupport();
    if (!report.supported) {
      setWebglStatus('fallback');
      return;
    }

    const { isSoftwareGl } = report;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const width = container.clientWidth || 960;
    const height = container.clientHeight || 560;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: transparentBackdrop,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglStatus('fallback');
      return;
    }

    const maxDpr = width < 768 ? 1.35 : 1.75;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = LIGHTING_PRESETS[lightingRef.current].exposure;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, transparentBackdrop ? 0 : 1);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const initialPreset = LIGHTING_PRESETS[lightingRef.current];
    const startTransparent = transparentBackdrop && lightingRef.current === 'dusk';
    scene.background = startTransparent ? null : new THREE.Color(initialPreset.background);
    scene.fog = startTransparent
      ? null
      : new THREE.Fog(initialPreset.fogColor, initialPreset.fogNear, initialPreset.fogFar);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmrem.dispose();

    const spec0 = getStageSpec(stageRef.current);
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.25, 220);
    camera.position.set(...spec0.camera.position);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl && !reducedMotion;
    controls.dampingFactor = 0.06;
    controls.minDistance = 9;
    controls.maxDistance = 62;
    controls.minPolarAngle = 0.14;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.target.set(...spec0.camera.target);
    controls.update();

    const keyLight = new THREE.DirectionalLight(initialPreset.keyColor, initialPreset.keyIntensity);
    keyLight.position.set(...initialPreset.keyPosition);
    keyLight.castShadow = !isSoftwareGl;
    const shadowSize = width < 768 ? 512 : 1024;
    keyLight.shadow.mapSize.set(shadowSize, shadowSize);
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 76;
    const d = 24;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight(
      initialPreset.hemiSky,
      initialPreset.hemiGround,
      initialPreset.hemiIntensity,
    );
    scene.add(hemiLight);

    const rimLight = new THREE.DirectionalLight(initialPreset.rimColor, initialPreset.rimIntensity);
    rimLight.position.set(...initialPreset.rimPosition);
    scene.add(rimLight);

    const materials = createArchitecturalMaterials(
      renderer.capabilities.getMaxAnisotropy(),
      isSoftwareGl,
    );
    materials.tableFloor.color.setHex(initialPreset.tableFloorColor);
    materials.cadEdgeLine.color.setHex(initialPreset.cadEdgeColor);
    materials.contourLine.color.setHex(initialPreset.contourLineColor);

    const layers = buildConstructionModel(materials);
    layersRef.current = layers;

    layers.excavationAndFootings.visible = spec0.visibleLayers.excavationAndFootings;
    layers.structuralFrame.visible = spec0.visibleLayers.structuralFrame;
    layers.buildingEnvelope.visible = spec0.visibleLayers.buildingEnvelope;
    layers.interiorAndExteriorFinish.visible = spec0.visibleLayers.interiorAndExteriorFinish;
    layers.landscapeAndSiteComplete.visible = spec0.visibleLayers.landscapeAndSiteComplete;
    layers.constructionProps.visible = spec0.visibleLayers.constructionProps;
    for (const group of layers.cadEdgeGroups) {
      group.visible = showCadRef.current;
    }

    scene.add(layers.root);

    // Highlight bounding datum helper for element inspection
    const highlightBox = new THREE.Box3Helper(
      new THREE.Box3(),
      document.documentElement.dataset.theme === 'dark' ? 0x60a5fa : 0xc69e73,
    );
    highlightBox.visible = false;
    scene.add(highlightBox);
    highlightBoxRef.current = highlightBox;

    // Subtle neutral drafting table datum grid tucked strictly beneath the cutaway plinth base
    const tableGrid = new THREE.GridHelper(78, 39, 0x8a7f70, 0x6e6457);
    const gridMat = tableGrid.material;
    if (Array.isArray(gridMat)) {
      gridMat.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.24;
      });
    } else {
      gridMat.transparent = true;
      gridMat.opacity = 0.24;
    }
    tableGrid.position.y = -1.635;
    scene.add(tableGrid);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let disposed = false;
    let frameId = 0;
    const timerIds = [];
    let renderBusy = false;
    let renderDirty = false;
    let lastTime = performance.now();

    const registerTimer = (id) => {
      timerIds.push(id);
    };

    const projectAnnotations = () => {
      if (!annotationsRef.current || !container) {
        return;
      }
      const cW = container.clientWidth || 960;
      const cH = container.clientHeight || 560;
      const nextPins = [];
      for (const anchor of ANNOTATION_ANCHORS) {
        const layerObj = layers[anchor.layerKey];
        if (!layerObj || !layerObj.visible) {
          continue;
        }
        _projVec.set(
          anchor.point[0],
          anchor.point[1] + layerObj.position.y,
          anchor.point[2],
        );
        _projVec.project(camera);
        if (_projVec.z > 1) {
          continue;
        }
        const xPct = ((_projVec.x + 1) * 0.5) * 100;
        const yPct = ((-_projVec.y + 1) * 0.5) * 100;
        if (xPct < 5 || xPct > 94 || yPct < 10 || yPct > 84 || cW < 100 || cH < 100) {
          continue;
        }
        nextPins.push({
          ...anchor,
          xPct,
          yPct,
          isHighlighted: highlightRef.current === anchor.id,
        });
      }
      setProjectedPins(nextPins);
    };

    const requestRender = () => {
      if (disposed) {
        return;
      }
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = window.requestAnimationFrame((now) => {
        if (disposed) {
          return;
        }
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;
        renderDirty = false;

        let needsFollowUp = false;
        const preset = LIGHTING_PRESETS[lightingRef.current];
        const damp = isSoftwareGl || reducedMotion ? 1 : 1 - Math.exp(-5.8 * dt);

        const useTransparent = transparentBackdrop && lightingRef.current === 'dusk';
        layers.tableFloor.visible = !useTransparent;
        _tmpColor.setHex(preset.background);
        if (useTransparent) {
          scene.background = null;
          scene.fog = null;
          renderer.setClearColor(0x000000, 0);
        } else {
          renderer.setClearColor(preset.background, 1);
          if (!(scene.background instanceof THREE.Color)) {
            scene.background = new THREE.Color(preset.background);
          } else {
            scene.background.lerp(_tmpColor, damp);
            if (
              Math.abs(scene.background.r - _tmpColor.r) +
                Math.abs(scene.background.g - _tmpColor.g) +
                Math.abs(scene.background.b - _tmpColor.b) >
              0.005
            ) {
              needsFollowUp = true;
            }
          }

          if (!(scene.fog instanceof THREE.Fog)) {
            scene.fog = new THREE.Fog(preset.fogColor, preset.fogNear, preset.fogFar);
          } else {
            _tmpColor.setHex(preset.fogColor);
            scene.fog.color.lerp(_tmpColor, damp);
            scene.fog.near = THREE.MathUtils.lerp(scene.fog.near, preset.fogNear, damp);
            scene.fog.far = THREE.MathUtils.lerp(scene.fog.far, preset.fogFar, damp);
          }
        }

        _tmpColor.setHex(preset.tableFloorColor);
        materials.tableFloor.color.lerp(_tmpColor, damp);

        _tmpColor.setHex(preset.cadEdgeColor);
        materials.cadEdgeLine.color.lerp(_tmpColor, damp);

        _tmpColor.setHex(preset.contourLineColor);
        materials.contourLine.color.lerp(_tmpColor, damp);

        _tmpColor.setHex(preset.keyColor);
        keyLight.color.lerp(_tmpColor, damp);
        keyLight.intensity = THREE.MathUtils.lerp(keyLight.intensity, preset.keyIntensity, damp);
        keyLight.position.x = THREE.MathUtils.lerp(keyLight.position.x, preset.keyPosition[0], damp);
        keyLight.position.y = THREE.MathUtils.lerp(keyLight.position.y, preset.keyPosition[1], damp);
        keyLight.position.z = THREE.MathUtils.lerp(keyLight.position.z, preset.keyPosition[2], damp);

        _tmpColor.setHex(preset.hemiSky);
        hemiLight.color.lerp(_tmpColor, damp);
        _tmpColor.setHex(preset.hemiGround);
        hemiLight.groundColor.lerp(_tmpColor, damp);
        hemiLight.intensity = THREE.MathUtils.lerp(hemiLight.intensity, preset.hemiIntensity, damp);

        _tmpColor.setHex(preset.waterColor);
        materials.water.color.lerp(_tmpColor, damp);

        materials.interiorGlow.emissiveIntensity = THREE.MathUtils.lerp(
          materials.interiorGlow.emissiveIntensity,
          preset.interiorGlow,
          damp,
        );
        if (Math.abs(materials.interiorGlow.emissiveIntensity - preset.interiorGlow) > 0.015) {
          needsFollowUp = true;
        }

        renderer.toneMappingExposure = THREE.MathUtils.lerp(
          renderer.toneMappingExposure,
          preset.exposure,
          damp,
        );

        // Smooth vertical Exploded Axonometric separation across building assemblies
        for (const [key, offset] of Object.entries(EXPLODED_OFFSETS)) {
          const targetY = explodedRef.current ? offset : 0;
          const group = layers[key];
          if (group) {
            group.position.y = THREE.MathUtils.lerp(group.position.y, targetY, damp);
            if (Math.abs(group.position.y - targetY) > 0.015) {
              needsFollowUp = true;
            }
          }
        }

        // Element highlight datum bounding box
        const activeKeyMap = {
          foundation: 'excavationAndFootings',
          frame: 'structuralFrame',
          envelope: 'buildingEnvelope',
          finish: 'interiorAndExteriorFinish',
          site: 'landscapeAndSiteComplete',
        };
        const targetGroupKey = activeKeyMap[highlightRef.current];
        const targetGroup = targetGroupKey ? layers[targetGroupKey] : null;
        if (targetGroup && targetGroup.visible) {
          highlightBox.box.setFromObject(targetGroup);
          highlightBox.visible = true;
        } else {
          highlightBox.visible = false;
        }

        // Subtle crane jib swing depending on active construction stage
        const targetJibYaw = (stageRef.current - 1) * 0.2 - 0.1;
        layers.craneJib.rotation.y = THREE.MathUtils.lerp(
          layers.craneJib.rotation.y,
          targetJibYaw,
          damp,
        );

        if (desiredCamRef.current.active) {
          _camPos.set(...desiredCamRef.current.pos);
          _camTarget.set(...desiredCamRef.current.target);
          camera.position.lerp(_camPos, damp);
          controls.target.lerp(_camTarget, damp);
          if (
            camera.position.distanceTo(_camPos) < 0.08 &&
            controls.target.distanceTo(_camTarget) < 0.05
          ) {
            camera.position.copy(_camPos);
            controls.target.copy(_camTarget);
            desiredCamRef.current.active = false;
          } else {
            needsFollowUp = true;
          }
        }

        controls.update();
        renderer.render(scene, camera);
        projectAnnotations();

        const done = () => {
          renderBusy = false;
          if (renderDirty || needsFollowUp) {
            requestRender();
          }
        };

        if (isSoftwareGl) {
          afterDraw(renderer, done, registerTimer);
        } else {
          done();
        }
      });
    };

    triggerRenderRef.current = requestRender;

    const handleControlStart = () => {
      desiredCamRef.current.active = false;
    };
    const handleControlChange = () => {
      requestRender();
    };
    controls.addEventListener('start', handleControlStart);
    controls.addEventListener('change', handleControlChange);

    const handleContextLost = (event) => {
      event.preventDefault();
      setWebglStatus('fallback');
    };
    const handleContextRestored = () => {
      setWebglStatus('ready');
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const handleResize = () => {
      if (!container || disposed) {
        return;
      }
      const nextW = container.clientWidth || 960;
      const nextH = container.clientHeight || 560;
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH);
      requestRender();
    };
    window.addEventListener('resize', handleResize);
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    resizeObserver?.observe(container);

    setWebglStatus('ready');
    requestRender();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      for (const id of timerIds) {
        window.clearTimeout(id);
      }
      window.removeEventListener('resize', handleResize);
      resizeObserver?.disconnect();
      controls.removeEventListener('start', handleControlStart);
      controls.removeEventListener('change', handleControlChange);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      controls.dispose();
      highlightBox.geometry.dispose();
      highlightBox.material.dispose();
      layers.contactShadowTex.dispose();
      tableGrid.geometry.dispose();
      if (Array.isArray(tableGrid.material)) {
        tableGrid.material.forEach((m) => m.dispose());
      } else {
        tableGrid.material.dispose();
      }
      disposeObject3D(layers.root);
      materials.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      layersRef.current = null;
      highlightBoxRef.current = null;
      triggerRenderRef.current = null;
    };
  }, [transparentBackdrop]);

  const currentStage = getStageSpec(stageId);
  const isDarkViewport = lightingId !== 'day';

  return (
    <div
      data-cinema-hero={isDarkViewport ? 'true' : undefined}
      className={`relative w-full overflow-hidden ${
        embedded
          ? `h-[380px] sm:h-[490px] lg:h-[550px] xl:h-full xl:min-h-[580px] border ${
              isDarkViewport
                ? transparentBackdrop && lightingId === 'dusk'
                  ? 'border-[#FAF8F4]/12 bg-transparent'
                  : 'border-[#FAF8F4]/12 bg-[#070707]'
                : 'border-[#231F1B]/14 bg-[#EAE5DB]'
            }`
          : `h-[380px] sm:h-[490px] lg:h-[560px] border ${
              isDarkViewport ? 'border-[#FAF8F4]/12 bg-[#070707]' : 'border-[#231F1B]/14 bg-[#EAE5DB]'
            }`
      }`}
      data-testid="construction-3d-viewport"
      data-stage={stageId}
      data-lighting={lightingId}
      data-cad-lines={showCadLines ? 'on' : 'off'}
      data-exploded={isExploded ? 'on' : 'off'}
      data-webgl-status={webglStatus}
    >
      <div
        ref={mountRef}
        className={`w-full h-full cursor-grab active:cursor-grabbing ${webglStatus === 'fallback' ? 'hidden' : 'block'}`}
      />

      {webglStatus === 'fallback' && (
        <div className="relative w-full h-full">
          <img
            src={GENERATED_MEDIA.constructionExecution}
            alt="Reinforced concrete and structural steel frame illustrating multi-stage construction sequence"
            className="w-full h-full object-cover natural-plate"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-5 left-5 right-5 bg-[#FAF8F4]/94 text-[#231F1B] p-4 border border-[#231F1B]/14">
            <p className="text-xs font-mono text-[#6E655B]">
              Stage {currentStage.code} / 05 — {currentStage.title} (Static Fallback)
            </p>
            <p className="text-sm mt-1">{currentStage.summary}</p>
          </div>
        </div>
      )}

      {/* 3D World-Projected Technical Annotations */}
      {webglStatus !== 'fallback' && showAnnotations && (
        <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
          {projectedPins.map((pin) => (
            <button
              key={pin.id}
              type="button"
              onClick={() =>
                onHighlightChange?.(highlightAssembly === pin.id ? 'all' : pin.id)
              }
              style={{ left: `${pin.xPct}%`, top: `${pin.yPct}%` }}
              className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 border px-2 py-1 text-[10px] font-mono tracking-[0.08em] uppercase transition-colors cursor-pointer whitespace-nowrap min-h-[26px] ${
                pin.isHighlighted
                  ? isDarkTheme
                    ? 'bg-[#2563EB] text-[#FFFFFF] border-[#60A5FA]'
                    : 'bg-[#C69E73] text-[#141210] border-[#FAF8F4]'
                  : isDarkViewport
                    ? isDarkTheme
                      ? 'bg-[#080B10]/90 text-[#FFFFFF] border-[#60A5FA]/35 hover:border-[#60A5FA]'
                      : 'bg-[#0C0A08]/88 text-[#FAF8F4] border-[#FAF8F4]/26 hover:border-[#C69E73]'
                    : 'bg-[#FAF8F4]/92 text-[#231F1B] border-[#231F1B]/25 hover:border-[#8C6B4A]'
              }`}
              title={pin.spec}
            >
              <span className="font-semibold">{pin.code}</span>
              <span className="hidden md:inline">{pin.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Quiet Top-Left CAD Mode Label */}
      <div
        className={`absolute top-4 left-4 z-10 pointer-events-none border px-3 sm:px-3.5 py-1.5 text-[10.5px] sm:text-[11px] font-mono tracking-[0.14em] uppercase tabular-nums whitespace-nowrap transition-colors duration-200 ${
          isDarkViewport
            ? 'bg-[#0C0A08]/92 border-[#FAF8F4]/18 text-[#FAF8F4]'
            : 'bg-[#FAF8F4]/92 border-[#231F1B]/14 text-[#231F1B]'
        }`}
      >
        Stage {currentStage.code} / 05
        <span className="hidden sm:inline">
          {' '}· {isExploded ? 'Exploded Axonometric' : 'Assembled Study'}
        </span>
      </div>

      {/* Collapsible Unified Bottom Control Dock (solid/semi-opaque, zero backdrop-blur) */}
      {webglStatus !== 'fallback' && (
        <div
          className={`absolute left-1/2 -translate-x-1/2 z-20 transition-transform duration-200 max-w-[96%] w-[calc(100%-16px)] sm:w-max ${
            isDockOpen ? 'bottom-2.5 translate-y-0' : 'bottom-0 translate-y-[calc(100%-28px)]'
          }`}
        >
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setIsDockOpen((prev) => !prev)}
              aria-expanded={isDockOpen}
              className={`inline-flex items-center gap-1 border border-b-0 px-2.5 py-0.5 text-[10.5px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isDarkViewport
                  ? 'bg-[#12100E] text-[#FAF8F4] border-[#FAF8F4]/18 hover:bg-[#1E1A16]'
                  : 'bg-[#FAF8F4] text-[#231F1B] border-[#231F1B]/14 hover:bg-[#EFEBE3]'
              }`}
            >
              {isDockOpen ? (
                <ChevronDown className="w-3 h-3" aria-hidden="true" />
              ) : (
                <ChevronUp className="w-3 h-3" aria-hidden="true" />
              )}
              {isDockOpen ? 'Hide Controls' : '3D Controls'}
            </button>
          </div>

          <div
            role="toolbar"
            aria-label="Construction 3D Stage Controls"
            className={`flex flex-wrap lg:flex-nowrap items-center justify-center gap-x-1.5 sm:gap-x-2 gap-y-1 border px-2.5 py-1.5 shadow-sm transition-colors duration-200 ${
              isDarkViewport
                ? 'bg-[#12100E]/96 text-[#FAF8F4] border-[#FAF8F4]/18'
                : 'bg-[#FAF8F4]/96 text-[#231F1B] border-[#231F1B]/14'
            }`}
          >
            {!embedded && (
              <>
                <div className="flex items-center gap-0.5 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous construction stage"
                    disabled={stageId === 1}
                    onClick={() => onStageChange(stepStage(stageId, -1))}
                    className={`p-1 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer ${
                      isDarkViewport
                        ? 'text-[#FAF8F4] hover:bg-[#FAF8F4]/12'
                        : 'text-[#231F1B] hover:bg-[#EFEBE3]'
                    }`}
                  >
                    <ChevronLeft className="w-3 h-3" aria-hidden="true" />
                  </button>

                  <div className="flex items-center gap-0.5" role="group" aria-label="Select construction stage">
                    {CONSTRUCTION_STAGES.map((stage) => {
                      const active = stage.id === stageId;
                      return (
                        <button
                          key={stage.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => onStageChange(stage.id)}
                          className={`px-1.5 py-0.5 text-[10px] sm:text-[10.5px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                            active
                              ? isDarkViewport
                                ? 'bg-[#FAF8F4] text-[#141210] font-semibold'
                                : 'bg-[#231F1B] text-[#FAF8F4] font-semibold'
                              : isDarkViewport
                                ? 'text-[#D6CEC2] hover:text-[#FAF8F4] hover:bg-[#FAF8F4]/10'
                                : 'text-[#524B43] hover:text-[#231F1B] hover:bg-[#EFEBE3]'
                          }`}
                        >
                          <span className="hidden xl:inline">{stage.code}. </span>
                          {stage.shortLabel}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    aria-label="Next construction stage"
                    disabled={stageId === 5}
                    onClick={() => onStageChange(stepStage(stageId, 1))}
                    className={`p-1 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer ${
                      isDarkViewport
                        ? 'text-[#FAF8F4] hover:bg-[#FAF8F4]/12'
                        : 'text-[#231F1B] hover:bg-[#EFEBE3]'
                    }`}
                  >
                    <ChevronRight className="w-3 h-3" aria-hidden="true" />
                  </button>
                </div>

                <div
                  aria-hidden="true"
                  className={`hidden lg:block h-4 w-px shrink-0 ${
                    isDarkViewport ? 'bg-[#FAF8F4]/18' : 'bg-[#231F1B]/14'
                  }`}
                />
              </>
            )}

            <div className="flex flex-wrap items-center justify-center gap-0.5 shrink-0" role="group" aria-label="Scene modes and tools">
              {['day', 'golden', 'dusk'].map((presetId) => {
                const active = lightingId === presetId;
                return (
                  <button
                    key={presetId}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setLightingId(presetId)}
                    className={`px-1.5 py-0.5 text-[10px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? isDarkViewport
                          ? 'bg-[#FAF8F4] text-[#141210] font-semibold'
                          : 'bg-[#231F1B] text-[#FAF8F4] font-semibold'
                        : isDarkViewport
                          ? 'text-[#D6CEC2] hover:text-[#FAF8F4] hover:bg-[#FAF8F4]/10'
                          : 'text-[#524B43] hover:text-[#231F1B] hover:bg-[#EFEBE3]'
                    }`}
                  >
                    {LIGHTING_PRESETS[presetId].label}
                  </button>
                );
              })}

              {onExplodedChange && (
                <button
                  type="button"
                  aria-pressed={isExploded}
                  onClick={() => onExplodedChange(!isExploded)}
                  className={`ml-0.5 inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isExploded
                      ? isDarkTheme
                        ? 'bg-[#2563EB] text-[#FFFFFF] font-semibold'
                        : 'bg-[#C69E73] text-[#141210] font-semibold'
                      : isDarkViewport
                        ? 'text-[#D6CEC2] hover:text-[#FAF8F4] hover:bg-[#FAF8F4]/10'
                        : 'text-[#524B43] hover:text-[#231F1B] hover:bg-[#EFEBE3]'
                  }`}
                >
                  <Layers className="w-3 h-3" aria-hidden="true" />
                  Explode
                </button>
              )}

              {onAnnotationsChange && (
                <button
                  type="button"
                  aria-pressed={showAnnotations}
                  onClick={() => onAnnotationsChange(!showAnnotations)}
                  className={`inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    showAnnotations
                      ? isDarkTheme
                        ? 'bg-[#60A5FA]/20 text-[#FFFFFF] font-semibold'
                        : isDarkViewport
                          ? 'bg-[#FAF8F4]/16 text-[#FAF8F4] font-semibold'
                          : 'bg-[#231F1B]/12 text-[#231F1B] font-semibold'
                      : isDarkViewport
                        ? 'text-[#D6CEC2] hover:text-[#FAF8F4] hover:bg-[#FAF8F4]/10'
                        : 'text-[#524B43] hover:text-[#231F1B] hover:bg-[#EFEBE3]'
                  }`}
                >
                  <Tag className="w-3 h-3" aria-hidden="true" />
                  Callouts
                </button>
              )}

              <button
                type="button"
                aria-pressed={showCadLines}
                onClick={() => setShowCadLines((prev) => !prev)}
                className={`inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showCadLines
                    ? isDarkTheme
                      ? 'bg-[#2563EB] text-[#FFFFFF] font-semibold'
                      : 'bg-[#B8926A] text-[#141210] font-semibold'
                    : isDarkViewport
                      ? 'text-[#D6CEC2] hover:text-[#FAF8F4] hover:bg-[#FAF8F4]/10'
                      : 'text-[#524B43] hover:text-[#231F1B] hover:bg-[#EFEBE3]'
                }`}
              >
                <Box className="w-3 h-3" aria-hidden="true" />
                CAD
              </button>

              <button
                type="button"
                onClick={handleResetCamera}
                aria-label="Reset stage camera"
                className={`inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isDarkViewport
                    ? 'text-[#D6CEC2] hover:text-[#FAF8F4] hover:bg-[#FAF8F4]/10'
                    : 'text-[#524B43] hover:text-[#231F1B] hover:bg-[#EFEBE3]'
                }`}
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

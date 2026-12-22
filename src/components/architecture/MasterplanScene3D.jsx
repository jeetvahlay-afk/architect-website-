import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RotateCcw } from 'lucide-react';
import { GENERATED_MEDIA } from '../../data/siteConfig.js';
import { buildMasterplanModel } from '../../three/buildMasterplanModel.js';
import { afterDraw, detectWebGLSupport } from '../../three/webglSupport.js';

const CAMERA_MODES = {
  perspective: { pos: [26, 20, 26], target: [0, 0.8, 0] },
  top: { pos: [0.01, 38, 0.01], target: [0, 0, 0] },
};

const _camPos = new THREE.Vector3();
const _camTarget = new THREE.Vector3();

export function MasterplanScene3D({
  cameraMode = 'perspective',
  layersVisible,
  selectedBuildingId,
}) {
  const mountRef = useRef(null);
  const [webglStatus, setWebglStatus] = useState('loading');

  const modelRef = useRef(null);
  const highlightRef = useRef(null);
  const layersRef = useRef(layersVisible);
  const selectedRef = useRef(selectedBuildingId);
  const desiredCamRef = useRef({
    pos: CAMERA_MODES[cameraMode].pos,
    target: CAMERA_MODES[cameraMode].target,
    active: false,
  });
  const triggerRenderRef = useRef(null);

  useEffect(() => {
    const preset = CAMERA_MODES[cameraMode] ?? CAMERA_MODES.perspective;
    desiredCamRef.current = { pos: preset.pos, target: preset.target, active: true };
    triggerRenderRef.current?.();
  }, [cameraMode]);

  useEffect(() => {
    layersRef.current = layersVisible;
    const m = modelRef.current;
    if (m) {
      m.siteBoundary.visible = layersVisible.boundary;
      m.circulationRoutes.visible = layersVisible.circulation;
      m.landscapeZones.visible = layersVisible.landscape;
      m.buildings.visible = layersVisible.buildings;
    }
    triggerRenderRef.current?.();
  }, [layersVisible]);

  useEffect(() => {
    selectedRef.current = selectedBuildingId;
    triggerRenderRef.current?.();
  }, [selectedBuildingId]);

  const handleReset = () => {
    const preset = CAMERA_MODES[cameraMode] ?? CAMERA_MODES.perspective;
    desiredCamRef.current = { pos: preset.pos, target: preset.target, active: true };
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
    const width = container.clientWidth || 880;
    const height = container.clientHeight || 520;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglStatus('fallback');
      return;
    }

    const maxDpr = width < 768 ? 1.35 : 1.75;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.94;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xebe6dc);
    scene.fog = new THREE.Fog(0xebe6dc, 54, 120);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.25, 220);
    camera.position.set(...CAMERA_MODES.perspective.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl && !reducedMotion;
    controls.dampingFactor = 0.07;
    controls.minDistance = 14;
    controls.maxDistance = 64;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.target.set(...CAMERA_MODES.perspective.target);
    controls.update();

    const sun = new THREE.DirectionalLight(0xfff7ea, 1.9);
    sun.position.set(22, 24, 16);
    sun.castShadow = !isSoftwareGl;
    const shadowSize = width < 768 ? 512 : 1024;
    sun.shadow.mapSize.set(shadowSize, shadowSize);
    sun.shadow.camera.left = -22;
    sun.shadow.camera.right = 22;
    sun.shadow.camera.top = 22;
    sun.shadow.camera.bottom = -22;
    sun.shadow.bias = -0.0005;
    scene.add(sun);

    scene.add(new THREE.HemisphereLight(0xfbf8f2, 0x7c7469, 0.55));

    const model = buildMasterplanModel();
    modelRef.current = model;
    model.siteBoundary.visible = layersRef.current.boundary;
    model.circulationRoutes.visible = layersRef.current.circulation;
    model.landscapeZones.visible = layersRef.current.landscape;
    model.buildings.visible = layersRef.current.buildings;
    scene.add(model.root);

    const highlight = new THREE.Box3Helper(new THREE.Box3(), 0x8c6b4a);
    highlight.visible = false;
    scene.add(highlight);
    highlightRef.current = highlight;

    let disposed = false;
    let frameId = 0;
    const timers = [];
    let busy = false;
    let dirty = false;
    let lastTime = performance.now();

    const requestRender = () => {
      if (disposed) {
        return;
      }
      if (busy) {
        dirty = true;
        return;
      }
      busy = true;
      frameId = window.requestAnimationFrame((now) => {
        if (disposed) {
          return;
        }
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;
        dirty = false;
        let followUp = false;
        const damp = isSoftwareGl || reducedMotion ? 1 : 1 - Math.exp(-6 * dt);

        const selectedGroup = model.buildingGroups[selectedRef.current];
        if (selectedGroup && model.buildings.visible) {
          highlight.box.setFromObject(selectedGroup);
          highlight.visible = true;
        } else {
          highlight.visible = false;
        }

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
            followUp = true;
          }
        }

        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          busy = false;
          if (dirty || followUp) {
            requestRender();
          }
        };

        if (isSoftwareGl) {
          afterDraw(renderer, done, (id) => timers.push(id));
        } else {
          done();
        }
      });
    };

    triggerRenderRef.current = requestRender;
    const onStart = () => {
      desiredCamRef.current.active = false;
    };
    controls.addEventListener('start', onStart);
    controls.addEventListener('change', requestRender);

    const onResize = () => {
      if (!container || disposed) {
        return;
      }
      const w = container.clientWidth || 880;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    window.addEventListener('resize', onResize);
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
    resizeObserver?.observe(container);

    setWebglStatus('ready');
    requestRender();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener('resize', onResize);
      resizeObserver?.disconnect();
      controls.removeEventListener('start', onStart);
      controls.removeEventListener('change', requestRender);
      controls.dispose();
      highlight.geometry.dispose();
      highlight.material.dispose();
      model.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      modelRef.current = null;
      highlightRef.current = null;
      triggerRenderRef.current = null;
    };
  }, []);

  return (
    <div
      data-testid="masterplan-3d-viewport"
      data-webgl-status={webglStatus}
      className="relative w-full h-[360px] sm:h-[460px] lg:h-[520px] border border-[#231F1B]/16 bg-[#EBE6DC] overflow-hidden"
    >
      <div
        ref={mountRef}
        className={`w-full h-full cursor-grab active:cursor-grabbing ${webglStatus === 'fallback' ? 'hidden' : 'block'}`}
      />

      {webglStatus === 'fallback' && (
        <img
          src={GENERATED_MEDIA.architectureMasterplan}
          alt="Illustrative aerial masterplanning site study"
          className="w-full h-full object-cover"
        />
      )}

      <div className="absolute top-3.5 left-3.5 pointer-events-none bg-[#FAF8F4]/92 border border-[#231F1B]/16 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#231F1B]">
        Illustrative 3D Site Study · {cameraMode === 'top' ? 'Plan View' : 'Perspective'}
      </div>

      {webglStatus !== 'fallback' && (
        <button
          type="button"
          onClick={handleReset}
          className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 bg-[#FAF8F4]/95 hover:bg-[#231F1B] hover:text-[#FAF8F4] text-[#231F1B] border border-[#231F1B]/18 px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.1em] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" aria-hidden="true" />
          Reset Camera
        </button>
      )}
    </div>
  );
}

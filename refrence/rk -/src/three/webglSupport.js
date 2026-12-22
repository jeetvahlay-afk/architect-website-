import * as THREE from 'three';

export function detectWebGLSupport() {
  if (typeof document === 'undefined') {
    return { supported: false, isSoftwareGl: true, rendererName: 'unavailable' };
  }

  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      return { supported: false, isSoftwareGl: true, rendererName: 'unsupported' };
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const rendererName = String(gl.getParameter(param) || 'webgl');
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
      rendererName,
    );
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return { supported: true, isSoftwareGl, rendererName };
  } catch {
    return { supported: false, isSoftwareGl: true, rendererName: 'error' };
  }
}

export function afterDraw(renderer, cb, registerTimer) {
  const rawContext = renderer.getContext();
  if ('fenceSync' in rawContext) {
    const gl = rawContext;
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (!sync) {
        const fallbackId = window.setTimeout(cb, 80);
        registerTimer(fallbackId);
        return;
      }
      const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        const pollId = window.setTimeout(poll, 5);
        registerTimer(pollId);
      } else {
        gl.deleteSync(sync);
        const waitId = window.setTimeout(cb, 80);
        registerTimer(waitId);
      }
    };
    const initialId = window.setTimeout(poll, 5);
    registerTimer(initialId);
    return;
  }

  const fallbackId = window.setTimeout(cb, 80);
  registerTimer(fallbackId);
}

export function disposeObject3D(root) {
  const disposedGeometries = new Set();
  const disposedMaterials = new Set();

  root.traverse((obj) => {
    const mesh = obj;
    if (mesh.geometry && !disposedGeometries.has(mesh.geometry)) {
      disposedGeometries.add(mesh.geometry);
      mesh.geometry.dispose();
    }
    const mat = mesh.material;
    if (!mat) {
      return;
    }
    const materials = Array.isArray(mat) ? mat : [mat];
    for (const item of materials) {
      if (!disposedMaterials.has(item)) {
        disposedMaterials.add(item);
        item.dispose();
      }
    }
  });
}

export function createRadialContactShadowTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.1,
      size / 2,
      size / 2,
      size * 0.5,
    );
    gradient.addColorStop(0, 'rgba(20, 19, 17, 0.48)');
    gradient.addColorStop(0.55, 'rgba(20, 19, 17, 0.18)');
    gradient.addColorStop(1, 'rgba(20, 19, 17, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

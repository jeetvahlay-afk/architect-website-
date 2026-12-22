import { useEffect, useRef } from "react";
import { useGlobal } from "../context/GlobalContext";
import { smoothScrollBy, smoothScrollTo } from "../lib/smoothScroll";

const DEFAULT_ASSETS = {
  day: "/assets/architecture-residence.jpg",
  night: "/assets/architecture-residence.jpg",
  facade: "/assets/architecture-residence.jpg",
  band: "/assets/hero-ceiling-band.jpg",
};

const S_ARR = [
  0, 0, 1, 2, 3, 6, 10, 15, 22, 30, 40, 51, 64, 79, 95, 112, 129, 148, 166.5,
  185, 203.5, 222, 240.5, 259, 277.5, 296, 314.5, 333, 351.5,
].map((v) => v / 664);

const P_ARR = [
  0, 0.005, 0.012, 0.019, 0.021, 0.03, 0.043, 0.061, 0.082, 0.109, 0.141, 0.176,
  0.216, 0.261, 0.308, 0.358, 0.41, 0.464, 0.518, 0.573, 0.626, 0.678, 0.727,
  0.773, 0.814, 0.852, 0.885, 0.915, 0.938, 0.958, 0.972, 0.983, 0.992, 0.996,
  0.999, 1,
];

const NIGHT = [
  0, 0.02, 0.04, 0.05, 0.07, 0.09, 0.11, 0.14, 0.18, 0.21, 0.26, 0.3, 0.36,
  0.41, 0.48, 0.54, 0.6, 0.67, 0.74, 0.79, 0.85, 0.91, 0.98, 1,
];

const PAN = [
  0, 0.25, 0.5, 1.25, 2.5, 4.25, 6.5, 9.5, 13.25, 17.5, 22.5, 28.25, 34.25,
  40.75, 47.75, 55.25, 62.75, 70.5, 78.5, 86.5, 94.25, 101.5, 108.5, 114.75,
  120.75, 125.75, 130.25, 133.75, 136.5, 138.5, 139.5, 139.75,
].map((v) => v / 139.75);

const LEDGE = [
  1.02, 0.978, 0.95, 0.921, 0.895, 0.871, 0.851, 0.834, 0.818, 0.807, 0.801,
  0.799,
];

function lut(arr, start, f) {
  const i = f - start;
  if (!(i > 0)) return arr[0];
  if (i >= arr.length - 1) return arr[arr.length - 1];
  const a = Math.floor(i);
  return arr[a] + (arr[a + 1] - arr[a]) * (i - a);
}

function clamp(x, a, b) {
  return x < a ? a : x > b ? b : x;
}

function loadImg(url) {
  return new Promise((res, rej) => {
    const im = new Image();
    im.crossOrigin = "anonymous";
    im.onload = () => {
      (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() =>
        res(im),
      );
    };
    im.onerror = () => rej(new Error(`Failed to load ${url}`));
    im.src = url;
  });
}

export default function Hero({
  dayImage = DEFAULT_ASSETS.day,
  nightImage,
  facadeImage,
  bandImage = DEFAULT_ASSETS.band,
  eyebrow = "FK ARCHITECTS // ARCHITECTURE · INTERIORS · CONSTRUCTION",
  title = "Spaces Built to Endure.",
  description = "An integrated design-and-build studio crafting bespoke architectural landmarks, refined interior spaces, and turnkey civil construction from concept to handover.",
  bandTitle = "FK ARCHITECTS",
  bandKicker = "ARCHITECTURE • INTERIOR DESIGN • TURNKEY CONSTRUCTION",
  scrollLabel = "SCROLL TO EXPLORE",
  ctaLabel = "VIEW PROJECTS",
  ctaTargetId = "projects",
  onCtaClick,
  isPageHero = false,
}) {
  const { scrollToSection } = useGlobal();
  const resolvedDay = dayImage || DEFAULT_ASSETS.day;
  const resolvedNight =
    nightImage ||
    (resolvedDay === DEFAULT_ASSETS.day ? DEFAULT_ASSETS.night : resolvedDay);
  const resolvedFacade =
    facadeImage || (isPageHero ? resolvedDay : DEFAULT_ASSETS.facade);
  const isSamePlate = resolvedNight === resolvedDay ? 1.0 : 0.0;

  const trackRef = useRef(null);
  const heroRef = useRef(null);
  const layersRef = useRef(null);
  const bandRef = useRef(null);
  const halfLRef = useRef(null);
  const halfRRef = useRef(null);
  const facLRef = useRef(null);
  const facRRef = useRef(null);
  const worldRef = useRef(null);
  const plateDayRef = useRef(null);
  const plateNightRef = useRef(null);
  const introOverlayRef = useRef(null);
  const cueRef = useRef(null);

  const handlePrimaryAction = () => {
    if (typeof onCtaClick === "function") {
      onCtaClick();
      return;
    }
    if (ctaTargetId && document.getElementById(ctaTargetId)) {
      scrollToSection(ctaTargetId);
      return;
    }
    const trackEl = trackRef.current;
    if (trackEl) {
      smoothScrollTo(trackEl.offsetTop + trackEl.offsetHeight - 40, {
        duration: 1.0,
      });
    }
  };

  useEffect(() => {
    const track = trackRef.current;
    const hero = heroRef.current;
    const layers = layersRef.current;
    const band = bandRef.current;
    const halfL = halfLRef.current;
    const halfR = halfRRef.current;
    const facL = facLRef.current;
    const facR = facRRef.current;
    const world = worldRef.current;
    const plateDay = plateDayRef.current;
    const plateNight = plateNightRef.current;
    const introOverlay = introOverlayRef.current;
    const cue = cueRef.current;

    if (
      !track ||
      !hero ||
      !layers ||
      !band ||
      !halfL ||
      !halfR ||
      !facL ||
      !facR ||
      !world ||
      !plateDay ||
      !plateNight
    ) {
      return undefined;
    }

    // Reset DOM styles cleanly on route/prop transitions
    halfL.style.display = halfR.style.display = "";
    halfL.style.transform = halfR.style.transform = "";
    layers.style.clipPath = "";
    layers.style.transform = "";
    world.classList.remove("on");

    const reduced = Boolean(
      window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );

    const PIECES = [
      { a: 0, b: 0.18, ea: -0.09, eb: 0.18 },
      { a: 0.18, b: 0.3 },
      { a: 0.3, b: 0.38 },
      { a: 0.38, b: 0.44 },
      { a: 0.44, b: 0.56 },
      { a: 0.56, b: 0.62 },
      { a: 0.62, b: 0.72 },
      { a: 0.72, b: 0.82 },
      { a: 0.82, b: 1, ea: 0.82, eb: 1.09 },
    ].map((p) => ({
      ...p,
      ea: p.ea === undefined ? p.a : p.ea,
      eb: p.eb === undefined ? p.b : p.eb,
      travel: 0,
      dir: 1,
      off: 0,
    }));

    const ORDER = [4, 3, 5, 2, 6, 1, 7, 0, 8];

    let W = 0;
    let H = 0;
    let ph = 0;
    let pw = 0;
    let px = 0;
    let trackTop = 0;
    let trackSpan = 1;
    let gap = 0;
    let fw = 0;
    let fh = 0;
    let dpr = 1;

    const imgs = {};
    let ready = false;
    let fallback = false;
    let introStart = null;
    let useGL = false;
    let sCur = 0;
    let sVel = 0;
    let raf = 0;
    let last = 0;
    let blocksGone = false;
    let disposed = false;

    let canvas = null;
    let gl = null;
    let prog = null;
    const U = {};
    let texDay = null;
    let texNight = null;
    const vaos = [];
    const bufs = [];
    let els2d = [];

    const VS =
      "#version 300 es\n" +
      "in vec2 a_uv;uniform float u_px,u_pw,u_ph,u_W,u_H,u_off,u_pan;out vec2 v_uv;\n" +
      "void main(){" +
      "float zoom=1.0+u_pan*0.085;" +
      "float x0=u_px+a_uv.x*u_pw+u_off;" +
      "float y0=a_uv.y*u_ph;" +
      "float ax=u_W*0.5;float ay=u_H*0.22;" +
      "float x=ax+(x0-ax)*zoom;" +
      "float y=ay+(y0-ay)*zoom+u_pan*0.02*u_H;" +
      "gl_Position=vec4(x/u_W*2.0-1.0,1.0-y/u_H*2.0,0.0,1.0);" +
      "v_uv=a_uv;}";

    const FS =
      "#version 300 es\n" +
      "precision highp float;in vec2 v_uv;uniform sampler2D u_day,u_night;uniform float u_mix,u_samePlate;out vec4 o;\n" +
      "void main(){" +
      "float u=clamp(v_uv.x,0.0,1.0);float v=clamp(v_uv.y,0.0,1.0);" +
      "vec3 dc=texture(u_day,vec2(u,v)).rgb;" +
      "vec3 nc=texture(u_night,vec2(u,v)).rgb;" +
      "vec3 graded=mix(dc*vec3(0.42,0.44,0.52),dc*vec3(1.22,0.96,0.68),smoothstep(0.42,0.90,max(dc.r,max(dc.g,dc.b))));" +
      "vec3 target=mix(nc,clamp(graded,0.0,1.0),u_samePlate);" +
      "float warmMask=smoothstep(0.55,0.98,target.r)*smoothstep(0.05,0.45,target.r-target.b);" +
      "vec3 glow=target+vec3(0.08,0.045,0.01)*warmMask*u_mix;" +
      "vec3 col=mix(dc,clamp(glow,0.0,1.0),u_mix);" +
      "o=vec4(col,1.0);}";

    function compileShader(type, source) {
      const s = gl.createShader(type);
      gl.shaderSource(s, source);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        const err = gl.getShaderInfoLog(s);
        gl.deleteShader(s);
        throw new Error(err || "Shader error");
      }
      return s;
    }

    function createTex(img) {
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(
        gl.TEXTURE_2D,
        gl.TEXTURE_MIN_FILTER,
        gl.LINEAR_MIPMAP_LINEAR,
      );
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return t;
    }

    function initGL() {
      try {
        canvas = document.createElement("canvas");
        canvas.className = "gl";
        gl = canvas.getContext("webgl2", {
          alpha: true,
          premultipliedAlpha: true,
          antialias: true,
        });
        if (!gl) return false;
        prog = gl.createProgram();
        const vs = compileShader(gl.VERTEX_SHADER, VS);
        const fs = compileShader(gl.FRAGMENT_SHADER, FS);
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.bindAttribLocation(prog, 0, "a_uv");
        gl.linkProgram(prog);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
        [
          "u_px",
          "u_pw",
          "u_ph",
          "u_W",
          "u_H",
          "u_off",
          "u_pan",
          "u_mix",
          "u_samePlate",
          "u_day",
          "u_night",
        ].forEach((n) => {
          U[n] = gl.getUniformLocation(prog, n);
        });
        texDay = createTex(imgs.day);
        texNight = createTex(imgs.night);
        PIECES.forEach((p) => {
          const N = 24;
          const arr = new Float32Array((N + 1) * 4);
          for (let i = 0; i <= N; i++) {
            const u = p.ea + ((p.eb - p.ea) * i) / N;
            arr.set([u, 0, u, 1], i * 4);
          }
          const vao = gl.createVertexArray();
          gl.bindVertexArray(vao);
          const b = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, b);
          gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
          gl.enableVertexAttribArray(0);
          gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
          vaos.push(vao);
          bufs.push(b);
        });
        layers.appendChild(canvas);
        return true;
      } catch {
        return false;
      }
    }

    function renderGL(night, pan) {
      if (!gl || !prog) return;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(prog);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texDay);
      gl.uniform1i(U.u_day, 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, texNight);
      gl.uniform1i(U.u_night, 1);
      gl.uniform1f(U.u_px, px);
      gl.uniform1f(U.u_pw, pw);
      gl.uniform1f(U.u_ph, ph);
      gl.uniform1f(U.u_W, W);
      gl.uniform1f(U.u_H, H);
      gl.uniform1f(U.u_pan, pan);
      gl.uniform1f(U.u_mix, night);
      gl.uniform1f(U.u_samePlate, isSamePlate);
      for (let k = 0; k < ORDER.length; k++) {
        const i = ORDER[k];
        gl.uniform1f(U.u_off, PIECES[i].off);
        gl.bindVertexArray(vaos[i]);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 50);
      }
    }

    function build2D() {
      els2d.forEach((e) => e.div.remove());
      els2d = [];
      PIECES.forEach((p) => {
        const c0 = clamp(p.ea, 0, 1);
        const c1 = clamp(p.eb, 0, 1);
        const w = (c1 - c0) * pw;
        if (w <= 0) return;
        const div = document.createElement("div");
        div.className = "ceiling-piece2d";
        div.style.left = `${px + c0 * pw}px`;
        div.style.width = `${w}px`;
        div.style.height = `${ph}px`;
        const cd = document.createElement("canvas");
        const cn = document.createElement("canvas");
        [cd, cn].forEach((c) => {
          c.width = Math.max(1, Math.round(w * dpr));
          c.height = Math.max(1, Math.round(ph * dpr));
        });
        cd.getContext("2d").drawImage(
          imgs.day,
          c0 * imgs.day.naturalWidth,
          0,
          (c1 - c0) * imgs.day.naturalWidth,
          imgs.day.naturalHeight,
          0,
          0,
          cd.width,
          cd.height,
        );
        cn.getContext("2d").drawImage(
          imgs.night,
          c0 * imgs.night.naturalWidth,
          0,
          (c1 - c0) * imgs.night.naturalWidth,
          imgs.night.naturalHeight,
          0,
          0,
          cn.width,
          cn.height,
        );
        div.appendChild(cd);
        div.appendChild(cn);
        layers.appendChild(div);
        els2d.push({ div, night: cn, p });
      });
    }

    function render2D(night, pan) {
      const zoom = 1 + pan * 0.085;
      layers.style.transformOrigin = "50% 22%";
      layers.style.transform = `scale(${zoom}) translate3d(0,${pan * 0.02 * H}px,0)`;
      els2d.forEach((e) => {
        e.night.style.opacity = String(night);
        e.div.style.transform = `translate3d(${e.p.off}px,0,0)`;
      });
    }

    function layout() {
      W = hero.clientWidth || window.innerWidth;
      H = hero.clientHeight || window.innerHeight;
      const maxDpr = W <= 809 ? 1.25 : 1.5;
      dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      trackTop = track.offsetTop;
      trackSpan = Math.max(1, track.offsetHeight - H);

      const ratio =
        imgs.day && imgs.day.naturalWidth && imgs.day.naturalHeight
          ? imgs.day.naturalWidth / imgs.day.naturalHeight
          : 1.5;

      ph = Math.max(W / ratio, H);
      pw = ratio * ph;
      px = (W - pw) / 2;

      const facRatio =
        imgs.facade && imgs.facade.naturalWidth && imgs.facade.naturalHeight
          ? imgs.facade.naturalWidth / imgs.facade.naturalHeight
          : 1.5;

      gap = (8.5 / 664) * W;
      fw = Math.max(W, H * facRatio);
      fh = fw / facRatio;

      halfL.style.width = halfR.style.width = `${Math.max(0, W / 2 - gap)}px`;
      [facL, facR].forEach((im) => {
        im.style.width = `${fw}px`;
        im.style.height = `${fh}px`;
        im.style.top = `${(H - fh) / 2}px`;
      });
      facL.style.left = `${W / 2 - gap - fw / 2}px`;
      facR.style.left = `${-fw / 2}px`;

      band.style.height = `${Math.max(144, (1 - 0.799 + 0.03) * H)}px`;

      PIECES.forEach((p) => {
        const x0 = Math.max(0, px + p.a * pw);
        const x1 = Math.min(W, px + p.b * pw);
        if (x1 <= x0) {
          p.travel = 0;
          p.dir = 1;
          return;
        }
        const c = (x0 + x1) / 2 / W;
        if (x0 <= W / 2 && x1 >= W / 2) {
          p.travel = 0;
          p.dir = 1;
          return;
        }
        p.travel = 0.93 * Math.abs(c - 0.5) * W;
        p.dir = c < 0.5 ? 1 : -1;
      });

      if (fallback) {
        [plateDay, plateNight].forEach((im) => {
          im.style.left = `${px}px`;
          im.style.width = `${pw}px`;
          im.style.height = `${ph}px`;
        });
      }

      if (ready && !fallback) {
        if (useGL && canvas) {
          canvas.width = Math.round(W * dpr);
          canvas.height = Math.round(H * dpr);
        } else {
          build2D();
        }
      }
    }

    function apply(T, sp) {
      const k = 113 + sp * 35;
      const night = lut(NIGHT, 113, k);
      const pan = lut(PAN, 116, k);
      const ledge = lut(LEDGE, 137, k);

      if (fallback) {
        const zoom = 1 + pan * 0.085;
        plateNight.style.opacity = String(night);
        world.style.transformOrigin = "50% 22%";
        world.style.transform = `scale(${zoom}) translate3d(0,${pan * 0.02 * H}px,0)`;
      } else {
        if (!reduced) {
          const s = lut(S_ARR, 0, T * 30);
          const tx = s * W;
          if (tx > W / 2 + 2) {
            if (!blocksGone) {
              halfL.style.display = halfR.style.display = "none";
              blocksGone = true;
              layers.style.clipPath = "none";
            }
          } else {
            halfL.style.transform = `translate3d(${-tx}px,0,0)`;
            halfR.style.transform = `translate3d(${tx}px,0,0)`;
            const hw = (8.5 / 664 + s - 8 / 664) * W;
            const X = Math.max(0, W / 2 - hw);
            layers.style.clipPath = `inset(0 ${X}px 0 ${X}px)`;
          }
        }
        PIECES.forEach((p) => {
          if (reduced || p.travel === 0) {
            p.off = 0;
            return;
          }
          const lead = Math.max(0, 0.25 * (0.41 - p.travel / W));
          const pr = lut(P_ARR, 0, (T + lead) * 30);
          p.off = p.dir * (1 - pr) * p.travel;
        });
        if (useGL) renderGL(night, pan);
        else render2D(night, pan);
      }

      band.style.transform = `translate3d(0,${ledge * H}px,0)`;

      const introReveal = reduced || fallback ? 1 : clamp((T - 0.55) / 0.45, 0, 1);
      const scrollFade = clamp(1 - sp * 4.2, 0, 1);
      const overlayAlpha = introReveal * scrollFade;

      if (introOverlay) {
        introOverlay.style.opacity = String(overlayAlpha);
        introOverlay.style.transform = `translate3d(0,${(1 - introReveal) * 14}px,0)`;
        introOverlay.style.pointerEvents = overlayAlpha > 0.15 ? "auto" : "none";
      }

      if (cue) {
        cue.style.opacity = String(overlayAlpha);
        cue.style.pointerEvents = overlayAlpha > 0.15 ? "auto" : "none";
      }
    }

    function step(now) {
      raf = 0;
      if (disposed) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      let T = Infinity;
      let introDone = true;
      if (!reduced && !fallback && introStart !== null) {
        T = ((now - introStart) / 1000) * 0.85 - 0.16;
        introDone = T >= 1.17;
      } else if (!reduced && !fallback) {
        T = -1;
        introDone = false;
      }

      const lenis = window.__lenis;
      const sy = lenis ? lenis.scroll : window.scrollY;
      if (introDone && sy > trackTop + trackSpan + 80) {
        if (sCur !== 1) {
          sCur = 1;
          sVel = 0;
          apply(T, 1);
        }
        return;
      }

      const target = introDone ? clamp((sy - trackTop) / trackSpan, 0, 1) : 0;
      let settled = true;
      if (reduced || fallback || (introDone && lenis)) {
        // Lenis already eases wheel/touch at 60-120fps; track 1:1 with zero spring lag
        sCur = target;
        sVel = 0;
      } else {
        const w = 11;
        const a = w * w * (target - sCur) - 2 * w * sVel;
        sVel += a * dt;
        sCur += sVel * dt;
        if (Math.abs(target - sCur) < 1e-4 && Math.abs(sVel) < 1e-4) {
          sCur = target;
          sVel = 0;
        } else {
          settled = false;
        }
      }
      apply(T, sCur);
      if (!introDone || !settled) kick();
    }

    function kick() {
      if (!raf && !disposed) raf = window.requestAnimationFrame(step);
    }

    function requestRun() {
      if (ready || fallback) {
        if (!raf) {
          last = performance.now();
          kick();
        }
      }
    }

    function onLenisScroll() {
      if (!ready && !fallback) return;
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
      step(performance.now());
    }

    function beginIntro() {
      if (disposed || introStart !== null) return;
      introStart = window.scrollY > 80 ? performance.now() - 4000 : performance.now();
      requestRun();
    }

    function startFallback() {
      if (disposed || ready || fallback) return;
      fallback = true;
      halfL.style.display = halfR.style.display = "none";
      blocksGone = true;
      plateDay.src = resolvedDay;
      plateNight.src = resolvedNight;
      world.classList.add("on");
      band.style.backgroundImage = `url("${bandImage}")`;
      layout();
      requestRun();
    }

    layout();
    const safetyTimer = window.setTimeout(startFallback, 9000);
    let curtainTimer = 0;

    const onCurtainLift = () => {
      if (ready && !fallback) beginIntro();
    };
    window.addEventListener("korda-curtain-lifted", onCurtainLift, { once: true });

    Promise.all([
      loadImg(resolvedDay),
      loadImg(resolvedNight),
      loadImg(resolvedFacade),
      loadImg(bandImage),
    ])
      .then(([dayImg, nightImg, facImg, bandImg]) => {
        if (disposed || fallback) return;
        window.clearTimeout(safetyTimer);
        imgs.day = dayImg;
        imgs.night = nightImg;
        imgs.facade = facImg;
        facL.src = facR.src = facImg.src;
        band.style.backgroundImage = `url("${bandImg.src}")`;
        useGL = initGL();
        ready = true;
        layout();

        if (reduced) {
          halfL.style.display = halfR.style.display = "none";
          blocksGone = true;
          layers.style.clipPath = "none";
          beginIntro();
          return;
        }

        last = performance.now();
        if (window.scrollY > 80) {
          beginIntro();
          return;
        }
        apply(-1, 0);

        const loaderEl = document.querySelector(".archea-loader-overlay");
        if (!loaderEl) {
          beginIntro();
        } else {
          curtainTimer = window.setTimeout(beginIntro, 2400);
        }
      })
      .catch(() => {
        window.clearTimeout(safetyTimer);
        startFallback();
      });

    let rt = 0;
    const onResize = () => {
      window.clearTimeout(rt);
      rt = window.setTimeout(() => {
        layout();
        requestRun();
      }, 120);
    };

    let unbindLenis = null;
    const attachLenis = () => {
      if (unbindLenis) unbindLenis();
      const lenis = window.__lenis;
      if (lenis && typeof lenis.on === "function") {
        unbindLenis = lenis.on("scroll", onLenisScroll);
      }
    };
    attachLenis();

    window.addEventListener("korda-lenis-ready", attachLenis);
    window.addEventListener("scroll", requestRun, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      disposed = true;
      window.clearTimeout(safetyTimer);
      window.clearTimeout(curtainTimer);
      window.clearTimeout(rt);
      if (raf) window.cancelAnimationFrame(raf);
      if (unbindLenis) unbindLenis();
      window.removeEventListener("korda-lenis-ready", attachLenis);
      window.removeEventListener("korda-curtain-lifted", onCurtainLift);
      window.removeEventListener("scroll", requestRun);
      window.removeEventListener("resize", onResize);
      els2d.forEach((e) => e.div.remove());
      if (canvas) canvas.remove();
      if (gl) {
        if (texDay) gl.deleteTexture(texDay);
        if (texNight) gl.deleteTexture(texNight);
        bufs.forEach((b) => gl.deleteBuffer(b));
        vaos.forEach((v) => gl.deleteVertexArray(v));
        if (prog) gl.deleteProgram(prog);
      }
    };
  }, [resolvedDay, resolvedNight, resolvedFacade, bandImage, isSamePlate]);

  return (
    <section
      id={isPageHero ? undefined : "home"}
      data-section={!isPageHero ? true : undefined}
      ref={trackRef}
      className={`ceiling-track ${isPageHero ? "is-page" : ""}`}
    >
      <div ref={heroRef} className="hero ceiling-hero">
        <div ref={worldRef} className="ceiling-world">
          <img ref={plateDayRef} alt={title} />
          <img ref={plateNightRef} alt="" style={{ opacity: 0 }} />
        </div>

        <div ref={layersRef} className="ceiling-layers" />

        <div className="ceiling-bottom-vignette" aria-hidden="true" />

        <div ref={introOverlayRef} className="ceiling-intro-overlay">
          <div className="ceiling-intro-copy">
            <span className="ceiling-intro-eyebrow">{eyebrow}</span>
            <h2 className="ceiling-intro-heading">{title}</h2>
            <p className="ceiling-intro-desc">{description}</p>
          </div>
          <div className="ceiling-intro-actions">
            <button
              ref={cueRef}
              type="button"
              className="ceiling-scroll-cue"
              onClick={() =>
                smoothScrollBy(window.innerHeight * 0.78, { duration: 1.05 })
              }
            >
              <span>{scrollLabel}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12 5v14M6 13l6 6 6-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              className="ceiling-intro-cta"
              onClick={handlePrimaryAction}
            >
              <span>{ctaLabel}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12 4v16M6 14l6 6 6-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        <div ref={bandRef} className="ceiling-band">
          <div className="ceiling-band-inner">
            <div className="ceiling-band-meta">
              <p className="ceiling-band-kicker">{bandKicker}</p>
              <button
                type="button"
                className="ceiling-band-cta"
                onClick={handlePrimaryAction}
              >
                <span>{ctaLabel}</span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M12 4v16M6 14l6 6 6-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
            <h1 className="ceiling-title">{bandTitle}</h1>
          </div>
        </div>

        <div ref={halfLRef} className="ceiling-half l">
          <img ref={facLRef} alt="" aria-hidden="true" />
        </div>
        <div ref={halfRRef} className="ceiling-half r">
          <img ref={facRRef} alt="" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

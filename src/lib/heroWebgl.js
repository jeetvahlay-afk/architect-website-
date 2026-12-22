/**
 * Isolated WebGL2 slice-transition renderer for HeroSection.
 */
const VERTEX_SHADER =
  '#version 300 es\n' +
  'in vec2 a_uv;uniform float u_px,u_pw,u_ph,u_W,u_H,u_off,u_pan;out vec2 v_uv;\n' +
  'void main(){' +
  'float zoom=1.0+u_pan*0.085;' +
  'float x0=u_px+a_uv.x*u_pw+u_off;' +
  'float y0=a_uv.y*u_ph;' +
  'float ax=u_W*0.5;float ay=u_H*0.22;' +
  'float x=ax+(x0-ax)*zoom;' +
  'float y=ay+(y0-ay)*zoom+u_pan*0.02*u_H;' +
  'gl_Position=vec4(x/u_W*2.0-1.0,1.0-y/u_H*2.0,0.0,1.0);' +
  'v_uv=a_uv;}';

const FRAGMENT_SHADER =
  '#version 300 es\n' +
  'precision highp float;in vec2 v_uv;uniform sampler2D u_day,u_night;uniform float u_mix,u_samePlate;out vec4 o;\n' +
  'void main(){' +
  'float u=clamp(v_uv.x,0.0,1.0);float v=clamp(v_uv.y,0.0,1.0);' +
  'vec3 dc=texture(u_day,vec2(u,v)).rgb;' +
  'vec3 nc=texture(u_night,vec2(u,v)).rgb;' +
  'vec3 graded=mix(dc*vec3(0.42,0.44,0.52),dc*vec3(1.22,0.96,0.68),smoothstep(0.42,0.90,max(dc.r,max(dc.g,dc.b))));' +
  'vec3 target=mix(nc,clamp(graded,0.0,1.0),u_samePlate);' +
  'float warmMask=smoothstep(0.55,0.98,target.r)*smoothstep(0.05,0.45,target.r-target.b);' +
  'vec3 glow=target+vec3(0.08,0.045,0.01)*warmMask*u_mix;' +
  'vec3 col=mix(dc,clamp(glow,0.0,1.0),u_mix);' +
  'o=vec4(col,1.0);}';

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(info || 'WebGL shader compilation error');
  }
  return shader;
}

function createTexture(gl, image) {
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return texture;
}

/**
 * Attempts to initialize a WebGL2 slice renderer inside `container`.
 * Returns `null` cleanly if WebGL2 is unavailable so caller uses 2D canvas fallback.
 */
export function createHeroWebGLRenderer({ container, pieces, pieceOrder, dayImage, nightImage, isSamePlate }) {
  try {
    const canvas = document.createElement('canvas');
    canvas.className = 'gl';
    const gl = canvas.getContext('webgl2', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: true,
    });
    if (!gl) return null;

    const program = gl.createProgram();
    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.bindAttribLocation(program, 0, 'a_uv');
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;

    const uniformNames = [
      'u_px',
      'u_pw',
      'u_ph',
      'u_W',
      'u_H',
      'u_off',
      'u_pan',
      'u_mix',
      'u_samePlate',
      'u_day',
      'u_night',
    ];
    const uniforms = Object.fromEntries(
      uniformNames.map((name) => [name, gl.getUniformLocation(program, name)])
    );

    const texDay = createTexture(gl, dayImage);
    const texNight = createTexture(gl, nightImage);
    const vaos = [];
    const bufs = [];

    pieces.forEach((piece) => {
      const segments = 24;
      const verts = new Float32Array((segments + 1) * 4);
      for (let i = 0; i <= segments; i += 1) {
        const u = piece.ea + ((piece.eb - piece.ea) * i) / segments;
        verts.set([u, 0, u, 1], i * 4);
      }
      const vao = gl.createVertexArray();
      gl.bindVertexArray(vao);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      vaos.push(vao);
      bufs.push(buf);
    });

    container.appendChild(canvas);

    return {
      resize(widthPx, heightPx) {
        canvas.width = widthPx;
        canvas.height = heightPx;
      },
      render({ px, pw, ph, width, height, pan, night }) {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(program);

        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, texDay);
        gl.uniform1i(uniforms.u_day, 0);

        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, texNight);
        gl.uniform1i(uniforms.u_night, 1);

        gl.uniform1f(uniforms.u_px, px);
        gl.uniform1f(uniforms.u_pw, pw);
        gl.uniform1f(uniforms.u_ph, ph);
        gl.uniform1f(uniforms.u_W, width);
        gl.uniform1f(uniforms.u_H, height);
        gl.uniform1f(uniforms.u_pan, pan);
        gl.uniform1f(uniforms.u_mix, night);
        gl.uniform1f(uniforms.u_samePlate, isSamePlate);

        for (let k = 0; k < pieceOrder.length; k += 1) {
          const idx = pieceOrder[k];
          gl.uniform1f(uniforms.u_off, pieces[idx].off);
          gl.bindVertexArray(vaos[idx]);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 50);
        }
      },
      dispose() {
        canvas.remove();
        gl.deleteTexture(texDay);
        gl.deleteTexture(texNight);
        bufs.forEach((b) => gl.deleteBuffer(b));
        vaos.forEach((v) => gl.deleteVertexArray(v));
        gl.deleteProgram(program);
      },
    };
  } catch {
    return null;
  }
}

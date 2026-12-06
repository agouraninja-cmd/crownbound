// A WebGL2 stand-in that only keeps books (a dev tool, not the game): three's real
// WebGLRenderer runs against it in plain node, so what the renderer says it holds
// (renderer.info) and the count of GL buffers, vertex arrays and programs still
// alive are three's own doing. Nothing is drawn.
//   const { gl, canvas, books } = bookGL();
//   new THREE.WebGLRenderer({ canvas, context: gl })      — or hand `canvas` to code that makes its own
// Used by scripts/bench/held.node.mjs.
globalThis.self ??= globalThis; // (three's animation loop asks for it)

const ATTRS = ['position', 'normal', 'color', 'skinIndex', 'skinWeight', 'uv', 'size', 'alpha', 'tint'];

export function bookGL() {
  // every GL constant asked for is given a number of its own, and remembered by name
  const numberOf = new Map();
  const nameOf = new Map();
  let next = 70000;
  const C = (name) => {
    if (!numberOf.has(name)) {
      numberOf.set(name, next);
      nameOf.set(next, name);
      next++;
    }
    return numberOf.get(name);
  };
  const books = { buffers: 0, bufferBytes: 0, vaos: 0, textures: 0, programs: 0, shaders: 0, framebuffers: 0, contextsLost: 0, draws: 0 };
  const bound = new Map();
  const canvas = { width: 1280, height: 800, clientWidth: 1280, clientHeight: 800, style: {}, addEventListener() {}, removeEventListener() {}, setPointerCapture() {} };
  const fns = {
    getContextAttributes: () => ({ alpha: true, antialias: true, depth: true, stencil: false, premultipliedAlpha: true, preserveDrawingBuffer: false, powerPreference: 'default', failIfMajorPerformanceCaveat: false }),
    getParameter(p) {
      const n = nameOf.get(p) ?? '';
      if (n === 'VERSION') return 'WebGL 2.0 (books only)';
      if (n === 'SHADING_LANGUAGE_VERSION') return 'WebGL GLSL ES 3.00 (books only)';
      if (n === 'SCISSOR_BOX' || n === 'VIEWPORT') return [0, 0, 1280, 800];
      if (/SIZE$/.test(n)) return 8192;
      if (n === 'MAX_VERTEX_ATTRIBS') return 16;
      if (n === 'MAX_VERTEX_UNIFORM_VECTORS' || n === 'MAX_FRAGMENT_UNIFORM_VECTORS') return 1024;
      if (n === 'MAX_SAMPLES') return 4;
      if (/^MAX_/.test(n)) return 16;
      return 0;
    },
    getShaderPrecisionFormat: () => ({ precision: 23, rangeMin: 127, rangeMax: 127 }),
    getExtension: (n) => (n === 'WEBGL_lose_context' ? { loseContext: () => books.contextsLost++, restoreContext() {} } : null),
    getSupportedExtensions: () => [],
    createBuffer: () => (books.buffers++, { bytes: 0 }),
    deleteBuffer(b) {
      if (!b) return;
      books.buffers--;
      books.bufferBytes -= b.bytes;
    },
    bindBuffer: (target, b) => bound.set(target, b),
    bufferData(target, data) {
      const b = bound.get(target);
      if (!b) return;
      const n = typeof data === 'number' ? data : data.byteLength;
      books.bufferBytes += n - b.bytes;
      b.bytes = n;
    },
    createVertexArray: () => (books.vaos++, {}),
    deleteVertexArray: (v) => v && books.vaos--,
    createTexture: () => (books.textures++, {}),
    deleteTexture: (t) => t && books.textures--,
    createProgram: () => (books.programs++, {}),
    deleteProgram: (p) => p && books.programs--,
    createShader: () => (books.shaders++, {}),
    deleteShader: (s) => s && books.shaders--,
    createFramebuffer: () => (books.framebuffers++, {}),
    deleteFramebuffer: (f) => f && books.framebuffers--,
    createRenderbuffer: () => ({}),
    createQuery: () => ({}),
    createSampler: () => ({}),
    getProgramParameter(prog, p) {
      const n = nameOf.get(p);
      if (n === 'ACTIVE_ATTRIBUTES') return ATTRS.length;
      if (n === 'ACTIVE_UNIFORMS') return 0;
      return true;
    },
    getShaderParameter: () => true,
    getProgramInfoLog: () => '',
    getShaderInfoLog: () => '',
    getActiveAttrib: (prog, i) => ({ name: ATTRS[i], type: C('FLOAT_VEC3'), size: 1 }),
    getAttribLocation: (prog, name) => ATTRS.indexOf(name),
    getUniformLocation: () => null,
    getActiveUniform: () => null,
    getUniformBlockIndex: () => 0,
    checkFramebufferStatus: () => C('FRAMEBUFFER_COMPLETE'),
    getError: () => 0,
    isContextLost: () => false,
    drawArrays: () => books.draws++,
    drawElements: () => books.draws++,
    drawArraysInstanced: () => books.draws++,
    drawElementsInstanced: () => books.draws++,
  };
  const nothing = () => {};
  const gl = new Proxy(
    {},
    {
      get(target, key) {
        if (typeof key !== 'string') return undefined;
        if (key in fns) return fns[key];
        if (key === 'canvas') return canvas;
        if (key === 'drawingBufferWidth') return canvas.width;
        if (key === 'drawingBufferHeight') return canvas.height;
        if (/^[A-Z][A-Z0-9_]*$/.test(key)) return C(key);
        return nothing;
      },
    }
  );
  canvas.getContext = () => gl;
  return { gl, canvas, books };
}

import * as THREE from 'three';

/**
 * "Mi música" en 3D: discos (carátulas) flotando en arco, sin fondo propio.
 * Se adapta al estilo activo de la página (data-theme en <html>): forma,
 * borde, brillo, sombra y color cambian con minimal / neobrutalismo / Y2K /
 * terminal / editorial. Reutiliza las filas .song (audio, progreso y errores
 * los maneja MoreAbout.astro): aquí solo se dibujan y se controlan.
 */

const S = 1.5; // lado de la carátula
const STEP = 0.66; // separación angular entre discos
const R = 3.1; // radio del arco
const FLOOR = -1.55;

function roundedRect(w: number, h: number, r: number) {
  const x = -w / 2;
  const y = -h / 2;
  r = Math.min(r, w / 2, h / 2);
  const sh = new THREE.Shape();
  sh.moveTo(x + r, y);
  sh.lineTo(x + w - r, y);
  if (r) sh.quadraticCurveTo(x + w, y, x + w, y + r);
  sh.lineTo(x + w, y + h - r);
  if (r) sh.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  sh.lineTo(x + r, y + h);
  if (r) sh.quadraticCurveTo(x, y + h, x, y + h - r);
  sh.lineTo(x, y + r);
  if (r) sh.quadraticCurveTo(x, y, x + r, y);
  return sh;
}

function canvasTexture(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Un "look" por estilo de la página */
type Look = {
  radius: number; // esquinas de la carátula
  border: number; // grosor del marco
  bevel: number; // biselado del marco
  frame: THREE.Color;
  basicFrame: boolean; // marco plano, sin iluminación
  overlay: 'gloss' | 'scan' | 'none';
  overlayOpacity: number;
  tint: THREE.Color; // tinte sobre la carátula
  glow: number; // brillo base del seleccionado
  glowColor: THREE.Color;
  hardShadow: boolean; // sombra dura desplazada (neobrutalismo)
  floor: number; // intensidad de la sombra del piso
  floorColor: THREE.Color;
};

function readLook(): Look {
  const root = document.documentElement;
  const id = root.dataset.theme || 'minimal';
  const css = getComputedStyle(root);
  const color = (name: string, fallback: string) => {
    const v = css.getPropertyValue(name).trim();
    const c = new THREE.Color();
    try { c.set(/^#|^rgb|^[a-z]+$/i.test(v) && v ? v : fallback); } catch { c.set(fallback); }
    return c;
  };
  const accent = color('--accent', '#1e6391');
  const ink = color('--ink', '#14181f');
  const paper = color('--bg-solid', '#ffffff');
  const white = new THREE.Color(0xffffff);
  const dark = new THREE.Color(0x1d2b3a);

  switch (id) {
    case 'neo':
      return { radius: 0.07, border: 0.13, bevel: 0, frame: ink, basicFrame: true, overlay: 'none', overlayOpacity: 0,
        tint: white, glow: 0, glowColor: accent, hardShadow: true, floor: 0.2, floorColor: ink };
    case 'y2k':
      return { radius: 0.34, border: 0.1, bevel: 0.04, frame: new THREE.Color(0xf4e9ff), basicFrame: false, overlay: 'gloss',
        overlayOpacity: 0.85, tint: white, glow: 0.55, glowColor: accent, hardShadow: false, floor: 0.55,
        floorColor: new THREE.Color(0x6a46be) };
    case 'terminal':
      return { radius: 0.0, border: 0.05, bevel: 0, frame: accent, basicFrame: true, overlay: 'scan', overlayOpacity: 0.55,
        tint: new THREE.Color(0x9dffc0), glow: 0.45, glowColor: accent, hardShadow: false, floor: 0, floorColor: accent };
    case 'editorial':
      return { radius: 0.03, border: 0.15, bevel: 0.015, frame: paper.clone().lerp(white, 0.6), basicFrame: false, overlay: 'gloss',
        overlayOpacity: 0.12, tint: white, glow: 0, glowColor: accent, hardShadow: false, floor: 0.6, floorColor: dark };
    default: // minimal
      return { radius: 0.22, border: 0.08, bevel: 0.035, frame: white, basicFrame: false, overlay: 'gloss',
        overlayOpacity: 0.4, tint: white, glow: 0.3, glowColor: accent, hardShadow: false, floor: 0.85, floorColor: dark };
  }
}

export function initMusic3D(root: HTMLElement) {
  const box = root.querySelector<HTMLElement>('[data-m3d]');
  const canvas = box?.querySelector<HTMLCanvasElement>('canvas');
  const rows = Array.from(root.querySelectorAll<HTMLElement>('.song'));
  if (!box || !canvas || !rows.length) return;

  const songs = rows.map((row) => ({
    row,
    btn: row.querySelector<HTMLButtonElement>('.song-play'),
    title: row.querySelector('.song-info strong')?.textContent?.trim() ?? '',
    artist: row.querySelector('.song-info span')?.textContent?.trim() ?? '',
    cover: row.querySelector<HTMLImageElement>('.song-cover img')?.getAttribute('src') ?? ''
  }));

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch {
    return; // sin WebGL: se queda la lista normal
  }

  box.hidden = false;
  root.classList.add('has-3d');
  renderer.setClearColor(0x000000, 0); // sin fondo propio

  const el = <T extends HTMLElement>(sel: string) => box.querySelector<T>(sel)!;
  const ui = {
    title: el('[data-m3d-title]'),
    artist: el('[data-m3d-artist]'),
    count: el('[data-m3d-count]'),
    play: el<HTMLButtonElement>('[data-m3d-play]'),
    prev: el<HTMLButtonElement>('[data-m3d-prev]'),
    next: el<HTMLButtonElement>('[data-m3d-next]'),
    prog: el('[data-m3d-prog]'),
    time: el('[data-m3d-time]')
  };

  // ───────── Escena ─────────
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
  scene.add(new THREE.AmbientLight(0xffffff, 1.6));
  scene.add(new THREE.HemisphereLight(0xffffff, 0xcfd8e3, 1));
  const sun = new THREE.DirectionalLight(0xffffff, 2.2);
  sun.position.set(2.5, 4, 6);
  scene.add(sun);

  const world = new THREE.Group();
  scene.add(world);

  // Texturas blancas con alfa: el color lo pone cada estilo
  const glowTex = canvasTexture(256, 256, (g) => {
    const grad = g.createRadialGradient(128, 128, 10, 128, 128, 128);
    grad.addColorStop(0, 'rgba(255,255,255,0.95)');
    grad.addColorStop(0.55, 'rgba(255,255,255,0.25)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
  });
  const shadowTex = canvasTexture(256, 256, (g) => {
    const grad = g.createRadialGradient(128, 128, 4, 128, 128, 128);
    grad.addColorStop(0, 'rgba(255,255,255,0.6)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
  });
  const glossTex = canvasTexture(256, 256, (g) => {
    const grad = g.createLinearGradient(0, 0, 256, 256);
    grad.addColorStop(0, 'rgba(255,255,255,0.7)');
    grad.addColorStop(0.46, 'rgba(255,255,255,0.14)');
    grad.addColorStop(0.47, 'rgba(255,255,255,0)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
  });
  const scanTex = canvasTexture(4, 4, (g) => {
    g.fillStyle = 'rgba(0,20,8,0.55)';
    g.fillRect(0, 0, 4, 1);
  });
  scanTex.wrapS = scanTex.wrapT = THREE.RepeatWrapping;
  scanTex.magFilter = THREE.NearestFilter;
  scanTex.repeat.set(1, S * 38);

  const glossMat = new THREE.MeshBasicMaterial({ map: glossTex, transparent: true, depthWrite: false });
  const scanMat = new THREE.MeshBasicMaterial({ map: scanTex, transparent: true, depthWrite: false });
  const frameStd = new THREE.MeshStandardMaterial({ roughness: 0.3, metalness: 0.05 });
  const frameBasic = new THREE.MeshBasicMaterial();
  const hardMat = new THREE.MeshBasicMaterial({ color: 0x111111 });

  // Geometrías por forma (se guardan para no recrearlas al cambiar de estilo)
  const geoCache = new Map<string, { pic: THREE.BufferGeometry; frame: THREE.BufferGeometry; zFront: number }>();
  const geometryFor = (look: Look) => {
    const key = `${look.radius}|${look.border}|${look.bevel}`;
    let g = geoCache.get(key);
    if (g) return g;

    const pic = new THREE.ShapeGeometry(roundedRect(S, S, look.radius), 14);
    const pos = pic.attributes.position;
    const uv = pic.attributes.uv;
    for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / S + 0.5, pos.getY(i) / S + 0.5);

    const depth = 0.12;
    const size = S + look.border * 2;
    const frame = new THREE.ExtrudeGeometry(roundedRect(size, size, look.radius + look.border), {
      depth,
      bevelEnabled: look.bevel > 0,
      bevelThickness: look.bevel,
      bevelSize: look.bevel,
      bevelSegments: 4,
      curveSegments: 14
    });
    frame.translate(0, 0, -depth / 2);

    g = { pic, frame, zFront: depth / 2 + look.bevel };
    geoCache.set(key, g);
    return g;
  };

  const loader = new THREE.TextureLoader();

  const tiles = songs.map((song, i) => {
    const g = new THREE.Group();
    g.userData.index = i;

    const frame = new THREE.Mesh(geometryFor(readLook()).frame, frameStd);
    const picMat = new THREE.MeshBasicMaterial({ color: 0xdfe6ee });
    const pic = new THREE.Mesh(geometryFor(readLook()).pic, picMat);
    const overlay = new THREE.Mesh(pic.geometry, glossMat);
    const hard = new THREE.Mesh(frame.geometry, hardMat);
    hard.position.set(0.16, -0.16, -0.05);
    const glowMat = new THREE.MeshBasicMaterial({
      map: glowTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0
    });
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(S * 2.5, S * 2.5), glowMat);
    glow.position.z = -0.2;
    glow.userData.noPick = true; // el halo no cuenta como "tocar el disco"
    g.add(glow, hard, frame, pic, overlay);
    world.add(g);

    const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false });
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(S * 1.9, S * 1.9), shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    world.add(shadow);

    const tile = { g, frame, pic, overlay, hard, picMat, glowMat, shadow, shadowMat, loaded: false };

    if (song.cover) {
      loader.load(song.cover, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        const img = tex.image as HTMLImageElement;
        const a = img.width / img.height;
        tex.repeat.set(a > 1 ? 1 / a : 1, a < 1 ? a : 1);
        tex.offset.set((1 - tex.repeat.x) / 2, (1 - tex.repeat.y) / 2);
        picMat.map = tex;
        tile.loaded = true;
        picMat.color.copy(look.tint);
        picMat.needsUpdate = true;
      });
    }
    return tile;
  });

  // ───────── Estilo activo ─────────
  let look = readLook();
  let pop = 0; // pequeño "rebote" al cambiar de estilo

  const applyLook = (animate = true) => {
    look = readLook();
    const geo = geometryFor(look);
    const frameMat = look.basicFrame ? frameBasic : frameStd;
    frameMat.color.copy(look.frame);

    tiles.forEach((t) => {
      t.frame.geometry = geo.frame;
      t.frame.material = frameMat;
      t.hard.geometry = geo.frame;
      t.hard.visible = look.hardShadow;
      t.pic.geometry = geo.pic;
      t.overlay.geometry = geo.pic;
      t.pic.position.z = geo.zFront + 0.002;
      t.overlay.position.z = geo.zFront + 0.004;
      t.overlay.visible = look.overlay !== 'none';
      t.overlay.material = look.overlay === 'scan' ? scanMat : glossMat;
      if (t.loaded) t.picMat.color.copy(look.tint);
      t.glowMat.color.copy(look.glowColor);
      t.shadowMat.color.copy(look.floorColor);
      t.shadow.visible = look.floor > 0;
    });

    glossMat.opacity = look.overlay === 'gloss' ? look.overlayOpacity : 0;
    scanMat.opacity = look.overlay === 'scan' ? look.overlayOpacity : 0;
    if (animate) pop = 1;
  };
  applyLook(false);

  new MutationObserver(() => applyLook()).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  });

  // ───────── Estado y controles ─────────
  let sel = 0;
  let pos = 0;
  let visible = false;
  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };

  const isPlaying = (i: number) => songs[i].row.classList.contains('is-playing');
  const stopAll = () => songs.forEach((s) => s.row.classList.contains('is-playing') && s.btn?.click());

  const select = (i: number) => {
    const n = Math.min(songs.length - 1, Math.max(0, i));
    if (n === sel) return;
    stopAll();
    sel = n;
    syncStatic();
  };

  const toggle = () => songs[sel].btn?.click();

  function syncStatic() {
    ui.title.textContent = songs[sel].title;
    ui.artist.textContent = songs[sel].artist;
    ui.count.textContent = `${sel + 1} / ${songs.length}`;
    ui.prev.disabled = sel === 0;
    ui.next.disabled = sel === songs.length - 1;
    ui.play.disabled = !songs[sel].btn || songs[sel].btn!.disabled;
  }
  syncStatic();

  ui.prev.addEventListener('click', () => select(sel - 1));
  ui.next.addEventListener('click', () => select(sel + 1));
  ui.play.addEventListener('click', toggle);

  canvas.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); select(sel - 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); select(sel + 1); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
  });

  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const pick = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(tiles.map((t) => t.g), true).find((h) => h.object.visible && !h.object.userData.noPick);
    return hit ? (hit.object.parent!.userData.index as number) : -1;
  };

  let downX: number | null = null;
  let swiped = false;
  let moved = 0;

  canvas.addEventListener('pointerdown', (e) => {
    downX = e.clientX;
    swiped = false;
    moved = 0;
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    ptr.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
    ptr.ty = ((e.clientY - r.top) / r.height) * 2 - 1;

    if (downX !== null) {
      const dx = e.clientX - downX;
      moved = Math.max(moved, Math.abs(dx));
      if (!swiped && Math.abs(dx) > 36) {
        swiped = true;
        select(dx < 0 ? sel + 1 : sel - 1);
      }
    } else {
      canvas.style.cursor = pick(e) >= 0 ? 'pointer' : 'default';
    }
  });

  canvas.addEventListener('pointerup', (e) => {
    if (downX !== null && !swiped && moved < 6) {
      const i = pick(e);
      if (i === sel) toggle();
      else if (i >= 0) select(i);
    }
    downX = null;
  });

  canvas.addEventListener('pointerleave', () => { ptr.tx = 0; ptr.ty = 0; });

  // ───────── Tamaño y visibilidad ─────────
  const stage = canvas.parentElement as HTMLElement;
  const resize = () => {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const need = 5.9;
    const dist = Math.max(6.7, need / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect));
    camera.position.set(0, 0.3, dist);
    camera.lookAt(0, -0.22, 0);
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(stage);
  resize();

  new IntersectionObserver((entries) => {
    visible = entries.some((e) => e.isIntersecting);
  }).observe(box);

  // ───────── Bucle ─────────
  let last = performance.now();
  let shownProg = -1;
  let shownTime = '';
  let shownPlaying: boolean | null = null;

  const frame = (now: number) => {
    requestAnimationFrame(frame);
    if (!visible || document.hidden) { last = now; return; }

    const t = now / 1000;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;

    pos += (sel - pos) * (1 - Math.exp(-dt * 7));
    ptr.x += (ptr.tx - ptr.x) * (1 - Math.exp(-dt * 4));
    ptr.y += (ptr.ty - ptr.y) * (1 - Math.exp(-dt * 4));
    pop = Math.max(0, pop - dt * 2.2);
    world.rotation.y = ptr.x * 0.1;
    world.rotation.x = ptr.y * 0.05;

    tiles.forEach((tile, i) => {
      const r = i - pos;
      const ang = r * STEP;
      const focus = Math.max(0, 1 - Math.abs(r));
      const playing = isPlaying(i);
      const bob = Math.sin(t * 1.3 + i * 1.9) * 0.07;
      const beat = playing ? 1 + Math.sin(t * 6) * 0.02 : 1;
      const bounce = 1 + Math.sin(pop * Math.PI) * 0.07;

      tile.g.position.set(Math.sin(ang) * R, bob + focus * 0.12, Math.cos(ang) * R - R + focus * 0.45);
      tile.g.rotation.y = -ang * 0.9 + Math.sin(t * 0.9 + i) * 0.05 * focus;
      tile.g.rotation.x = Math.sin(t * 0.7 + i * 2) * 0.03;
      tile.g.scale.setScalar((0.8 + 0.5 * focus * focus) * beat * bounce);

      const glowTarget = playing ? Math.max(look.glow, 0.5) * (0.85 + Math.sin(t * 5) * 0.15) : look.glow * focus;
      tile.glowMat.opacity += (glowTarget - tile.glowMat.opacity) * (1 - Math.exp(-dt * 8));

      tile.shadow.position.set(tile.g.position.x, FLOOR, tile.g.position.z);
      const lift = 1 - Math.min(0.35, (bob + focus * 0.12) * 0.8);
      tile.shadow.scale.setScalar((0.75 + focus * 0.35) * lift);
      tile.shadowMat.opacity = (0.55 + focus * 0.35) * look.floor;
    });

    // Estado del reproductor (lo calcula MoreAbout.astro sobre la fila)
    const row = songs[sel].row;
    const playing = row.classList.contains('is-playing');
    const failed = row.classList.contains('is-error');
    const p = Math.round((parseFloat(row.style.getPropertyValue('--p')) || 0) * 10) / 10;
    const time = failed
      ? 'No se encontró el audio'
      : row.querySelector('.song-time')?.textContent?.trim() || (songs[sel].btn?.disabled ? 'Sin audio' : 'Toca para escuchar');

    if (playing !== shownPlaying) {
      shownPlaying = playing;
      box.dataset.playing = String(playing);
      ui.play.setAttribute('aria-label', playing ? 'Pausar' : 'Reproducir');
    }
    if (p !== shownProg) { shownProg = p; ui.prog.style.width = `${p}%`; }
    if (time !== shownTime) { shownTime = time; ui.time.textContent = time; }

    renderer.render(scene, camera);
  };
  requestAnimationFrame(frame);
}
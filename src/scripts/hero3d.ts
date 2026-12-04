
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface Theme {
  id: string;
  name: string;
  color: string;
}

interface Segment {
  pivot: THREE.Group;
  petal: THREE.Mesh;
  angle: number;
  theme: number;
  index: number;
}

const TOTAL_PETALS = 30;
const CAMERA_DISTANCE = 15;

const INITIAL_ROTATION_SPEED = 0.003;
const ROTATION_DAMPING = 0.95;

export function initHero3D(stage: HTMLElement): () => void {
  const canvas = stage.querySelector<HTMLCanvasElement>('canvas');

  const labelNumber = stage.querySelector<HTMLElement>('.label-number');
  const labelName = stage.querySelector<HTMLElement>('.label-name');
  const labelAction = stage.querySelector<HTMLElement>('.label-action');

  if (!canvas || !labelNumber || !labelName || !labelAction) {
    console.error('Hero3D: No se encontraron los elementos necesarios.');
    return () => {};
  }

  let themes: Theme[];

  try {
    themes = JSON.parse(stage.dataset.themes || '[]') as Theme[];
  } catch (error) {
    console.error('Hero3D: No se pudieron cargar los temas.', error);
    return () => {};
  }

  if (
    themes.length === 0 ||
    themes.length > TOTAL_PETALS ||
    TOTAL_PETALS % themes.length !== 0
  ) {
    console.error('Hero3D: Configuración de temas no válida.');
    return () => {};
  }

  let renderer: THREE.WebGLRenderer;

  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch (error) {
    console.error('Hero3D: No se pudo crear WebGL.', error);
    return () => {};
  }

  // --------------------------------------------------
  // ESTADO
  // --------------------------------------------------

  let current = 0;
  let hover = -1;
  let keyboardIndex = 0;

  let targetX = 0;
  let targetY = 0;

  let rotationVelocity = 0;

  let isVisible = true;
  let isDestroyed = false;

  let reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const abortController = new AbortController();
  const { signal } = abortController;

  // --------------------------------------------------
  // RENDERER
  // --------------------------------------------------

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio || 1, 1.75)
  );

  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;

  const scene = new THREE.Scene();

  // --------------------------------------------------
  // ENTORNO E ILUMINACIÓN
  // --------------------------------------------------

  const pmrem = new THREE.PMREMGenerator(renderer);

  const roomEnvironment = new RoomEnvironment();

  const environmentTarget = pmrem.fromScene(
    roomEnvironment,
    0.04
  );

  scene.environment = environmentTarget.texture;

  // --------------------------------------------------
  // CÁMARA
  // --------------------------------------------------

  const camera = new THREE.PerspectiveCamera(
    32,
    1,
    0.1,
    80
  );

  camera.position.z = CAMERA_DISTANCE;

  // --------------------------------------------------
  // GRUPOS DE ROTACIÓN
  // --------------------------------------------------

  const tilt = new THREE.Group();
  const spin = new THREE.Group();

  tilt.add(spin);
  scene.add(tilt);

  // --------------------------------------------------
  // MATERIALES
  // --------------------------------------------------

  const materials: THREE.MeshStandardMaterial[] = themes.map(
    (theme) =>
      new THREE.MeshStandardMaterial({
        color: theme.color,
        metalness: 0.75,
        roughness: 0.25,
        emissive: theme.color,
        emissiveIntensity: 0,
      })
  );

  // --------------------------------------------------
  // GEOMETRÍA
  // --------------------------------------------------

  const geometry = new THREE.SphereGeometry(
    1,
    40,
    24
  );

  const petals: THREE.Mesh[] = [];
  const segments: Segment[] = [];

  const petalsPerTheme = TOTAL_PETALS / themes.length;

  // --------------------------------------------------
  // CONSTRUCCIÓN DE LA ESPIRAL
  // --------------------------------------------------

  for (let i = 0; i < TOTAL_PETALS; i++) {
    const angle = (i / TOTAL_PETALS) * Math.PI * 2;

    const themeIndex = Math.floor(i / petalsPerTheme);
    const localIndex = i % petalsPerTheme;

    const pivot = new THREE.Group();

    pivot.position.set(
      Math.cos(angle) * 2.2,
      Math.sin(angle) * 2.2,
      0
    );

    pivot.rotation.z = angle;

    const petal = new THREE.Mesh(
      geometry,
      materials[themeIndex]
    );

    petal.rotation.x = 0.95;

    petal.scale.set(
      0.62,
      0.07,
      0.95
    );

    petal.userData.theme = themeIndex;

    pivot.add(petal);
    spin.add(pivot);

    petals.push(petal);

    segments.push({
      pivot,
      petal,
      angle,
      theme: themeIndex,
      index: localIndex,
    });
  }

  // --------------------------------------------------
  // RAYCASTING
  // --------------------------------------------------

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  function getThemeAtPointer(event: PointerEvent): number {
    const rect = canvas.getBoundingClientRect();

    if (!rect.width || !rect.height) {
      return -1;
    }

    pointer.set(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1
    );

    targetX = pointer.x;
    targetY = pointer.y;

    raycaster.setFromCamera(pointer, camera);

    const intersections = raycaster.intersectObjects(
      petals,
      false
    );

    if (intersections.length === 0) {
      return -1;
    }

    return intersections[0].object.userData.theme as number;
  }

  // --------------------------------------------------
  // ACTUALIZACIÓN DE ETIQUETAS
  // --------------------------------------------------

  function updateLabel(index: number, selected = false): void {
    const theme = themes[index];

    if (!theme) return;

    labelNumber.textContent = String(index + 1).padStart(2, '0');

    labelName.textContent = theme.name;
    labelName.style.color = theme.color;

    labelAction.textContent = selected
      ? 'ESTILO ACTUAL'
      : 'CLIC PARA SELECCIONAR';

    canvas.setAttribute(
      'aria-label',
      `Tema ${index + 1} de ${themes.length}: ${theme.name}. Utiliza las flechas para explorar y Enter o Espacio para seleccionar.`
    );
  }

  // --------------------------------------------------
  // SELECCIÓN DE TEMAS
  // --------------------------------------------------

  function applyTheme(index: number): void {
    if (index < 0 || index >= themes.length) return;

    current = index;
    keyboardIndex = index;

    document.documentElement.dataset.theme = themes[index].id;

    updateLabel(index, true);

    stage.dispatchEvent(
      new CustomEvent('themechange', {
        detail: {
          index,
          theme: themes[index].id,
        },
      })
    );
  }

  function previewTheme(index: number): void {
    if (index < -1 || index >= themes.length) return;
    if (index === hover) return;

    hover = index;

    if (index >= 0) {
      updateLabel(index, false);
      canvas.style.cursor = 'pointer';
    } else {
      updateLabel(current, true);
      canvas.style.cursor = 'grab';
    }

    // Con movimiento reducido no necesitamos una animación continua.
    if (reducedMotion) {
      renderStatic();
    }
  }

  // --------------------------------------------------
  // ILUMINACIÓN Y MOVIMIENTO
  // --------------------------------------------------

  function updateScene(smooth: boolean): void {
    const factor = smooth ? 0.045 : 1;

    tilt.rotation.x +=
      (0.55 - targetY * 0.25 - tilt.rotation.x) * factor;

    tilt.rotation.y +=
      (targetX * 0.35 - tilt.rotation.y) * factor;

    // Iluminación de los cinco estilos.
    materials.forEach((material, index) => {
      const targetIntensity =
        index === hover ? 0.85 :
        index === current ? 0.5 :
        0.02;

      if (smooth) {
        material.emissiveIntensity +=
          (targetIntensity - material.emissiveIntensity) * 0.09;
      } else {
        material.emissiveIntensity = targetIntensity;
      }
    });

    // Separación física de los pétalos.
    segments.forEach((segment) => {
      const isHovered = segment.theme === hover;
      const isCurrent = segment.theme === current;

      const targetRadius = isHovered
        ? 3.05
        : isCurrent
          ? 2.28
          : 2.15;

      const fan = isHovered
        ? (segment.index - (petalsPerTheme - 1) / 2) * 0.15
        : 0;

      const x =
        Math.cos(segment.angle) * targetRadius -
        Math.sin(segment.angle) * fan;

      const y =
        Math.sin(segment.angle) * targetRadius +
        Math.cos(segment.angle) * fan;

      const z = isHovered
        ? (segment.index - (petalsPerTheme - 1) / 2) * 0.055
        : 0;

      if (smooth) {
        segment.pivot.position.x +=
          (x - segment.pivot.position.x) * 0.095;

        segment.pivot.position.y +=
          (y - segment.pivot.position.y) * 0.095;

        segment.pivot.position.z +=
          (z - segment.pivot.position.z) * 0.095;
      } else {
        segment.pivot.position.set(x, y, z);
      }

      const targetScale = isHovered
        ? 1.22
        : isCurrent
          ? 1.08
          : 1;

      if (smooth) {
        const scale = segment.petal.scale.x / 0.62;

        const nextScale =
          scale + (targetScale - scale) * 0.12;

        segment.petal.scale.set(
          0.62 * nextScale,
          0.07 * nextScale,
          0.95 * nextScale
        );
      } else {
        segment.petal.scale.set(
          0.62 * targetScale,
          0.07 * targetScale,
          0.95 * targetScale
        );
      }
    });
  }

  // --------------------------------------------------
  // RENDERIZADO ESTÁTICO
  // --------------------------------------------------

  function renderStatic(): void {
    if (isDestroyed || !isVisible) return;

    updateScene(false);
    renderer.render(scene, camera);
  }

  // --------------------------------------------------
  // ANIMACIÓN PRINCIPAL
  // --------------------------------------------------

  function animate(): void {
    if (isDestroyed || !isVisible || reducedMotion) return;

    spin.rotation.z +=
      INITIAL_ROTATION_SPEED + rotationVelocity;

    rotationVelocity *= ROTATION_DAMPING;

    if (Math.abs(rotationVelocity) < 0.0001) {
      rotationVelocity = 0;
    }

    updateScene(true);

    renderer.render(scene, camera);
  }

  // --------------------------------------------------
  // CONTROL DEL BUCLE DE ANIMACIÓN
  // --------------------------------------------------

  function updateAnimationState(): void {
    if (isDestroyed) return;

    if (!isVisible || reducedMotion) {
      renderer.setAnimationLoop(null);
      renderStatic();
      return;
    }

    renderer.setAnimationLoop(animate);
  }

  // --------------------------------------------------
  // EVENTOS DEL MOUSE
  // --------------------------------------------------

  canvas.addEventListener(
    'pointermove',
    (event) => {
      const index = getThemeAtPointer(event);

      previewTheme(index);
    },
    { signal, passive: true }
  );

  canvas.addEventListener(
    'pointerleave',
    () => {
      previewTheme(-1);

      targetX = 0;
      targetY = 0;

      if (reducedMotion) {
        renderStatic();
      }
    },
    { signal }
  );

  canvas.addEventListener(
    'click',
    (event) => {
      if (event.pointerType === 'touch') {
        return;
      }

      const index = getThemeAtPointer(event);

      if (index >= 0) {
        applyTheme(index);

        previewTheme(-1);

        rotationVelocity = 0.13;
      }
    },
    { signal }
  );

  // --------------------------------------------------
  // NAVEGACIÓN POR TECLADO
  // --------------------------------------------------

  canvas.addEventListener(
    'keydown',
    (event) => {
      if (
        event.key === 'ArrowRight' ||
        event.key === 'ArrowDown'
      ) {
        event.preventDefault();

        keyboardIndex =
          (keyboardIndex + 1) % themes.length;

        previewTheme(keyboardIndex);
      }

      if (
        event.key === 'ArrowLeft' ||
        event.key === 'ArrowUp'
      ) {
        event.preventDefault();

        keyboardIndex =
          (keyboardIndex - 1 + themes.length) % themes.length;

        previewTheme(keyboardIndex);
      }

      if (
        event.key === 'Enter' ||
        event.key === ' '
      ) {
        event.preventDefault();

        if (hover >= 0) {
          applyTheme(hover);
          previewTheme(-1);

          rotationVelocity = 0.13;
        }
      }

      if (event.key === 'Escape') {
        previewTheme(-1);
      }
    },
    { signal }
  );

  // --------------------------------------------------
  // CAMBIO DE TEMA
  // --------------------------------------------------

  stage.addEventListener(
    'themechange',
    () => {
      rotationVelocity = 0.1;

      if (reducedMotion) {
        renderStatic();
      }
    },
    { signal }
  );

  // --------------------------------------------------
  // REDIMENSIONAMIENTO
  // --------------------------------------------------

  const resize = (): void => {
    if (isDestroyed) return;

    const width = stage.clientWidth;
    const height = stage.clientHeight;

    if (width <= 0 || height <= 0) return;

    renderer.setSize(width, height, false);

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    if (reducedMotion || !isVisible) {
      renderStatic();
    }
  };

  const resizeObserver = new ResizeObserver(resize);

  resizeObserver.observe(stage);

  // --------------------------------------------------
  // VISIBILIDAD DEL HERO
  // --------------------------------------------------

  const visibilityObserver = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];

      if (!entry) return;

      isVisible = entry.isIntersecting;

      updateAnimationState();
    },
    {
      threshold: 0.01,
    }
  );

  visibilityObserver.observe(stage);

  // --------------------------------------------------
  // PREFERENCIAS DE MOVIMIENTO
  // --------------------------------------------------

  const motionQuery = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  );

  const handleMotionChange = (event: MediaQueryListEvent): void => {
    reducedMotion = event.matches;

    updateAnimationState();
  };

  motionQuery.addEventListener(
    'change',
    handleMotionChange,
    { signal }
  );

  // --------------------------------------------------
  // INICIALIZACIÓN
  // --------------------------------------------------

  applyTheme(0);

  resize();

  renderStatic();

  updateAnimationState();

  // --------------------------------------------------
  // LIMPIEZA DE RECURSOS
  // --------------------------------------------------

  return function cleanup(): void {
    if (isDestroyed) return;

    isDestroyed = true;

    // Detener animaciones.
    renderer.setAnimationLoop(null);

    // Eliminar eventos.
    abortController.abort();

    // Detener observadores.
    resizeObserver.disconnect();
    visibilityObserver.disconnect();

    // Liberar geometría compartida.
    geometry.dispose();

    // Liberar materiales.
    materials.forEach((material) => {
      material.dispose();
    });

    // Liberar entorno HDR generado.
    environmentTarget.dispose();

    // Liberar generador PMREM.
    pmrem.dispose();

    // Liberar entorno temporal.
    roomEnvironment.dispose();

    // Liberar renderer y contexto WebGL.
    renderer.dispose();
  };
}

import {
  AmbientLight, CanvasTexture, DirectionalLight, Mesh, MeshPhysicalMaterial,
  OrthographicCamera, PMREMGenerator, Scene, SphereGeometry, SRGBColorSpace, WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const UNIT = 100; // pixels per world unit
const GRAVITY = -16;
const STEP = 1 / 120;

const loadImage = (src) =>
  new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = src;
  });

const isDark = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 < 140;
};

// The half of the map that faces the camera is its left half, so the label sits
// there, centred on (256, 256).
async function makeTexture(product) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = product.ball;
  ctx.fillRect(0, 0, 1024, 512);
  const image = product.mascot && (await loadImage(product.mascot.src));
  for (const x of [256, 768]) {
    if (image) {
      const box = product.slug === "bayad" ? 380 : product.slug === "bantay" ? 250 : 290;
      const scale = box / Math.max(image.naturalWidth || 1, image.naturalHeight || 1);
      const w = (image.naturalWidth || 1) * scale;
      const h = (image.naturalHeight || 1) * scale;
      ctx.drawImage(image, x - w / 2, 256 - h / 2, w, h);
    } else {
      const words = product.name.split(" ");
      ctx.fillStyle = isDark(product.ball) ? "#ffffff" : "#1b1b1b";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      let size = 96;
      do {
        size -= 4;
        ctx.font = `800 ${size}px "Inter Tight", sans-serif`;
      } while (Math.max(...words.map((word) => ctx.measureText(word).width)) > 285);
      words.forEach((word, i) => ctx.fillText(word, x, 256 + (i - (words.length - 1) / 2) * size));
    }
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

// A 2D pile of balls drawn as glossy spheres. Returns a cleanup function.
export async function createToyBox({ canvas, products, still, onHover, onOpen }) {
  await document.fonts?.load('800 60px "Inter Tight"').catch(() => {});
  const textures = await Promise.all(products.map(makeTexture));

  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = environment;
  const ambient = new AmbientLight("#ffffff");
  scene.add(ambient);
  const sun = new DirectionalLight("#ffffff");
  sun.position.set(-3, 6, 8);
  scene.add(sun);
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 50);
  camera.position.z = 20;

  const geometry = new SphereGeometry(1, 48, 32);
  let W = 1;
  let H = 1;
  let visible = true;
  let frame = 0;
  let last = 0;
  let debt = 0;
  let calm = 0;
  const pointer = { x: 99, y: 99, vx: 0, vy: 0, active: false, time: 0 };
  let held = null;
  let down = null;

  const balls = products.map((product, i) => {
    const material = new MeshPhysicalMaterial({ map: textures[i], clearcoat: 1 });
    const mesh = new Mesh(geometry, material);
    scene.add(mesh);
    return { product, mesh, r: 1, x: 0, y: 0, vx: 0, vy: 0, a: 0, spin: 0 };
  });

  // On a light page the same shine reads as glare over the pictures and names,
  // so the balls turn softer and more matte there.
  const systemLight = window.matchMedia("(prefers-color-scheme: light)");
  const relight = () => {
    const theme = document.documentElement.dataset.theme;
    const light = theme ? theme === "light" : systemLight.matches;
    scene.environmentIntensity = light ? 0.2 : 0.5;
    ambient.intensity = light ? 1.7 : 1;
    sun.intensity = light ? 0.9 : 1.3;
    balls.forEach(({ mesh: { material } }) => {
      material.roughness = light ? 0.85 : 0.5;
      material.clearcoat = light ? 0.25 : 0.8;
      material.clearcoatRoughness = light ? 0.45 : 0.2;
    });
    if (W > 1) wake();
  };

  const resize = () => {
    const box = canvas.parentElement.getBoundingClientRect();
    const first = W === 1;
    const oldW = W;
    W = box.width / UNIT;
    H = box.height / UNIT;
    renderer.setSize(box.width, box.height, false);
    Object.assign(camera, { left: -W / 2, right: W / 2, top: H / 2, bottom: -H / 2 });
    camera.updateProjectionMatrix();
    const big = Math.min(0.86, Math.max(0.4, W * 0.062));
    balls.forEach((ball, i) => {
      ball.r = ball.product.tier === 1 ? big : big * 0.72;
      ball.mesh.scale.setScalar(ball.r);
      if (first) {
        ball.x = (((i * 0.618) % 1) - 0.5) * (W - 2 * ball.r);
        ball.y = H / 2 + 1 + i * 0.9;
        ball.vx = (i % 2 ? 1 : -1) * 1.2;
        ball.a = (i % 5) - 2;
      } else ball.x *= W / oldW;
    });
    wake();
  };

  const step = (dt) => {
    for (const ball of balls) {
      if (ball === held) {
        ball.vx = (pointer.x - ball.x) * 14;
        ball.vy = (pointer.y - ball.y) * 14;
      } else ball.vy += GRAVITY * dt;
      ball.vx *= 1 - 0.35 * dt;
      ball.x += ball.vx * dt;
      ball.y += ball.vy * dt;
      const side = W / 2 - ball.r;
      const floor = -H / 2 + ball.r;
      if (Math.abs(ball.x) > side) {
        ball.x = Math.sign(ball.x) * side;
        ball.vx *= -0.5;
      }
      if (ball.y < floor) {
        ball.y = floor;
        ball.vy = Math.abs(ball.vy) < 0.7 ? 0 : -ball.vy * 0.45;
        ball.vx *= 1 - 1.6 * dt;
        ball.spin += (-ball.vx / ball.r - ball.spin) * Math.min(1, 12 * dt);
      }
      // Each ball is a little bottom-heavy, so its picture ends up the right way round.
      ball.spin += (-Math.sin(ball.a) * 9 - ball.spin * 1.8) * dt;
      ball.a += ball.spin * dt;
      if (pointer.active && !held) {
        const dx = ball.x - pointer.x;
        const dy = ball.y - pointer.y;
        const gap = Math.hypot(dx, dy) || 0.01;
        const speed = Math.hypot(pointer.vx, pointer.vy);
        if (gap < ball.r + 0.25 && speed > 1.5) {
          const push = Math.min(speed, 14) * 5 * dt;
          ball.vx += (dx / gap) * push + pointer.vx * dt * 2;
          ball.vy += (dy / gap) * push + Math.max(0, pointer.vy) * dt * 2;
        }
      }
    }
    for (let pass = 0; pass < 3; pass++) {
      for (let i = 0; i < balls.length; i++) {
        for (let j = i + 1; j < balls.length; j++) {
          const p = balls[i];
          const q = balls[j];
          const dx = q.x - p.x;
          const dy = q.y - p.y;
          const gap = Math.hypot(dx, dy) || 0.01;
          const overlap = p.r + q.r - gap;
          if (overlap <= 0) continue;
          const nx = dx / gap;
          const ny = dy / gap;
          const mp = p.r ** 2;
          const mq = q.r ** 2;
          const total = mp + mq;
          p.x -= nx * overlap * (mq / total) * 0.8;
          p.y -= ny * overlap * (mq / total) * 0.8;
          q.x += nx * overlap * (mp / total) * 0.8;
          q.y += ny * overlap * (mp / total) * 0.8;
          const closing = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
          if (closing < 0) {
            const bounce = closing < -0.8 ? 1.35 : 1;
            p.vx += nx * closing * bounce * (mq / total);
            p.vy += ny * closing * bounce * (mq / total);
            q.vx -= nx * closing * bounce * (mp / total);
            q.vy -= ny * closing * bounce * (mp / total);
          }
        }
      }
    }
  };

  const draw = () => {
    for (const { mesh, x, y, a } of balls) {
      mesh.position.set(x, y, 0);
      const look = still ? 0 : 0.35;
      const tx = pointer.active ? Math.max(-1, Math.min(1, (pointer.x - x) / 5)) * look : 0;
      const ty = pointer.active ? Math.max(-1, Math.min(1, (pointer.y - y) / 5)) * look : 0;
      mesh.rotation.y += (tx - mesh.rotation.y) * 0.12;
      mesh.rotation.x += (-ty - mesh.rotation.x) * 0.12;
      mesh.rotation.z = a;
    }
    renderer.render(scene, camera);
  };

  const tick = (now) => {
    frame = 0;
    debt = Math.min(0.05, debt + (last ? (now - last) / 1000 : STEP));
    last = now;
    while (debt >= STEP) {
      step(STEP);
      debt -= STEP;
    }
    pointer.vx *= 0.85;
    pointer.vy *= 0.85;
    draw();
    const moving = held || balls.some((b) => Math.hypot(b.vx, b.vy) > 0.12 || Math.abs(b.spin) > 0.04);
    calm = moving ? 0 : calm + 1;
    // Stops drawing once everything has settled, to save battery.
    if (visible && calm < 50) frame = requestAnimationFrame(tick);
    else last = 0;
  };
  const wake = () => {
    calm = 0;
    if (still) {
      for (let i = 0; i < 1500; i++) step(STEP);
      draw();
    } else if (visible && !frame) frame = requestAnimationFrame(tick);
  };

  const locate = (event) => {
    const box = canvas.getBoundingClientRect();
    return { x: (event.clientX - box.left) / UNIT - W / 2, y: H / 2 - (event.clientY - box.top) / UNIT };
  };
  const ballAt = ({ x, y }) => balls.find((ball) => Math.hypot(ball.x - x, ball.y - y) < ball.r);
  const onMove = (event) => {
    const spot = locate(event);
    const dt = Math.max(0.008, (event.timeStamp - pointer.time) / 1000);
    if (pointer.active && dt < 0.2) {
      pointer.vx = (spot.x - pointer.x) / dt;
      pointer.vy = (spot.y - pointer.y) / dt;
    }
    Object.assign(pointer, spot, { active: true, time: event.timeStamp });
    if (down && Math.hypot(event.clientX - down.x, event.clientY - down.y) > 8) down.moved = true;
    const over = held || ballAt(spot);
    canvas.style.cursor = held ? "grabbing" : over ? "pointer" : "";
    onHover(over ? { name: over.product.name, x: (over.x + W / 2) * UNIT, y: (H / 2 - over.y - over.r) * UNIT } : null);
    if (!still) wake();
  };
  const onDown = (event) => {
    if (event.button) return;
    const spot = locate(event);
    Object.assign(pointer, spot, { active: true, time: event.timeStamp });
    const ball = ballAt(spot);
    down = { x: event.clientX, y: event.clientY, ball, moved: false };
    if (ball && !still && event.pointerType === "mouse") {
      held = ball;
      canvas.setPointerCapture(event.pointerId);
      wake();
    }
  };
  const release = () => {
    held = null;
    down = null;
    canvas.style.cursor = "";
  };
  const onUp = () => {
    const tapped = down && !down.moved && down.ball;
    release();
    if (tapped) onOpen(tapped.product);
  };
  const onLeave = () => {
    if (held) return;
    pointer.active = false;
    onHover(null);
  };
  // A double click on empty space tosses everything into the air.
  const onDouble = (event) => {
    if (still || ballAt(locate(event))) return;
    balls.forEach((ball, i) => {
      ball.vy = 7 + (i % 4) * 1.4;
      ball.vx = ((i * 7) % 9) - 4;
      ball.spin = ((i * 5) % 11) - 5;
    });
    wake();
  };

  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", release);
  canvas.addEventListener("pointerleave", onLeave);
  canvas.addEventListener("dblclick", onDouble);
  relight();
  const themes = new MutationObserver(relight);
  themes.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  systemLight.addEventListener("change", relight);
  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas.parentElement);
  const views = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && W > 1) wake();
  });
  views.observe(canvas);

  return () => {
    cancelAnimationFrame(frame);
    visible = false;
    themes.disconnect();
    systemLight.removeEventListener("change", relight);
    sizes.disconnect();
    views.disconnect();
    canvas.removeEventListener("pointermove", onMove);
    canvas.removeEventListener("pointerdown", onDown);
    canvas.removeEventListener("pointerup", onUp);
    canvas.removeEventListener("pointercancel", release);
    canvas.removeEventListener("pointerleave", onLeave);
    canvas.removeEventListener("dblclick", onDouble);
    balls.forEach(({ mesh }) => mesh.material.dispose());
    textures.forEach((texture) => texture.dispose());
    geometry.dispose();
    environment.dispose();
    pmrem.dispose();
    renderer.dispose();
  };
}

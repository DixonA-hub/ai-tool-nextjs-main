"use client";

import { useEffect, useRef } from "react";
import type * as Three from "three";
import type { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import type { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const CDN = "https://cdn.jsdelivr.net/npm/";
const media = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/";
const image = (name: string, width: number) =>
  `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(media + name)}&w=${width}&q=85`;
const loopURL = `${media}hf_20261204_052837_d9e45929-36e7-4080-b7ae-1d6e0b3612fc.mp4`;
const diveURL = `${media}hf_20261204_052900_326755b7-0208-470f-a280-cf6feb400b92.mp4`;
const returnURL = "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/84e0f229-61cf-4457-a722-5f6e53f55f9d.mp4";
const posterURL = image("hf_20261204_052643_7d69d62b-d00e-4d3d-b505-11c8a6880ff8.png", 1920);
const crtURL = image("hf_20261204_052834_0c2266d6-ecd0-4214-9c0f-962ee0a75f91.png", 1920);
const sheetURL = image("hf_20261204_052646_70e44779-a76d-4d71-8b3b-22a0ff0cc17d.png", 2048);
const fontURL = "https://fonts.gstatic.com/s/sometypemono/v4/70lVu745KGk_R3uxyq0WrROhKpShQQ.woff2";
const modelURL = "https://cdn.jsdelivr.net/gh/MahumSamar/crt-dive-studio-model@v1/pc.glb";
const githubURL = "https://github.com/DixonA-hub";
const linkedInURL = process.env.NEXT_PUBLIC_PORTFOLIO_LINKEDIN || "https://www.linkedin.com/search/results/people/?keywords=Angela%20Dixon";
const email = process.env.NEXT_PUBLIC_PORTFOLIO_EMAIL;

const offers = [
  { word: "CODE", copy: ["JAVASCRIPT / TYPESCRIPT / REACT", "TURNING IDEAS INTO USEFUL APPLICATIONS."] },
  { word: "WEB", copy: ["HTML5 / CSS3 / ACCESSIBLE INTERFACES", "BUILDING FOR THE PEOPLE WHO USE THEM."] },
  { word: "SHIP", copy: ["NODE.JS / GIT / GITHUB / VS CODE", "CLEAN, THOUGHTFUL AND READY TO SHARE."] },
  { word: "GROW", copy: ["PROBLEM SOLVING / CURIOSITY / TEAMWORK", "A MISSION-FOCUSED MINDSET FOR WHAT'S NEXT."] },
];
const posters = [
  { title: "POCKET NOTEBOOK", tile: "bit", icon: "01", description: "A writing and publishing app that lets users create, organize, and share their own books and note collections.", tags: ["REACT", "JAVASCRIPT", "PWA"] },
  { title: "QUIZ GENERATOR", tile: "ram", icon: "02", description: "A dynamic quiz builder with instant grading, score tracking, and printable quizzes.", tags: ["REACT", "JAVASCRIPT", "HTML/CSS"] },
  { title: "LEARNING HUB", tile: "signal", icon: "03", description: "An interactive learning space for science, technology, and creative exploration.", tags: ["REACT", "NODE.JS", "FRONT END"] },
];
const marquee = ["JAVASCRIPT", "REACT", "HTML5", "CSS3", "NODE.JS", "GIT & GITHUB", "VS CODE", "PROBLEM SOLVING"];

type Values = Record<string, unknown>;
type Tween = { kill: () => void; totalProgress: (n: number) => void; timeScale: (n: number) => void; pause: () => void; play: () => void };
type Scroll = { kill: () => void; refresh: () => void; direction: number; create: (options: Values) => Scroll; update: () => void };
type GSAP = {
  to: (target: unknown, values: Values) => Tween;
  set: (target: unknown, values: Values) => Tween;
  fromTo: (target: unknown, from: Values, to: Values) => Tween;
  timeline: (values?: Values) => { to: (target: unknown, values: Values, position?: number) => void; kill: () => void };
  ticker: { add: (callback: (time: number, delta: number, frame: number, elapsed: number) => void) => void; remove: (callback: (time: number, delta: number, frame: number, elapsed: number) => void) => void; lagSmoothing: (n: number) => void };
  matchMedia: () => { add: (query: string, action: () => (() => void)) => void; revert: () => void };
  registerPlugin: (...plugins: unknown[]) => void;
};
type LenisInstance = { raf: (time: number) => void; stop: () => void; start: () => void; destroy: () => void; on: (name: string, callback: () => void) => void; scrollTo: (target: number | HTMLElement, options: Values) => void };
type FlickityInstance = { x: number; slides: { target: number }[]; selectedIndex: number; select: (index: number) => void; on: (name: string, callback: () => void) => void; destroy: () => void; resize: () => void };
type Runtime = typeof window & { gsap?: GSAP; ScrollTrigger?: Scroll; ScrambleTextPlugin?: unknown; Lenis?: new (options: Values) => LenisInstance; Flickity?: new (element: HTMLElement, options: Values) => FlickityInstance };

const clamp = (n: number, min = 0, max = 1) => Math.max(min, Math.min(max, n));
const smooth = (n: number) => { const x = clamp(n); return x * x * (3 - 2 * x); };
const ease = (x: number) => x < 0.5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2;
const loadScript = (src: string) => new Promise<void>((resolve, reject) => {
  const existing = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
  if (existing?.dataset.loaded) { resolve(); return; }
  if (existing) { existing.addEventListener("load", () => resolve(), { once: true }); existing.addEventListener("error", () => reject(new Error(`Could not load ${src}`)), { once: true }); return; }
  const script = document.createElement("script");
  script.src = src; script.defer = true;
  script.onload = () => { script.dataset.loaded = "true"; resolve(); };
  script.onerror = () => reject(new Error(`Could not load ${src}`));
  document.head.append(script);
});
const get = <T extends Element = HTMLElement>(root: ParentNode, selector: string) => root.querySelector<T>(selector)!;
const all = <T extends Element = HTMLElement>(root: ParentNode, selector: string) => Array.from(root.querySelectorAll<T>(selector));

function Arrow({ down = false }: { down?: boolean }) {
  return <svg className="ph-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d={down ? "M8 2v11M4 9l4 4 4-4" : "M2 8h11M9 4l4 4-4 4"} /></svg>;
}

function Face() {
  return <svg className="ph-face" viewBox="0 0 8 8" aria-hidden="true"><path fill="currentColor" d="M1 0h6v1h1v6H7v1H1V7H0V1h1zm0 1v6h6V1zm1 1h1v1H2zm3 0h1v1H5zM2 5h4v1H2z" /></svg>;
}

function Social({ type }: { type: "x" | "video" | "chat" }) {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">{type === "x" ? <path fill="currentColor" d="M18.9 2H22l-6.8 7.8L23 22h-6.3l-4.9-7.4L5.3 22H2l8.3-9.5L2 2h6.5l4.4 6.7L18.9 2zM17.8 20h1.7L7.5 4H5.7l12.1 16z" /> : type === "video" ? <><rect x="2" y="4" width="20" height="16" rx="4" stroke="currentColor" strokeWidth="1.7" /><path d="m10 8 6 4-6 4V8Z" fill="currentColor" /></> : <path d="M20 11.5a8 8 0 0 1-8 8c-1.3 0-2.5-.3-3.6-.8L4 20l1.3-4.3A8 8 0 1 1 20 11.5Z" stroke="currentColor" strokeWidth="1.7" />}</svg>;
}

function split(root: HTMLElement) {
  const splitNode = (node: Node): Node => {
    if (node.nodeType !== Node.TEXT_NODE) {
      if (node instanceof HTMLElement && node.dataset.decode === undefined && node.tagName !== "BR" && node.tagName !== "SVG") {
        Array.from(node.childNodes).forEach(child => { if (child.nodeType === Node.TEXT_NODE) node.replaceChild(splitNode(child), child); else splitNode(child); });
      }
      return node;
    }
    const fragment = document.createDocumentFragment();
    const text = node.textContent || "";
    text.split(/(\s+)/).forEach(part => {
      if (!part) return;
      if (/^\s+$/.test(part)) { fragment.append(document.createTextNode(part)); return; }
      const word = document.createElement("span"); word.className = "w";
      Array.from(part).forEach(char => { const letter = document.createElement("span"); letter.className = "c"; letter.dataset.o = char; letter.textContent = char; letter.style.opacity = "0"; word.append(letter); });
      fragment.append(word);
    });
    return fragment;
  };
  all<HTMLElement>(root, "[data-decode]").forEach(element => {
    if (element.dataset.split) return;
    element.dataset.split = "true";
    Array.from(element.childNodes).forEach(node => { if (node.nodeType === Node.TEXT_NODE) element.replaceChild(splitNode(node), node); else splitNode(node); });
  });
}

function decode(gsap: GSAP, element: HTMLElement, stagger = 0.0125, fast = false, immediate = false) {
  const chars = element.classList.contains("c") ? [element] : all<HTMLElement>(element, ".c");
  if (!chars.length) return;
  if (immediate) { gsap.set(chars, { opacity: 1 }); return; }
  chars.forEach(char => { char.textContent = char.dataset.o || ""; });
  gsap.to(chars, { duration: fast ? 0.15 : 0.3, stagger, scrambleText: { text: "{original}", speed: 0, chars: "01", tweenLength: false, revealDelay: fast ? 0.15 : 0.2 } });
  gsap.set(chars, { opacity: 1, stagger });
}

function setupComputer(canvas: HTMLCanvasElement, stage: HTMLElement, how: HTMLElement, gsap: GSAP) {
  let disposed = false, visible = true, frame = 0, last = 0, drawTime = 0, resizeObserver: ResizeObserver | undefined;
  let renderer: Three.WebGLRenderer | undefined, observer: IntersectionObserver | undefined, environment: Three.WebGLRenderTarget | undefined;
  const init = async () => {
    const [T, gltfModule, decoderModule, environmentModule] = await Promise.all([
      import("three"), import("three/examples/jsm/loaders/GLTFLoader.js"), import("three/examples/jsm/libs/meshopt_decoder.module.js"), import("three/examples/jsm/environments/RoomEnvironment.js"),
    ]) as [typeof Three, { GLTFLoader: typeof GLTFLoader }, { MeshoptDecoder: Parameters<GLTFLoader["setMeshoptDecoder"]>[0] }, { RoomEnvironment: typeof RoomEnvironment }];
    if (disposed) return;
    renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = T.SRGBColorSpace;
    renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
    const scene = new T.Scene();
    const pmrem = new T.PMREMGenerator(renderer);
    const room = new environmentModule.RoomEnvironment();
    environment = pmrem.fromScene(room, 0.04);
    scene.environment = environment.texture; scene.environmentIntensity = 0.55;
    room.dispose(); pmrem.dispose();
    const key = new T.DirectionalLight("#ffe1c4", 2.4); key.position.set(-1.6, 2.4, 2.2);
    const rim = new T.DirectionalLight("#ff8a3d", 2.2); rim.position.set(2.2, 1.2, -1.8);
    const fill = new T.DirectionalLight("#ff9d5c", 0.6); fill.position.set(1.5, -0.4, 2);
    scene.add(key, rim, fill, new T.AmbientLight("#6b3a20", 0.6));
    const camera = new T.PerspectiveCamera(26, 1, 0.01, 50);
    const pc = new T.Group(); pc.rotation.order = "YXZ";
    const raw = new T.Group(); raw.position.set(0.004, -0.2985, -0.045); pc.add(raw); scene.add(pc);
    const loader = new gltfModule.GLTFLoader(); loader.setMeshoptDecoder(decoderModule.MeshoptDecoder);
    const screenCanvas = document.createElement("canvas"); screenCanvas.width = 640; screenCanvas.height = 400;
    const context = screenCanvas.getContext("2d")!;
    const screenTexture = new T.CanvasTexture(screenCanvas); screenTexture.colorSpace = T.SRGBColorSpace; screenTexture.anisotropy = 4;
    const plane = new T.PlaneGeometry(0.43, 0.252, 24, 16);
    const v0 = -0.01, position = plane.attributes.position;
    for (let i = 0; i < position.count; i++) {
      const u = position.getX(i) / 0.215, v = position.getY(i) / 0.126;
      position.setZ(i, 0.0958 - 0.66 * u * u - 0.87 * (v + v0 + 0.028) ** 2 + 0.0035);
    }
    plane.computeVertexNormals();
    const screen = new T.Mesh(plane, new T.MeshBasicMaterial({ map: screenTexture, transparent: true, toneMapped: false }));
    screen.rotation.x = -0.199; screen.position.set(-0.004, 0.365 - 0.01 * Math.cos(0.199), 0.045 + 0.01 * Math.sin(0.199)); raw.add(screen);
    const light = new T.PointLight("#ff6a1a", 0.45, 1.4, 1.6); light.position.set(-0.004, 0.315, 0.35); raw.add(light);
    const floppy = new T.Mesh(new T.BoxGeometry(0.112, 0.0045, 0.116), new T.MeshStandardMaterial({ color: "#1c1a19", roughness: 0.55 }));
    const label = document.createElement("canvas"); label.width = 224; label.height = 232;
    const lc = label.getContext("2d")!; lc.fillStyle = "#ff8a3d"; lc.fillRect(0, 0, 224, 232); lc.fillStyle = "#f2ede6"; lc.fillRect(14, 15, 196, 60); lc.fillStyle = "#101010"; lc.font = "bold 22px monospace"; lc.fillText("ANGELA DIXON", 19, 53); lc.font = "bold 21px monospace"; lc.fillText("PROJECT_01", 22, 125); lc.fillText("BUILD 01", 22, 160); lc.fillStyle = "#8d877f"; lc.fillRect(55, 182, 112, 50);
    const labelTexture = new T.CanvasTexture(label); labelTexture.colorSpace = T.SRGBColorSpace;
    const labelMesh = new T.Mesh(new T.PlaneGeometry(0.108, 0.112), new T.MeshBasicMaterial({ map: labelTexture })); labelMesh.rotation.x = -Math.PI / 2; labelMesh.rotation.z = Math.PI; labelMesh.position.y = 0.0023; floppy.add(labelMesh); raw.add(floppy);
    const coin = new T.Mesh(new T.CylinderGeometry(0.042, 0.042, 0.008, 32), new T.MeshStandardMaterial({ color: "#ffb347", metalness: 1, roughness: 0.28, emissive: "#3a1200" })); coin.rotation.x = Math.PI / 2; raw.add(coin);
    const bezel = new T.Mesh(new T.BoxGeometry(0.11, 0.004, 0.03), new T.MeshStandardMaterial({ color: "#8d877f" })); bezel.position.set(-0.02, 0.597, -0.12); raw.add(bezel);
    const slot = new T.Mesh(new T.BoxGeometry(0.092, 0.005, 0.011), new T.MeshBasicMaterial({ color: "#101010" })); slot.position.set(-0.02, 0.6, -0.12); raw.add(slot);
    loader.load(modelURL, gltf => {
      if (disposed) return;
      raw.add(gltf.scene);
      const box = new T.Box3().setFromObject(gltf.scene);
      const ray = new T.Raycaster(new T.Vector3(-0.02, 1, -0.12), new T.Vector3(0, -1, 0));
      const hits = ray.intersectObject(gltf.scene, true);
      const top = hits.length ? hits[0].point.y : box.max.y;
      bezel.position.y = top; slot.position.y = top + 0.003;
    }, undefined, error => console.error("Could not load the portfolio computer", error));
    const resize = () => {
      const width = canvas.clientWidth, height = canvas.clientHeight;
      if (!width || !height) return;
      renderer!.setSize(width, height, false);
      const mobile = window.innerWidth <= 990, aspect = width / height;
      const distance = mobile ? (aspect >= 1 ? 2.75 : 3) : (aspect < 0.75 ? 3.45 : 3.05);
      camera.aspect = aspect; camera.position.set(0, 0.34 * distance, distance); camera.lookAt(0, mobile ? -0.02 : -0.03, 0); camera.updateProjectionMatrix();
    };
    resizeObserver = new ResizeObserver(resize); resizeObserver.observe(canvas); resize();
    observer = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; }, { rootMargin: "100px" }); observer.observe(stage);
    let mode = "load", glitch = 0, current = { rotY: -0.78, rotX: 0.16, y: 0, scale: 0.94, floppy: 0, coin: 0 };
    const keys = [[0, -0.78, 0.16, 0, 0.94], [1, -0.55, 0.2, 0, 1], [2, 0.38, 0.12, 0, 1], [3, -0.22, 0.42, -0.02, 1], [4.6, -1.05, 0.18, 0.20, 0.96]];
    const renderScreen = (t: number) => {
      const c = context;
      c.clearRect(0, 0, 640, 400); c.save(); c.beginPath(); c.roundRect(6, 6, 628, 388, 46); c.clip();
      const bg = c.createRadialGradient(320, 180, 10, 320, 180, 400); bg.addColorStop(0, "#4a1a06"); bg.addColorStop(1, "#120400"); c.fillStyle = bg; c.fillRect(0, 0, 640, 400);
      c.fillStyle = "#ffb36b"; c.shadowColor = "#ff5a10"; c.shadowBlur = 14; c.textAlign = "left";
      if (mode === "load") {
        c.font = "700 42px monospace"; c.fillText("> LOAD PROJECT", 104, 140); c.fillText("> READY", 104, 200);
        if (Math.floor(t * 2) % 2) c.fillRect(106, 228, 24, 8);
        c.globalAlpha = 0.7; c.font = "500 20px monospace"; c.fillText("DSK PROJECT_01  BUILD OK", 106, 318); c.globalAlpha = 1;
      } else if (mode === "logo") {
        c.textAlign = "center"; c.font = "700 62px monospace"; c.fillText("ANGELA DIXON", 320, 205); c.globalAlpha = 0.75; c.font = "500 22px monospace"; c.fillText("SOFTWARE DEVELOPER  v1.0", 320, 252); c.globalAlpha = 1;
        for (let i = 0; i < 4; i++) { c.save(); c.translate(267 + i * 29, 300); c.transform(1, 0, -0.5, 1, 0, 0); c.fillRect(0, 0, 22, 26); c.restore(); }
      } else {
        for (let i = 0; i < 22; i++) {
          const d = (i - 10.5) / 10.5, h = (1 - d * d) * (9 + 3 * Math.sin(9 * t + 1.7 * i) + 2 * Math.sin(13.3 * t + 0.6 * i));
          for (let j = 0; j < h; j++) { c.fillStyle = j < h * 0.33 ? "#d8380c" : j < h * 0.66 ? "#ff8a3d" : "#ffd27a"; c.fillRect(177 + i * 13, 305 - j * 13, 13, 13); }
        }
        const coinArt = ["00011111111000","00111111111100","01122222222110","11233333332211","11233333332211","11233344332211","11233344332211","11233344442211","11233344332211","11233344332211","01122333322110","00111111111100","00011111111000"];
        const colors = ["#00000000", "#c2500e", "#ffb347", "#fff0c9", "#c2500e"];
        coinArt.forEach((row, y) => Array.from(row).forEach((pixel, x) => { c.fillStyle = colors[Number(pixel)]; c.fillRect(236 + x * 12, 120 + y * 12 + Math.sin(t * 3) * 2, 12, 12); }));
        c.textAlign = "center"; c.font = "700 26px monospace"; c.fillText("BUILD  CREATE  GROW", 320, 352);
      }
      c.shadowBlur = 0; c.fillStyle = "rgba(0,0,0,.55)";
      for (let y = (t * 30) % 4 - 4; y < 400; y += 4) c.fillRect(0, y, 640, 1.6);
      if (glitch > 0.02) { c.fillStyle = `rgba(255,138,61,${glitch})`; for (let i = 0; i < 10; i++) c.fillRect(Math.random() * 540, Math.random() * 400, 30 + Math.random() * 100, 3 + Math.random() * 8); glitch *= 0.9; }
      const vignette = c.createRadialGradient(320, 200, 120, 320, 200, 360); vignette.addColorStop(0, "transparent"); vignette.addColorStop(1, "rgba(0,0,0,.6)"); c.fillStyle = vignette; c.fillRect(0, 0, 640, 400); c.restore();
      screenTexture.needsUpdate = true;
    };
    const animate = (time: number) => {
      if (disposed) return;
      frame = requestAnimationFrame(animate);
      if (!visible || !renderer) { last = time; return; }
      const dt = last ? Math.min(time - last, 70) : 16.7; last = time;
      const p = -how.getBoundingClientRect().top / window.innerHeight;
      let index = 0; while (index < keys.length - 2 && p > keys[index + 1][0]) index++;
      const a = keys[index], b = keys[index + 1], progress = smooth((p - a[0]) / (b[0] - a[0]));
      const target = { rotY: a[1] + (b[1] - a[1]) * progress, rotX: a[2] + (b[2] - a[2]) * progress, y: a[3] + (b[3] - a[3]) * progress, scale: a[4] + (b[4] - a[4]) * progress, floppy: p < 0.55 ? 0 : smooth((p - 0.55) / 1.05), coin: smooth((p - 2.35) / 0.65) };
      const k = 1 - 0.915 ** (dt / 16.7), extra = 1 - 0.915 ** (dt / 16.7 * 1.3);
      (Object.keys(current) as (keyof typeof current)[]).forEach(key => { current[key] += (target[key] - current[key]) * (key === "floppy" || key === "coin" ? extra : k); });
      const t = time / 1000, idle = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1;
      pc.rotation.y = current.rotY; pc.rotation.x = current.rotX; pc.rotation.z = 0.012 * Math.sin(0.9 * t) * idle; pc.position.y = current.y + 0.012 * Math.sin(1.4 * t) * idle; pc.scale.setScalar(current.scale);
      const f = current.floppy, h = 1 - clamp(2 * f), ins = clamp(2 * (f - 0.5));
      floppy.visible = ins < 0.99; floppy.position.set(0.205, 0.054 + 0.13 * h + 0.008 * Math.sin(2 * t) * h, 0.43 + 0.058 + 0.16 * h - 0.136 * ins); floppy.rotation.set(0.55 * h, -0.35 * h, 0.12 * h);
      coin.visible = p > 2.35 && current.coin < 0.99; coin.position.set(-0.02, bezel.position.y + 0.30 * (1 - current.coin * current.coin), -0.12); coin.rotation.z = 6 * (1 - current.coin);
      const nextMode = p >= 2.6 ? "coin" : p >= 1.55 ? "logo" : "load";
      if (nextMode !== mode) { mode = nextMode; glitch = 1; }
      light.intensity = 0.45 + 0.1 * Math.sin(7 * t) + glitch * 0.4;
      if (time - drawTime > 1000 / 24) { renderScreen(t); drawTime = time; }
      renderer.render(scene, camera);
    };
    frame = requestAnimationFrame(animate);
  };
  init().catch(error => console.error("Could not initialize the portfolio computer", error));
  return () => { disposed = true; cancelAnimationFrame(frame); resizeObserver?.disconnect(); observer?.disconnect(); environment?.dispose(); renderer?.dispose(); };
}

export default function Phosphor() {
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = rootRef.current; if (!root) return;
    const runtime = window as Runtime;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const later = (callback: () => void, delay: number) => { const id = setTimeout(callback, delay); timers.push(id); return id; };
    const removals: (() => void)[] = [];
    let alive = true, state = "loading", menuOpen = false, menuTimer: ReturnType<typeof setTimeout> | undefined, typingGeneration = 0, scrollStarted = 0;
    let lenis: LenisInstance | undefined, flickity: FlickityInstance | undefined, gsap: GSAP | undefined, scroll: Scroll | undefined, computerCleanup: (() => void) | undefined;
    const triggers: Scroll[] = [];
    const hero = get(root, ".home-header"), loop = get<HTMLVideoElement>(root, ".loop-video"), dive = get<HTMLVideoElement>(root, ".dive-video"), back = get<HTMLVideoElement>(root, ".return-video");
    const wrapper = get(root, ".dive-wrap"), shade = get(root, ".dive-shade"), boot = get(root, ".crt-boot"), click = get<HTMLButtonElement>(root, ".hero-click"), bubble = get(root, ".cursor-bubble");
    const about = get(root, ".about-statement"), bio = get(root, ".about-bio"), stage = get(root, ".stage"), how = get(root, ".how"), steps = all(root, ".offer-step"), panels = all(root, ".offer-panel"), track = get(root, ".bottom-track"), scene = get(root, ".scene"), credits = get(root, ".credits");
    const lines = all(root, ".headline-line"), corner = get(root, ".corner-copy"), skip = get(root, ".skip-intro"), hair = get(root, ".hero-hairline"), loader = get(root, ".loader"), loaderVisual = get(root, ".loader-visual"), percent = get(root, ".loader-percent"), menu = get(root, ".menu"), menuTab = get<HTMLButtonElement>(root, ".menu-tab"), menuRows = get(root, ".menu-dropdown"), actions = get(root, ".hero-actions"), portrait = get(root, ".hero-portrait");
    const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const motion = (element: Element | Element[], values: Values) => gsap?.to(element, values);
    const set = (element: Element | Element[], values: Values) => gsap?.set(element, values);
    const play = (video: HTMLVideoElement) => { const promise = video.play(); if (promise) promise.catch(error => { if (error.name !== "AbortError" && error.name !== "NotAllowedError") console.error("Could not play the portfolio video", error); }); };
    const resetScroll = () => { window.scrollTo(0, 0); };
    history.scrollRestoration = "manual"; resetScroll();
    split(root);
    const show = (element: HTMLElement, visible: boolean) => { element.style.visibility = visible ? "visible" : "hidden"; element.style.pointerEvents = visible ? "" : "none"; };
    const setBoot = () => {
      const s = Math.max(window.innerWidth / 1920, window.innerHeight / 1080), ox = (window.innerWidth - 1920 * s) / 2, oy = (window.innerHeight - 1080 * s) / 2;
      boot.style.left = `${ox + 820 * s}px`; boot.style.top = `${oy + 408 * s}px`; boot.style.fontSize = `${Math.max(7, 19 * s)}px`;
      click.style.left = `${ox + 770 * s}px`; click.style.top = `${oy + 345 * s}px`; click.style.width = `${405 * s}px`; click.style.height = `${305 * s}px`;
      root.style.setProperty("--vh", `${window.innerHeight * 0.01}px`);
    };
    const typeBoot = () => {
      const generation = ++typingGeneration; boot.textContent = "";
      const lines = ["> booting developer tools...", "> loading portfolio...", "> ready."];
      const cursor = document.createElement("span"); cursor.className = "boot-cursor"; cursor.textContent = "_"; boot.append(cursor);
      const type = (line: number, index: number) => {
        if (!alive || generation !== typingGeneration) return;
        if (line === lines.length) return;
        if (index === lines[line].length) { if (line < lines.length - 1) { boot.insertBefore(document.createElement("br"), cursor); later(() => type(line + 1, 0), 260); } return; }
        const span = document.createElement("span"); if (index === 0) span.className = "boot-prompt"; span.textContent = lines[line][index]; boot.insertBefore(span, cursor); later(() => type(line, index + 1), 34);
      };
      type(0, 0);
    };
    const charsAbout = () => all(about, ".c");
    const decodeElement = (element: HTMLElement, stagger?: number, fast = false) => { if (gsap) decode(gsap, element, stagger, fast, reduced()); };
    const revealAbout = (fast = false) => { if (gsap) { set(about, { autoAlpha: 1, filter: "blur(0px)", scale: 1 }); if (fast) decodeElement(about, 0.015, true); else { set(charsAbout(), { opacity: 1 }); } } };
    const hideBubble = () => { bubble.classList.remove("visible"); };
    const startScroll = () => { if (state !== "done") return; lenis?.start(); scrollStarted = performance.now(); };
    const finish = (delay = 0) => { if (state === "done") return; state = "done"; show(hero, false); hero.style.opacity = "0"; revealAbout(); if (delay) later(startScroll, delay); else startScroll(); };
    const skipIntro = () => {
      if (!gsap || state === "done") return; state = "skipping"; lenis?.stop(); hideBubble(); click.disabled = true;
      motion([loop, ...lines, corner, skip, hair, bubble, actions, portrait], { autoAlpha: 0, duration: 1, ease: "power4.inOut" });
      set(about, { autoAlpha: 0 }); set(charsAbout(), { opacity: 1 }); motion(about, { autoAlpha: 1, duration: 1, ease: "power4.inOut" });
      later(() => { loop.pause(); finish(); }, 1000);
    };
    const enter = () => {
      if (!gsap || state !== "idle") return;
      state = "diving"; click.disabled = true; hideBubble(); lenis?.stop(); set(charsAbout(), { opacity: 0 });
      if (reduced()) { motion(hero, { autoAlpha: 0, duration: 0.6 }); revealAbout(); later(finish, 600); return; }
      show(dive, true); show(back, false); back.pause(); set(shade, { opacity: 1 }); set(wrapper, { opacity: 0, visibility: "visible" }); dive.currentTime = 0; play(dive);
      motion(wrapper, { opacity: 1, duration: 0.45, ease: "sine.inOut" }); motion(shade, { opacity: 0, duration: 1.8, delay: 0.35, ease: "sine.inOut" });
      motion(boot, { autoAlpha: 0, duration: 0.35 }); motion(lines[0], { xPercent: -100, duration: 1.5, ease: "power4.in" }); motion(lines[1], { xPercent: 100, duration: 1.5, ease: "power4.in" });
      motion([corner, hair, skip, actions, portrait], { autoAlpha: 0, duration: 1.5, ease: "power4.in" }); motion(bubble, { scale: 0.8, opacity: 0, duration: 0.5, ease: "power4.inOut" });
      later(() => { show(loop, false); loop.pause(); }, 1050);
      const duration = Number.isFinite(dive.duration) ? dive.duration : 6.16;
      later(() => { if (state !== "diving") return; revealAbout(true); motion(hero, { autoAlpha: 0, duration: 2, delay: 0.5, ease: "none" }); later(() => finish(1500), 2500); }, (duration - 1) * 1000);
    };
    const fastForward = () => {
      if (state !== "diving" || dive.currentTime < 3.2) return;
      state = "fast"; gsap?.set(hero, { autoAlpha: 1 }); revealAbout(); motion(hero, { autoAlpha: 0, duration: 0.8, ease: "power2.inOut" }); later(finish, 800);
    };
    const returnHero = () => {
      if (state !== "done" || performance.now() - scrollStarted < 700) return;
      state = "returning"; lenis?.stop(); resetScroll(); show(hero, true); set(hero, { autoAlpha: 0 }); motion(hero, { autoAlpha: 1, duration: reduced() ? 0.6 : 0.5, ease: "sine.inOut" });
      show(loop, true); set(loop, { autoAlpha: 1 }); loop.currentTime = 0; loop.pause(); set(shade, { opacity: 0 }); set(wrapper, { opacity: 1, visibility: "visible" }); show(dive, false); show(back, true);
      set(lines[0], { xPercent: -100 }); set(lines[1], { xPercent: 100 }); set([corner, skip, boot, actions, portrait], { autoAlpha: 0 });
      if (reduced()) { set(lines, { xPercent: 0 }); set([corner, skip, boot, actions, portrait], { autoAlpha: 1 }); set(wrapper, { opacity: 0 }); show(back, false); click.disabled = false; state = "idle"; play(loop); typeBoot(); return; }
      back.currentTime = 1; back.playbackRate = 1.4; play(back);
      const rd = ((Number.isFinite(back.duration) ? back.duration : 6.16) - 1) / 1.4;
      later(() => motion(shade, { opacity: 1, duration: 1.6, ease: "sine.inOut" }), (rd - 1.7) * 1000);
      later(() => { play(loop); motion(lines, { xPercent: 0, duration: 1.5, ease: "power4.out" }); motion([corner, skip, hair, actions, portrait], { autoAlpha: 1, duration: 0.8 }); decodeElement(corner); motion(boot, { autoAlpha: 1, duration: 0.8 }); typeBoot(); click.disabled = false; state = "idle"; }, (rd - 0.55) * 1000);
      later(() => { if (state !== "idle") return; motion(wrapper, { opacity: 0, duration: 0.45, ease: "sine.inOut" }); back.pause(); }, (rd - 0.45) * 1000);
      later(() => { if (state === "idle") set(wrapper, { visibility: "hidden" }); }, rd * 1000);
    };
    const closeMenu = () => { menuOpen = false; menu.classList.remove("open"); menuTab.setAttribute("aria-expanded", "false"); if (menuTimer) clearTimeout(menuTimer); };
    const openMenu = () => {
      if (menuOpen) return; menuOpen = true; menu.classList.add("open"); menuTab.setAttribute("aria-expanded", "true");
      const chars = all(menuRows, ".c"); set(chars, { opacity: 0 });
      menuTimer = later(() => { chars.forEach((char, index) => later(() => decodeElement(char, 0), 20 * index)); }, 400);
    };
    const go = (target: string) => {
      closeMenu(); if (state === "idle" || state === "loading" || state === "diving") { if (target === "home") return; skipIntro(); }
      if (target === "home") { if (state === "done") { lenis?.scrollTo(0, { duration: 1, easing: ease, force: true }); if (window.scrollY <= 2) returnHero(); else later(() => { if (window.scrollY <= 2) returnHero(); }, 1050); } else resetScroll(); return; }
      const destination = target === "offer" ? how.getBoundingClientRect().top + window.scrollY + window.innerHeight : target === "about" ? get(root, ".stage-wrap") : target === "contact" ? get(root, ".contact") : credits;
      const scrollTo = () => lenis?.scrollTo(destination, { duration: 1, easing: ease, force: true });
      if (state === "skipping") later(scrollTo, 1050); else scrollTo();
    };
    all<HTMLAnchorElement>(root, "[data-step]").forEach(link => { const handler = (event: MouseEvent) => { event.preventDefault(); const index = Number(link.dataset.step); const target = index === 3 ? credits : steps[index + 1]; if (lenis) lenis.scrollTo(target, { duration: 1, easing: ease, force: true }); else target.scrollIntoView({ behavior: "smooth" }); }; link.addEventListener("click", handler); removals.push(() => link.removeEventListener("click", handler)); });
    const menuClick = (event: MouseEvent) => { event.preventDefault(); if (menuOpen) closeMenu(); else openMenu(); };
    const menuEnter = () => openMenu(), menuLeave = () => closeMenu();
    menuTab.addEventListener("click", menuClick); menu.addEventListener("mouseenter", menuEnter); menu.addEventListener("mouseleave", menuLeave);
    all<HTMLAnchorElement>(root, "[data-go]").forEach(link => { const handler = (event: MouseEvent) => { event.preventDefault(); go(link.dataset.go!); }; link.addEventListener("click", handler); removals.push(() => link.removeEventListener("click", handler)); });
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
      if (event.target instanceof HTMLElement && event.target.closest("a,button,input,textarea,select")) return;
      if (["ArrowUp", "PageUp", "Home"].includes(event.key) && window.scrollY <= 2) returnHero();
    };
    const wheel = (event: WheelEvent) => { if (event.deltaY > 0 && state === "diving") fastForward(); else if (event.deltaY < 0 && window.scrollY <= 2) returnHero(); };
    let touch = 0;
    const touchStart = (event: TouchEvent) => { touch = event.touches[0].clientY; };
    const touchEnd = (event: TouchEvent) => { const diff = touch - event.changedTouches[0].clientY; if (diff > 30 && state === "diving") fastForward(); else if (diff < -30 && window.scrollY <= 2) returnHero(); };
    window.addEventListener("keydown", keydown); window.addEventListener("wheel", wheel, { passive: true }); window.addEventListener("touchstart", touchStart, { passive: true }); window.addEventListener("touchend", touchEnd, { passive: true });
    const clickHandler = () => enter(), skipHandler = (event: MouseEvent) => { event.preventDefault(); skipIntro(); };
    click.addEventListener("click", clickHandler); skip.addEventListener("click", skipHandler);
    const hover = (event: MouseEvent) => { const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-hover-scramble]") : null; if (target && gsap) all<HTMLElement>(target, ".c").forEach((char, index) => later(() => decode(gsap!, char, 0), 20 * index)); };
    root.addEventListener("mouseover", hover);
    let mouseX = 0, mouseY = 0, x = 0, y = 0, dragging = false;
    const mouse = (event: MouseEvent) => { mouseX = event.clientX; mouseY = event.clientY; const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-cursor-bubble-text]") : null; const text = target?.dataset.cursorBubbleText; if (target && (!click.disabled || target.classList.contains("flickity-carousel"))) { if (!bubble.classList.contains("visible") || bubble.dataset.text !== text) { bubble.dataset.text = text; bubble.style.opacity = ""; bubble.style.scale = ""; bubble.classList.add("visible"); if (gsap) gsap.to(get(bubble, ".bubble-text"), { duration: 0.8, delay: 0.4, scrambleText: { text, speed: 0.8, chars: "01" } }); } } else hideBubble(); };
    const ticker = (_time: number, delta: number) => { const dt = 1 - (1 - (dragging ? 0.75 : 0.15)) ** (delta / (1000 / 60)); x += (mouseX - x) * dt; y += (mouseY - y) * dt; bubble.style.transform = `translate(${x + 18}px,${y + 18}px)`; };
    window.addEventListener("mousemove", mouse); window.addEventListener("resize", setBoot); setBoot();
    const showPanel = (index: number) => { if (gsap) all(panels[index], "[data-decode]").forEach(element => { if (!element.dataset.shown) { element.dataset.shown = "true"; decodeElement(element, Number(element.dataset.stagger || 0.0125)); } }); };
    let mobile = window.innerWidth <= 990, previousPanel = -1, trackProgress = 0, trackFrame = 0, trackLast = 0;
    const movePanels = () => { panels.forEach((panel, index) => { const destination = mobile ? track : steps[index]; if (panel.parentElement !== destination) destination.append(panel); }); };
    movePanels();
    const updateTrack = (time: number) => {
      trackFrame = requestAnimationFrame(updateTrack); if (!mobile) { trackLast = time; return; }
      const dt = trackLast ? Math.min(time - trackLast, 70) : 16.7; trackLast = time; const p = -how.getBoundingClientRect().top / window.innerHeight;
      const seg = Math.floor(p - 1), f = p - 1 - seg, target = clamp(seg + smooth((f - 0.18) / 0.64), 0, 3);
      trackProgress += (target - trackProgress) * (1 - 0.88 ** (dt / 16.7)); track.style.setProperty("--track", `${trackProgress}`);
      const active = Math.round(trackProgress); if (active !== previousPanel) { previousPanel = active; showPanel(active); }
    };
    trackFrame = requestAnimationFrame(updateTrack);
    const mediaChange = () => { mobile = window.innerWidth <= 990; movePanels(); };
    window.addEventListener("resize", mediaChange);
    const bootIfReady = () => { if (!alive || !gsap) return; if (reduced()) { set(loader, { autoAlpha: 0 }); state = "idle"; set(all(root, "[data-transition-scramble] .c"), { opacity: 1 }); typeBoot(); return; }
      const visual = { n: 0 };
      gsap.to(loaderVisual, { opacity: 1, duration: 0.5 });
      gsap.to(visual, { n: 100, delay: 0.3, duration: 2.2, snap: { n: 1 }, onUpdate: () => { percent.textContent = `${visual.n}%`; } });
      gsap.set(all(root, ".loader-segment"), { opacity: 1, delay: 0.6, stagger: 0.075 });
      gsap.to(get(root, ".loader-line"), { duration: 0.8, delay: 1.6, scrambleText: { text: "Booting developer portfolio ...", speed: 0.8 } });
      gsap.to(loaderVisual, { scale: 0.5, delay: 2.6, duration: 1.4, ease: "power4.in" });
      gsap.to(loader, { autoAlpha: 0, delay: 3, duration: 0.8, ease: "power2.inOut" });
      later(() => { if (!alive) return; state = "idle"; resetScroll(); later(() => { all(root, "[data-transition-scramble]").forEach(element => decodeElement(element, Number(element.dataset.stagger || 0.0125))); }, 500); later(typeBoot, 700); }, 3000);
    };
    const setup = async () => {
      try {
        await Promise.all([loadScript(`${CDN}gsap@3.13.0/dist/gsap.min.js`), loadScript(`${CDN}lenis@1.2.3/dist/lenis.min.js`), loadScript(`${CDN}flickity@2.2.1/dist/flickity.pkgd.min.js`)]);
        await Promise.all([loadScript(`${CDN}gsap@3.13.0/dist/ScrollTrigger.min.js`), loadScript(`${CDN}gsap@3.13.0/dist/ScrambleTextPlugin.min.js`)]);
        if (!alive) return;
        gsap = runtime.gsap; scroll = runtime.ScrollTrigger;
        if (!gsap || !scroll || !runtime.ScrambleTextPlugin || !runtime.Lenis || !runtime.Flickity) throw new Error("Portfolio animation libraries did not initialize");
        gsap.registerPlugin(scroll, runtime.ScrambleTextPlugin); gsap.ticker.lagSmoothing(0);
        lenis = new runtime.Lenis({ duration: 1 }); lenis.stop(); lenis.on("scroll", () => scroll?.update());
        const lenisTicker = (time: number) => lenis?.raf(time * 1000); gsap.ticker.add(lenisTicker); gsap.ticker.add(ticker);
        removals.push(() => { gsap?.ticker.remove(lenisTicker); gsap?.ticker.remove(ticker); });
        const mm = gsap.matchMedia();
        mm.add("(min-width: 991px)", () => {
          gsap!.set(panels[0], { xPercent: 110 }); gsap!.set(scene, { xPercent: -100 });
          const entry = gsap!.timeline({ scrollTrigger: { trigger: how, start: "0% 0%", end: "0% -100%", scrub: 0 } });
          entry.to(panels[0], { xPercent: 0, duration: 1, ease: "power1.out" }); entry.to(about, { autoAlpha: 0, filter: "blur(0.5em)", scale: 0.8, duration: 0.75, ease: "none" }, 0); entry.to(bio, { autoAlpha: 0, duration: 0.6, ease: "none" }, 0); entry.to(scene, { xPercent: 0, duration: 1, ease: "power1.out" }, 0);
          return () => entry.kill();
        });
        mm.add("(max-width: 990px)", () => {
          gsap!.set(track, { yPercent: 100 }); gsap!.set(scene, { xPercent: -100 }); gsap!.set(panels[0], { xPercent: 0 });
          const entry = gsap!.timeline({ scrollTrigger: { trigger: how, start: "0% 0%", end: "0% -100%", scrub: 0 } });
          entry.to(track, { yPercent: 0, duration: 1, ease: "power1.out" }); entry.to(about, { autoAlpha: 0, filter: "blur(0.5em)", scale: 0.8, duration: 0.75, ease: "none" }, 0); entry.to(bio, { autoAlpha: 0, duration: 0.6, ease: "none" }, 0); entry.to(scene, { xPercent: 0, duration: 1, ease: "power1.out" }, 0);
          return () => entry.kill();
        });
        removals.push(() => mm.revert());
        panels.forEach((panel, index) => { if (index === 0) return; all(panel, "[data-decode]").forEach(element => { triggers.push(scroll!.create({ trigger: element, start: "0% 90%", once: true, onEnter: () => { if (!mobile) { element.dataset.shown = "true"; decodeElement(element, Number(element.dataset.stagger || 0.0125)); } } })); }); });
        const heading = get(root, ".credits-heading"); triggers.push(scroll.create({ trigger: heading, start: "0% 90%", once: true, onEnter: () => decodeElement(heading, 0.06) }));
        const contactHeading = get(root, ".contact-heading"); triggers.push(scroll.create({ trigger: contactHeading, start: "0% 90%", once: true, onEnter: () => decodeElement(contactHeading, 0.06) }));
        triggers.push(scroll.create({ trigger: panels[0], start: "0% 90%", once: true, onEnter: () => { if (!mobile) showPanel(0); } }));
        if (mobile) showPanel(0);
        const marqueeContent = get(root, ".marquee-content"), strip = get(root, ".marquee-strip"), marqueeWrap = get(root, ".marquee");
        const copy = marqueeContent.cloneNode(true) as HTMLElement; copy.setAttribute("aria-hidden", "true"); strip.append(copy);
        const marqueeWidth = marqueeContent.getBoundingClientRect().width;
        const speed = window.innerWidth <= 540 ? 0.25 : window.innerWidth <= 1024 ? 0.5 : 1;
        const loopTween = gsap.to([marqueeContent, copy], { xPercent: -100, repeat: -1, duration: 22 * marqueeWidth / window.innerWidth * speed, ease: "none" });
        gsap.set([marqueeContent, copy], { xPercent: 50 }); loopTween.totalProgress(0.5);
        const marqueeObserver = new IntersectionObserver(entries => { if (entries[0].isIntersecting) loopTween.play(); else loopTween.pause(); }); marqueeObserver.observe(marqueeWrap); removals.push(() => { marqueeObserver.disconnect(); loopTween.kill(); });
        triggers.push(scroll.create({ trigger: marqueeWrap, start: "top bottom", end: "bottom top", onUpdate: (self: { direction: number }) => loopTween.timeScale(self.direction) }));
        gsap.fromTo(strip, { x: "10vw" }, { x: "-10vw", ease: "none", scrollTrigger: { trigger: marqueeWrap, start: "top bottom", end: "bottom top", scrub: 0 } });
        const carousel = get(root, ".flickity-carousel"), cells = all(carousel, ".poster-cell");
        flickity = new runtime.Flickity(carousel, { watchCSS: true, contain: false, wrapAround: false, dragThreshold: 10, prevNextButtons: false, pageDots: false, cellAlign: "center", selectedAttraction: 0.015, friction: 0.25, percentPosition: true, initialIndex: 1 });
        const transform = () => { if (!flickity) return; const w = window.innerWidth; cells.forEach((cell, index) => { const slide = flickity!.slides[index]; if (!slide) return; const x = flickity!.x < 0 ? slide.target - Math.abs(flickity!.x) : slide.target + flickity!.x; const n = clamp(x / w, -1, 1); cell.style.transform = `scale(${1 - Math.abs(n) * 0.5}) perspective(${w}px) rotateY(${n * 45}deg)`; }); };
        flickity.on("scroll", transform); flickity.on("change", () => { cells.forEach((cell, index) => cell.classList.toggle("is-selected", index === flickity!.selectedIndex)); });
        flickity.on("dragStart", () => { dragging = true; }); flickity.on("dragEnd", () => { dragging = false; });
        cells.forEach((cell, index) => { cell.addEventListener("click", () => { if (index !== flickity!.selectedIndex) flickity!.select(index); }); });
        const resizeCarousel = () => { flickity?.resize(); transform(); }; window.addEventListener("resize", resizeCarousel); removals.push(() => window.removeEventListener("resize", resizeCarousel));
        let lastWheel = 0, queued = 0, wheelTimer: ReturnType<typeof setTimeout> | undefined;
        const stepCarousel = (direction: number) => { if (!flickity) return; const index = flickity.selectedIndex + direction; if (index < 0 || index >= cells.length) return; flickity.select(index); lastWheel = performance.now(); };
        carousel.addEventListener("wheel", event => { if (!flickity) return; const direction = event.deltaY > 0 ? 1 : -1; const index = flickity.selectedIndex + direction; if (index < 0 || index >= cells.length) return; event.preventDefault(); if (performance.now() - lastWheel < 500) { if (!queued) { queued = direction; wheelTimer = later(() => { stepCarousel(queued); queued = 0; }, 500 - (performance.now() - lastWheel)); } return; } stepCarousel(direction); }, { passive: false });
        removals.push(() => { if (wheelTimer) clearTimeout(wheelTimer); flickity?.destroy(); });
        computerCleanup = setupComputer(get<HTMLCanvasElement>(root, ".scene canvas"), stage, how, gsap);
        bootIfReady();
      } catch (error) { console.error("Could not initialize the portfolio", error); if (alive) { loader.style.display = "none"; state = "idle"; all(root, ".c").forEach(char => { (char as HTMLElement).style.opacity = "1"; }); } }
    };
    const style = document.createElement("link"); style.rel = "stylesheet"; style.href = `${CDN}flickity@2.2.1/dist/flickity.min.css`; document.head.append(style);
    void setup();
    return () => { alive = false; typingGeneration++; timers.forEach(clearTimeout); removals.forEach(remove => remove()); triggers.forEach(trigger => trigger.kill()); computerCleanup?.(); lenis?.destroy(); menuTab.removeEventListener("click", menuClick); menu.removeEventListener("mouseenter", menuEnter); menu.removeEventListener("mouseleave", menuLeave); click.removeEventListener("click", clickHandler); skip.removeEventListener("click", skipHandler); root.removeEventListener("mouseover", hover); window.removeEventListener("mousemove", mouse); window.removeEventListener("resize", setBoot); window.removeEventListener("resize", mediaChange); window.removeEventListener("keydown", keydown); window.removeEventListener("wheel", wheel); window.removeEventListener("touchstart", touchStart); window.removeEventListener("touchend", touchEnd); cancelAnimationFrame(trackFrame); style.remove(); };
  }, []);

  return <div className="phosphor" ref={rootRef}>
    <link rel="preload" href={fontURL} as="font" type="font/woff2" crossOrigin="anonymous" />
    <style>{styles}</style>
    <div className="loader"><div className="loader-visual"><div className="loader-row"><strong>ANGELA DIXON</strong><b className="loader-percent">0%</b></div><div className="loader-bar">{Array.from({ length: 25 }, (_, i) => <i className="loader-segment" key={i} />)}</div><p className="loader-line">BOOTING ...</p></div></div>
    <nav className="ph-nav" aria-label="Main navigation"><div className="nav-left"><a href="#home" data-go="home" className="logo" data-decode data-transition-scramble data-stagger="0.04" data-hover-scramble>ANGELA DIXON</a><span className="powered" data-decode data-transition-scramble data-stagger="0.0125">SOFTWARE DEVELOPER<br />U.S. AIR FORCE VETERAN</span></div><div className="menu"><button type="button" className="menu-tab" aria-expanded="false" aria-controls="ph-menu"><span className="burger"><i /><i /><i /></span><span data-decode data-transition-scramble data-stagger="0.04">MENU</span></button><div className="menu-dropdown" id="ph-menu"><a href="#home" data-go="home"><span data-decode>/ HOME</span><span data-decode>00</span></a><a href="#about" data-go="about"><span data-decode>/ ABOUT</span><span data-decode>01</span></a><a href="#offer" data-go="offer"><span data-decode>/ CORE SKILLS</span><span data-decode>02</span></a><a href="#credits" data-go="credits"><span data-decode>/ PROJECTS</span><span data-decode>03</span></a><a href="#contact" data-go="contact"><span data-decode>/ CONTACT</span><span data-decode>04</span></a></div></div><a className="explore" href="#credits" data-go="credits" data-hover-scramble><span data-decode data-transition-scramble data-stagger="0.03">PROJECTS</span><Arrow /></a></nav>
    <div className="community"><span data-decode data-transition-scramble data-stagger="0.0125">LET&apos;S CONNECT:</span><a href={githubURL} aria-label="GitHub" target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 0 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.4-1.1.6-1.3-2.2-.2-4.6-1.1-4.6-5a4 4 0 0 1 1-2.7c-.1-.3-.5-1.3.1-2.7 0 0 .8-.3 2.8 1a9.4 9.4 0 0 1 5.2 0c2-1.3 2.8-1 2.8-1 .6 1.4.2 2.4.1 2.7a4 4 0 0 1 1 2.7c0 3.9-2.4 4.8-4.6 5 .4.3.7.9.7 1.8V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" /></svg></a><a href={linkedInURL} aria-label={process.env.NEXT_PUBLIC_PORTFOLIO_LINKEDIN ? "LinkedIn" : "Search for Angela Dixon on LinkedIn"} target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3 9h4v12H3V9Zm6 0h4v1.6A4 4 0 0 1 16.5 9C20 9 21 11 21 14v7h-4v-6c0-1.5-.3-2.5-1.7-2.5S13 13.6 13 15v6H9V9Z" /></svg></a><a href="#contact" data-go="contact" aria-label="Contact Angela"><Social type="chat" /></a></div>
    <div className="cursor-bubble" aria-hidden="true"><i /><span className="bubble-text">CLICK TO ENTER</span></div>
    <section className="home-header" id="home" aria-label="Angela Dixon, software developer">
      <video className="loop-video" muted loop playsInline autoPlay preload="auto" poster={posterURL}><source src={loopURL} type="video/mp4" /></video>
      <div className="loop-shade" /><div className="grain" /><div className="crt-boot" aria-hidden="true" />
      <button type="button" className="hero-click" data-cursor-bubble-text="CLICK TO ENTER" aria-label="Click the computer monitor to enter" />
      <h1 className="headline"><span className="headline-line" data-decode data-transition-scramble data-stagger="0.075">ANGELA</span><span className="headline-line" data-decode data-transition-scramble data-stagger="0.075">DIXON</span></h1>
      <div className="hero-actions"><a href="#credits" data-go="credits">VIEW MY PROJECTS <Arrow /></a><a href="/angela-dixon-resume.txt" download>DOWNLOAD RESUME <Arrow down /></a></div>
      <img className="hero-portrait" src="/images/angela-dixon.png" alt="Angela Dixon" width="345" height="300" />
      <p className="corner-copy" data-decode data-transition-scramble data-stagger="0.0125">SOFTWARE DEVELOPER<br />BUILDING PRACTICAL, USER-FOCUSED SOLUTIONS<br />THAT SOLVE REAL-WORLD PROBLEMS.</p>
      <a className="skip-intro" href="#offer" data-hover-scramble><span data-decode data-transition-scramble data-stagger="0.03">SKIP INTRO</span><Arrow /></a><div className="hero-hairline" />
      <div className="dive-wrap"><video className="dive-video" muted playsInline preload="auto"><source src={diveURL} type="video/mp4" /></video><video className="return-video" muted playsInline preload="auto"><source src={returnURL} type="video/mp4" /></video><div className="dive-shade" /></div>
    </section>
    <main>
      <div className="stage-wrap">
        <div className="stage">
          <div className="crt-bg" style={{ backgroundImage: `url("${crtURL}")` }} />
          <div className="crt-glow" />
          <div className="about-statement" data-decode><strong>ANGELA DIXON</strong> <Arrow /> BUILDS <Face /> PRACTICAL SOLUTIONS <Arrow /> FOR REAL-WORLD PROBLEMS.</div>
          <div className="about-bio"><h2>ABOUT ME</h2><p>I&apos;m a U.S. Air Force veteran transitioning into software development, with a background in operations, logistics, and process improvement. I bring discipline, problem-solving, and a mission-focused mindset to building clean, accessible, and meaningful applications.</p></div>
          <div className="scene"><canvas aria-label="Interactive retro computer" /></div>
          <div className="bottom-track" />
        </div>
        <div className="stage-scroll">
          <div className="about-spacer" id="about" />
          <div className="how" id="offer">
            {offers.map((offer, index) => <div className="offer-step" key={offer.word}>
              <article className="offer-panel">
                <div className="panel-title" data-decode data-stagger="0.0125">/ CORE SKILLS</div>
                <div className="panel-rule"><div className="slashes">{offers.map((_, i) => <i className={i <= index ? "active" : ""} key={i} />)}</div></div>
                <a className="panel-scroll" href={index === 3 ? "#credits" : "#offer"} data-step={index}><span data-decode data-stagger="0.0125">SCROLL DOWN</span><Arrow down /></a>
                <div className="panel-content"><span className="panel-number">{String(index + 1).padStart(2, "0")}</span><div><h2 className="panel-word" data-decode data-stagger="0.1">{offer.word}</h2><p className="panel-copy" data-decode data-stagger="0.0125">{offer.copy[0]}<br />{offer.copy[1]}</p></div></div>
              </article>
            </div>)}
          </div>
        </div>
      </div>
      <section className="credits" id="credits">
        <h2 className="credits-heading" data-decode data-stagger="0.06">FEATURED PROJECTS</h2>
        <div className="marquee"><div className="marquee-strip"><div className="marquee-content">{marquee.map(item => <span key={item}>{item} <i>/</i></span>)}</div></div></div>
        <div className="flickity-carousel" data-cursor-bubble-text="DRAG">{posters.map((poster, index) => <article className={`poster-cell ${index === 1 ? "is-selected" : ""}`} key={poster.title}><div className={`poster-art ${poster.tile}`} style={{ backgroundImage: `url("${sheetURL}")` }} role="img" aria-label={poster.title}><span className="project-number">{poster.icon}</span><span className="project-name">{poster.title}</span></div><div className="poster-meta"><h3>{poster.title}</h3><p>{poster.description}</p><div className="project-tags">{poster.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></article>)}</div>
      </section>
      <section className="contact" id="contact"><h2 className="contact-heading" data-decode data-stagger="0.06">LET&apos;S CONNECT</h2><p>Interested in collaborating or talking about a project? Find me on GitHub or connect with me on LinkedIn.</p><div className="contact-links"><a href={githubURL} target="_blank" rel="noreferrer">GITHUB <Arrow /></a><a href={linkedInURL} target="_blank" rel="noreferrer">LINKEDIN <Arrow /></a>{email && <a href={`mailto:${email}`}>EMAIL <Arrow /></a>}<a href={githubURL} target="_blank" rel="noreferrer">GET IN TOUCH <Arrow /></a></div></section>
    </main>
  </div>;
}

const styles = `
@font-face{font-family:'Sometype Mono';font-style:normal;font-weight:400 700;font-display:block;src:url('${fontURL}') format('woff2')}
html.lenis,html.lenis body{height:auto}.lenis.lenis-smooth{scroll-behavior:auto!important}.lenis.lenis-stopped{overflow:clip}
body:has(.phosphor){overflow-x:clip;background:#101010}body:has(.phosphor)>.isolate>header,body:has(.phosphor)>.isolate>footer,body:has(.phosphor)>button{display:none!important}
.phosphor{--bg:#101010;--mid:#2f2b27;--crt:#4a2410;--accent:#ff8a3d;--text:#f2ede6;--dim:rgba(242,237,230,.72);--line:rgba(242,237,230,.2);--pad:clamp(18px,2.2vw,34px);--small:max(10.5px,.86vw);--vh:1vh;color:var(--text);background:var(--bg);font-family:'Sometype Mono',ui-monospace,monospace;text-transform:uppercase;-webkit-font-smoothing:antialiased}
.phosphor *,.phosphor *::before,.phosphor *::after{box-sizing:border-box;margin:0;padding:0}.phosphor a{color:inherit;text-decoration:none}.phosphor button{color:inherit;font:inherit;background:none;border:0;cursor:pointer}.phosphor .w,.phosphor .c{display:inline-block;white-space:pre}.ph-arrow{width:1.05em;height:1.05em;display:inline-block;vertical-align:-.17em;stroke:currentColor;stroke-width:1.5;stroke-linecap:square}.ph-face{width:.78em;height:.78em;display:inline-block;margin:0 .08em;vertical-align:baseline;shape-rendering:crispEdges}
.ph-nav{position:fixed;top:0;left:0;right:0;z-index:50;padding:0 var(--pad);display:flex;justify-content:space-between;align-items:flex-start;pointer-events:none}.ph-nav>*{pointer-events:auto}.nav-left{display:flex;gap:22px;align-items:center;padding-top:16px}.logo{font-weight:700;font-size:clamp(20px,1.85vw,27px);letter-spacing:-.045em;line-height:1}.powered{font-size:max(8.5px,.68vw);line-height:1.35;letter-spacing:.04em;border-left:1px solid var(--line);padding-left:22px!important}.menu{position:absolute;left:50%;transform:translateX(-50%)}.menu-tab{width:clamp(108px,8.2vw,118px);height:48px;display:flex;align-items:center;justify-content:center;gap:10px;border:1px solid var(--line)!important;border-top:0!important;border-radius:0 0 10px 10px;background:var(--bg)!important;font-size:var(--small)!important}.burger{width:9px;height:7px;display:grid;gap:2px}.burger i{height:1px;background:currentColor}.menu-dropdown{position:absolute;top:47px;min-width:200px;left:50%;transform:translateX(-50%);background:var(--bg);border:1px solid var(--line);border-radius:0 0 10px 10px;padding:10px 0!important;visibility:hidden;opacity:0;transition:opacity .2s}.menu.open .menu-dropdown{visibility:visible;opacity:1}.menu-dropdown a{padding:9px 18px!important;display:flex;justify-content:space-between;gap:16px;font-size:var(--small);white-space:nowrap}.menu-dropdown a:hover,.explore:hover,.logo:hover{color:var(--accent)}.explore{padding-top:22px!important;font-size:var(--small);letter-spacing:.04em;white-space:nowrap}.explore .ph-arrow{margin-left:.3em}
.community{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:45;height:50px;padding:0 26px!important;display:flex;align-items:center;gap:18px;background:var(--bg);border:1px solid var(--line);border-radius:12px;font-size:var(--small);white-space:nowrap}.community a{width:17px;height:17px;display:block}.community a:hover{color:var(--accent)}.community svg{width:100%;height:100%}
.cursor-bubble{position:fixed;top:0;left:0;z-index:90;pointer-events:none;opacity:0;scale:.6;transform-origin:0 0;transition:opacity .35s,scale .45s cubic-bezier(.2,.9,.25,1.2);white-space:nowrap}.cursor-bubble.visible{opacity:1;scale:1}.cursor-bubble::before{content:"";position:absolute;inset:0;background:rgba(16,16,16,.82);border:1px solid rgba(255,138,61,.7);border-radius:50px;backdrop-filter:blur(6px);z-index:-1}.cursor-bubble{padding:9px 14px!important;font-size:var(--small);letter-spacing:.06em;display:flex;gap:7px;align-items:center}.cursor-bubble i{width:6px;height:6px;border-radius:50%;background:var(--accent);box-shadow:0 0 8px var(--accent)}
.loader{position:fixed;inset:0;z-index:100;background:var(--bg);display:grid;place-items:center}.loader-visual{width:min(420px,78vw);font-size:var(--small);letter-spacing:.04em;opacity:0}.loader-row{display:flex;justify-content:space-between;margin-bottom:12px!important}.loader-row strong{font-weight:700;font-size:1.25em;letter-spacing:-.02em}.loader-percent{color:var(--accent);font-weight:700}.loader-bar{height:12px;display:grid;grid-template-columns:repeat(25,1fr);gap:3px}.loader-segment{background:var(--accent);transform:skewX(-18deg);opacity:0}.loader-line{color:var(--dim);margin-top:12px!important}
.home-header{position:fixed;inset:0;z-index:30;overflow:hidden;background:#0b0908}.loop-video,.dive-video,.return-video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.loop-shade,.dive-shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(10,8,7,.72) 0%,rgba(10,8,7,.25) 42%,rgba(10,8,7,0) 60%),linear-gradient(0deg,rgba(10,8,7,.85) 0%,rgba(10,8,7,0) 30%),linear-gradient(180deg,rgba(10,8,7,.7) 0%,rgba(10,8,7,0) 18%)}.loop-shade{z-index:1}.grain{position:absolute;inset:-50%;z-index:2;opacity:.07;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");animation:grain 1s steps(6) infinite}.crt-boot{position:absolute;z-index:2;text-transform:none;line-height:1.62;color:#ffc48a;letter-spacing:.01em;white-space:pre;text-shadow:0 0 6px rgba(255,120,40,.85),0 0 18px rgba(255,90,20,.45);pointer-events:none}.boot-prompt{color:#ff7a2a}.boot-cursor{animation:blink 1s steps(1) infinite}.hero-click{position:absolute;inset:0;z-index:3;width:100%;height:100%}.headline{position:absolute;top:calc(58px + 3.6vw);left:0;right:0;z-index:6;font-size:8.4vw;font-weight:700;line-height:.94;letter-spacing:-.055em;pointer-events:none}.headline-line{display:block;padding-left:calc(var(--pad) + .2vw)!important;width:100%;white-space:nowrap}.corner-copy{position:absolute;right:calc(var(--pad) + 12px);bottom:calc(86px + 1.6vw);font-size:var(--small);line-height:1.45;letter-spacing:.04em;z-index:6;pointer-events:none}.skip-intro{position:absolute;left:var(--pad);bottom:44px;z-index:6;font-size:var(--small);white-space:nowrap}.skip-intro::after{content:"";position:absolute;left:0;right:-40px;bottom:-12px;height:1px;background:rgba(242,237,230,.5)}.skip-intro:hover{color:var(--accent)}.hero-hairline{position:absolute;bottom:39px;left:0;right:0;height:1px;background:var(--line);z-index:6;pointer-events:none}.dive-wrap{position:absolute;inset:0;z-index:5;opacity:0;visibility:hidden;background:#140602}.return-video{visibility:hidden}.dive-shade{z-index:2}
.stage-wrap{position:relative}.stage{position:sticky;top:0;height:100vh;height:100lvh;overflow:hidden;background:#200a02}.crt-bg{position:absolute;inset:0;background:center/cover no-repeat}.crt-bg::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.18) 0 2px,transparent 2px 4px);mix-blend-mode:multiply;animation:scan 7s linear infinite}.crt-glow{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 45%,rgba(255,120,40,.12),transparent 60%);animation:flicker 3.2s infinite}.about-statement{position:absolute;inset:0;display:grid;place-content:center;text-align:center;padding:0 var(--pad)!important;font-size:3.75vw;font-weight:500;line-height:.95;letter-spacing:-.045em;color:#ffe6cf;text-shadow:0 0 .18em rgba(255,110,30,.7),0 0 .6em rgba(255,90,20,.35);max-width:84vw;margin:auto!important}.about-statement strong{color:#ffb36b;font-weight:700}.about-statement .ph-arrow{width:.78em;height:.78em;margin:0 .08em}.scene{position:absolute;left:0;top:0;width:50%;height:100%;background:radial-gradient(ellipse at 50% 55%,rgba(255,110,30,.13),transparent 63%);transform:translateX(-100%)}.scene canvas{width:100%;height:100%;display:block}.stage-scroll{position:relative;margin-top:-100vh!important;pointer-events:none}.about-spacer{height:100vh}.how{position:relative}.offer-step{height:100vh;position:relative}.offer-step:first-child{height:200vh}.offer-panel{position:sticky;top:0;height:100vh;margin-left:50%!important;width:50%;background:var(--bg);border-left:1px solid rgba(242,237,230,.08);padding:76px calc(var(--pad) + 2px) 0 48px!important;display:flex;flex-direction:column;pointer-events:auto;overflow:hidden}.panel-title{font-size:clamp(12px,1.2vw,17px);letter-spacing:.03em}.panel-rule{margin-top:18px!important;height:1px;background:var(--line);position:relative}.slashes{position:absolute;right:0;top:-11px;display:flex;gap:5px;padding-left:14px!important;background:var(--bg)}.slashes i{width:clamp(16px,1.5vw,22px);height:clamp(15px,1.55vw,23px);border:2px solid var(--text);transform:skewX(-28deg)}.slashes i.active{background:var(--text)}.panel-scroll{margin-top:calc(7.5 * var(--vh))!important;font-size:var(--small);align-self:flex-end;white-space:nowrap}.panel-scroll:hover{color:var(--accent)}.panel-scroll::after{content:"";position:absolute;height:1px;background:var(--line);left:4.3vw;right:0;margin-top:1.5em}.panel-content{display:grid;grid-template-columns:4.3vw 1fr;margin-top:calc(3.6 * var(--vh))!important}.panel-number{font-size:clamp(20px,2.3vw,33px);font-weight:500}.panel-word{font-size:13.4vw;line-height:.86;font-weight:700;letter-spacing:-.07em;white-space:nowrap}.panel-copy{font-size:clamp(14px,1.55vw,22px);line-height:1.42;letter-spacing:.02em;margin-top:calc(4.6 * var(--vh))!important;max-width:30em}.bottom-track{display:none}
.credits{position:relative;background:var(--bg);padding:clamp(80px,10.5vw,150px) 0 140px!important;overflow:hidden;z-index:3}.credits-heading{text-align:center;font-size:7.9vw;font-weight:700;line-height:.9;letter-spacing:-.05em}.marquee{margin:clamp(28px,3vw,44px) var(--pad) 0!important;height:46px;border-top:1px solid var(--line);border-bottom:1px solid var(--line);overflow:hidden}.marquee-strip{width:100%;height:100%;display:flex;white-space:nowrap}.marquee-content{display:flex;align-items:center;flex-shrink:0}.marquee-content span{font-size:clamp(12px,1.18vw,17px);letter-spacing:.16em;padding:0 2.3vw!important}.marquee-content i{font-style:normal;opacity:.6}.flickity-carousel{margin-top:clamp(28px,3vw,44px)!important}.flickity-carousel::after{content:"flickity";display:none}.flickity-carousel .flickity-viewport{overflow:visible}.poster-cell{width:42.7vw;margin:0 1.4vw!important;transform-origin:center;opacity:.8}.poster-cell.is-selected{opacity:1}.poster-art{aspect-ratio:960/590;border-radius:12px;border:1px solid rgba(255,138,61,.4);background-color:#1a1512;background-size:213.333% auto;box-shadow:0 30px 60px -30px rgba(0,0,0,.8);background-repeat:no-repeat}.poster-art.bit{background-position:3.40% 3.51%}.poster-art.ram{background-position:96.69% 3.51%}.poster-art.signal{background-position:3.40% 94.03%}.poster-art.null{background-position:96.69% 94.03%}.poster-meta{display:flex;justify-content:space-between;margin-top:14px!important;font-size:var(--small);letter-spacing:.06em;color:var(--dim);opacity:0;transition:opacity .4s;gap:10px}.poster-cell.is-selected .poster-meta{opacity:1}
@keyframes grain{0%,100%{transform:translate(0)}20%{transform:translate(-4%,3%)}40%{transform:translate(3%,-5%)}60%{transform:translate(-6%,-2%)}80%{transform:translate(5%,4%)}}@keyframes blink{50%{opacity:0}}@keyframes scan{to{background-position:0 160px}}@keyframes flicker{0%,100%{opacity:.85}47%{opacity:1}49%{opacity:.7}52%{opacity:1}}
.about-statement{display:flex;flex-wrap:wrap;justify-content:center;align-content:center;align-items:baseline;gap:0 .22em}.about-statement .w{white-space:pre}.bottom-track .offer-panel{transform:none;left:calc(var(--track,0) * -100%)}
@media(max-width:990px){.powered,.explore>span{display:none}.community{height:44px;gap:14px}.cursor-bubble{display:none}.headline{font-size:12.6vw;top:calc(84px + 4vw)}.corner-copy{left:var(--pad);right:auto;bottom:150px}.skip-intro{bottom:100px}.hero-hairline{bottom:86px}.about-statement{font-size:6.4vw;max-width:92vw}.scene{width:100%;height:50%}.bottom-track{display:flex;position:absolute;top:48%;bottom:0;left:0;right:0;background:var(--bg);border-top:1px solid var(--line);overflow:hidden;z-index:2}.bottom-track .offer-panel{position:relative;top:auto;flex:0 0 100%;width:100%;height:100%;margin:0!important;border:0;padding:18px var(--pad) 0!important;transform:translateX(calc(var(--track,0) * -100%))}.panel-word{font-size:20vw}.panel-content{grid-template-columns:9vw 1fr}.panel-scroll{margin-top:calc(3 * var(--vh))!important}.panel-copy{margin-top:calc(2.5 * var(--vh))!important}.credits-heading{font-size:11vw}.poster-cell{width:66vw}}
@media(max-width:560px){.community>span{display:none}.headline{font-size:14.6vw}.corner-copy{bottom:146px;font-size:10.5px}.about-statement{font-size:7.6vw}.panel-word{font-size:24vw}.panel-copy{font-size:13px}.credits-heading{font-size:12.4vw}.poster-cell{width:70vw}}
@media(prefers-reduced-motion:reduce){.grain,.crt-bg::after,.crt-glow,.boot-cursor{animation:none!important}.cursor-bubble{transition:none}}
@media(max-width:990px){.bottom-track .offer-panel{transform:none!important;left:calc(var(--track,0) * -100%)}}
.logo{white-space:nowrap}.logo:hover{color:#ff8a3d}.headline-line:nth-child(2){color:#ff8a3d}.hero-actions{position:absolute;top:calc(65px + 20.6vw);left:calc(var(--pad) + .2vw);z-index:6;display:flex;gap:12px;flex-wrap:wrap}.hero-actions a{display:inline-flex;align-items:center;gap:8px;border:1px solid rgba(255,138,61,.65);background:#101010d9;border-radius:8px;padding:10px 13px!important;font-size:var(--small);white-space:nowrap}.hero-actions a:first-child{background:var(--accent);color:#101010;font-weight:700}.hero-actions a:hover{background:var(--text);color:var(--bg)}.hero-portrait{position:absolute;left:var(--pad);bottom:115px;width:clamp(115px,14vw,185px);height:auto;aspect-ratio:1.15;object-fit:cover;object-position:50% 43%;border-radius:12px;border:1px solid rgba(255,138,61,.55);z-index:6;pointer-events:none}.about-bio{position:absolute;left:50%;bottom:15%;transform:translateX(-50%);width:min(590px,72vw);text-align:center;z-index:1}.about-bio h2{font-size:clamp(13px,1.4vw,20px);color:#ffb36b;margin-bottom:12px!important}.about-bio p{font-size:clamp(11px,1.05vw,15px);line-height:1.65;color:var(--dim);text-transform:none}.poster-art{position:relative;display:grid;place-content:center;text-align:center;isolation:isolate}.poster-art::after{content:"";position:absolute;inset:0;background:linear-gradient(145deg,rgba(16,16,16,.78),rgba(16,16,16,.28));z-index:-1;border-radius:inherit}.project-number{font-size:clamp(30px,4vw,64px);font-weight:700;color:#ff8a3d;line-height:1}.project-name{font-size:clamp(13px,2vw,28px);font-weight:700;margin-top:8px!important}.poster-meta{display:block;font-size:var(--small);line-height:1.5}.poster-meta h3{font-size:clamp(13px,1.3vw,19px);color:var(--text);margin-bottom:7px!important}.poster-meta p{text-transform:none;max-width:45ch}.project-tags{display:flex;gap:7px;flex-wrap:wrap;margin-top:10px!important}.project-tags span{padding:3px 7px!important;border:1px solid var(--line);border-radius:15px;font-size:.8em;white-space:nowrap}.contact{background:var(--bg);padding:0 var(--pad) 125px!important;text-align:center}.contact-heading{font-size:clamp(28px,5vw,65px);font-weight:700;letter-spacing:-.05em}.contact p{font-size:var(--small);color:var(--dim);margin:18px auto!important;text-transform:none;max-width:52ch;line-height:1.65}.contact-links{display:flex;justify-content:center;gap:12px;flex-wrap:wrap}.contact-links a{border:1px solid var(--line);padding:10px 15px!important;border-radius:8px;font-size:var(--small)}.contact-links a:hover{border-color:var(--accent);color:var(--accent)}
@media(max-width:990px){.hero-actions{top:calc(90px + 30vw)}.hero-portrait{display:none}.about-bio{bottom:16%;width:85vw}.about-bio p{font-size:11px}.poster-meta{font-size:11px}.credits{padding-bottom:95px!important}}
@media(max-width:560px){.hero-actions{top:calc(90px + 32vw);gap:7px}.hero-actions a{padding:8px!important;font-size:9px}.about-bio{bottom:13%}.contact{padding-bottom:95px!important}}
.headline-line:nth-child(2){color:#59ff83}
.hero-click{inset:auto;left:40.1%;top:31.94%;width:21.09%;height:28.24%;border-radius:14% / 20%}.hero-click:focus-visible{outline:1px solid var(--accent);outline-offset:5px}
.dive-wrap{pointer-events:none}
.hero-actions a{border-color:rgba(255,138,61,.65)}.hero-actions a:first-child{background:#101010d9;color:var(--text)}.hero-actions a:hover{background:var(--accent);border-color:var(--accent);color:#101010}
.menu-tab{border-color:rgba(255,138,61,.65)!important}.menu-tab:hover,.menu.open .menu-tab{border-color:var(--accent)!important}.menu-dropdown{border-color:rgba(255,138,61,.65)}
`;

import * as THREE from "three";

const canvas = document.querySelector("#space-scene");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function createSpaceScene() {
  if (!canvas) return;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  } catch (error) {
    canvas.setAttribute("aria-hidden", "true");
    canvas.parentElement.classList.add("scene-fallback");
    return;
  }
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 0, 9);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  scene.add(new THREE.AmbientLight(0x8e9bdc, 1.45));
  const keyLight = new THREE.PointLight(0xb5a1ff, 105, 30);
  keyLight.position.set(-3.8, 3.2, 5);
  scene.add(keyLight);
  const rimLight = new THREE.PointLight(0x62d9ed, 65, 25);
  rimLight.position.set(4, -2.5, -1);
  scene.add(rimLight);

  const planetGroup = new THREE.Group();
  scene.add(planetGroup);
  const planet = new THREE.Mesh(
    new THREE.SphereGeometry(1.63, 72, 72),
    new THREE.MeshPhysicalMaterial({ color: 0x6455a5, roughness: 0.72, metalness: 0.12, clearcoat: 0.34, clearcoatRoughness: 0.62 })
  );
  planetGroup.add(planet);
  planetGroup.add(new THREE.Mesh(
    new THREE.SphereGeometry(1.72, 64, 64),
    new THREE.MeshBasicMaterial({ color: 0x9d8cff, transparent: true, opacity: 0.095, side: THREE.BackSide })
  ));
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(2.05, 2.075, 160),
    new THREE.MeshBasicMaterial({ color: 0xa99aff, transparent: true, opacity: 0.48, side: THREE.DoubleSide })
  );
  ring.rotation.set(1.12, 0.24, -0.34);
  planetGroup.add(ring);
  const outerRing = new THREE.Mesh(
    new THREE.RingGeometry(2.48, 2.495, 160),
    new THREE.MeshBasicMaterial({ color: 0x6fd8e9, transparent: true, opacity: 0.23, side: THREE.DoubleSide })
  );
  outerRing.rotation.copy(ring.rotation);
  planetGroup.add(outerRing);
  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 32, 32),
    new THREE.MeshStandardMaterial({ color: 0x9dcbd7, roughness: 0.82, metalness: 0.08 })
  );
  moon.position.set(2.05, 1.28, 0.6);
  planetGroup.add(moon);

  const starCount = 950;
  const positions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i += 1) {
    const radius = 3.2 + Math.random() * 8.5;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi) - 1.5;
  }
  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const stars = new THREE.Points(
    starGeometry,
    new THREE.PointsMaterial({ color: 0xdce5ff, size: 0.026, transparent: true, opacity: 0.78, sizeAttenuation: true })
  );
  scene.add(stars);

  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  canvas.addEventListener("pointermove", (event) => {
    const bounds = canvas.getBoundingClientRect();
    pointer.targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.34;
    pointer.targetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.2;
  }, { passive: true });

  const resize = () => {
    const width = Math.max(1, canvas.clientWidth);
    const height = Math.max(1, canvas.clientHeight);
    camera.aspect = width / height;
    camera.position.z = width < 520 ? 10.5 : 9;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  };
  resize();
  window.addEventListener("resize", resize, { passive: true });

  let frame = 0;
  let animationId = 0;
  let running = false;
  const render = () => {
    if (!running) return;
    if (!reducedMotion) animationId = window.requestAnimationFrame(render);
    frame += 1;
    if (!reducedMotion) {
      planet.rotation.y += 0.0018;
      ring.rotation.z += 0.00028;
      moon.position.x = Math.cos(frame * 0.003) * 2.08;
      moon.position.y = Math.sin(frame * 0.003) * 1.3;
      stars.rotation.y += 0.000045;
      pointer.x += (pointer.targetX - pointer.x) * 0.025;
      pointer.y += (pointer.targetY - pointer.y) * 0.025;
      planetGroup.rotation.y = pointer.x;
      planetGroup.rotation.x = -pointer.y;
    }
    renderer.render(scene, camera);
  };
  const start = () => {
    if (running) return;
    running = true;
    render();
  };
  const stop = () => {
    running = false;
    window.cancelAnimationFrame(animationId);
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });
  start();
}

function initNavigation() {
  const header = document.querySelector(".site-header");
  const menuButton = document.querySelector("#menu-toggle");
  const nav = document.querySelector("#nav");
  const links = [...document.querySelectorAll(".nav a")];
  const closeMenu = () => {
    nav?.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation");
  };
  menuButton?.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    nav?.classList.toggle("open", isOpen);
  });
  links.forEach((link) => link.addEventListener("click", closeMenu));
  const updateHeader = () => header?.classList.toggle("scrolled", window.scrollY > 24);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
  if ("IntersectionObserver" in window) {
    const sections = [...document.querySelectorAll("main section[id]")];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          const active = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
    sections.forEach((section) => observer.observe(section));
  }
}

function initReveals() {
  const targets = document.querySelectorAll(
    ".section-kicker, .intro-grid, .about-stats, .journey-head, .timeline-item, .skills-head, .skill-card, .projects-head, .project-card, .all-projects, .contact h2, .contact-copy"
  );
  targets.forEach((target) => target.classList.add("reveal"));
  if (reducedMotion || !("IntersectionObserver" in window)) {
    targets.forEach((target) => target.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  targets.forEach((target) => observer.observe(target));
}

function initFooter() {
  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());
}

createSpaceScene();
initNavigation();
initReveals();
initFooter();

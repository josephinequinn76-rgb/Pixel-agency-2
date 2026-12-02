import React, { useEffect, useRef, useState } from 'react';
import { Bomb, Layers, RotateCcw, Sparkles } from 'lucide-react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface CubeNode {
  group: THREE.Group;
  bodyMesh: THREE.Mesh;
  edgeLines: THREE.LineSegments;
  edgeMat: THREE.LineBasicMaterial;
  basePos: THREE.Vector3;
  explodeDir: THREE.Vector3;
  spinAxis: THREE.Vector3;
  currentOffset: THREE.Vector3;
  velocity: THREE.Vector3;
  hoverAmount: number;
  shockwaveEnergy: number;
  phase: number;
  isGlass: boolean;
  isCore: boolean;
  baseEdgeHex: number;
}

// Pre-allocated math helpers outside the render loop (zero per-frame GC)
const _targetPos = new THREE.Vector3();
const _force = new THREE.Vector3();
const _deltaPos = new THREE.Vector3();
const _pointerNdc = new THREE.Vector2(99, 99);
const _hoverColor = new THREE.Color(0x66a3ff);
const _explodeEdgeColor = new THREE.Color(0x9eff5a);
const _baseColorTmp = new THREE.Color();

function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#181b24';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 2) {
      const shade = 20 + Math.floor(Math.sin(y * 0.45) * 8 + (y % 5) * 2.5);
      ctx.fillStyle = `rgb(${shade}, ${shade + 4}, ${shade + 12})`;
      ctx.fillRect(0, y, 256, 1);
    }
    for (let i = 0; i < 600; i++) {
      const x = (i * 73) % 256;
      const y = (i * 41) % 256;
      const w = 12 + (i % 28);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.12)';
      ctx.fillRect(x, y, w, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createParticleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.35, 'rgba(128,176,255,0.75)');
    grad.addColorStop(1, 'rgba(0,71,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const InteractivePixelMatrix: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasMountRef = useRef<HTMLDivElement>(null);

  const [isHolding, setIsHolding] = useState(false);
  const [explodeLocked, setExplodeLocked] = useState(false);
  const [statusLabel, setStatusLabel] = useState('Interactive 3D Matrix');

  const interactionRef = useRef({
    holding: false,
    explodeLocked: false,
    pointerInside: false,
    pointerX: 0,
    pointerY: 0,
    lastInteractionTime: 0,
    shockwaveTrigger: 0,
    hoveredIndex: -1,
  });

  useEffect(() => {
    interactionRef.current.explodeLocked = explodeLocked;
    if (explodeLocked) {
      setStatusLabel('Matrix Exploded');
    } else if (!interactionRef.current.holding) {
      setStatusLabel('Interactive 3D Matrix');
    }
  }, [explodeLocked]);

  useEffect(() => {
    const mountEl = canvasMountRef.current;
    const wrapperEl = containerRef.current;
    if (!mountEl || !wrapperEl) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Detect software WebGL cleanly from GPU renderer string
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x090b10, 1);

    const initWidth = Math.max(mountEl.clientWidth || wrapperEl.clientWidth, 300);
    const initHeight = Math.max(mountEl.clientHeight || wrapperEl.clientHeight, 320);
    renderer.setSize(initWidth, initHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    mountEl.innerHTML = '';
    mountEl.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x090b10);
    scene.fog = new THREE.FogExp2(0x090b10, 0.045);

    const camera = new THREE.PerspectiveCamera(40, initWidth / initHeight, 0.1, 100);
    camera.position.set(4.5, 3.3, 6.2);
    camera.lookAt(0, 0, 0);

    // Studio environment reflection via RoomEnvironment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // 3-point warm/cool studio lighting rig + dynamic cobalt core light
    const hemiLight = new THREE.HemisphereLight(0x88b4ff, 0x161820, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.4);
    keyLight.position.set(5, 7, 6);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.left = -4;
      keyLight.shadow.camera.right = 4;
      keyLight.shadow.camera.top = 4;
      keyLight.shadow.camera.bottom = -4;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x0055ff, 2.6);
    rimLight.position.set(-6, -2, -5);
    scene.add(rimLight);

    const accentLimeLight = new THREE.PointLight(0x84ff4d, 1.6, 18, 1.8);
    accentLimeLight.position.set(3.5, 4.2, -3.2);
    scene.add(accentLimeLight);

    const coreLight = new THREE.PointLight(0x1f6bff, 3.2, 12, 1.5);
    coreLight.position.set(0, 0, 0);
    scene.add(coreLight);

    // Textures
    const brushedTex = createBrushedMetalTexture();
    brushedTex.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
    const particleTex = createParticleTexture();

    // Materials
    const metalMat = new THREE.MeshPhysicalMaterial({
      color: 0x1d222d,
      map: brushedTex,
      metalness: 0.9,
      roughness: 0.24,
      anisotropy: 0.75,
      clearcoat: 0.45,
      clearcoatRoughness: 0.18,
    });

    const matteObsidianMat = new THREE.MeshPhysicalMaterial({
      color: 0x11141c,
      metalness: 0.55,
      roughness: 0.52,
      clearcoat: 0.2,
    });

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xdbeafe,
      metalness: 0.02,
      roughness: 0.06,
      transmission: isSoftwareGl ? 0 : 0.9,
      transparent: true,
      opacity: isSoftwareGl ? 0.34 : 0.96,
      ior: 1.54,
      thickness: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      depthWrite: !isSoftwareGl,
    });

    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0047ff,
      emissive: 0x0055ff,
      emissiveIntensity: 2.0,
      metalness: 0.4,
      roughness: 0.18,
    });

    // Shared geometries
    const cubeGeo = new THREE.BoxGeometry(0.76, 0.76, 0.76);
    const coreGeo = new THREE.BoxGeometry(0.66, 0.66, 0.66);
    const edgesGeo = new THREE.EdgesGeometry(cubeGeo, 15);
    const coreEdgesGeo = new THREE.EdgesGeometry(coreGeo, 15);
    const ringGeo = new THREE.TorusGeometry(1.45, 0.014, 12, 72);
    const innerRingGeo = new THREE.TorusGeometry(0.95, 0.012, 12, 64);

    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x4d88ff,
      transparent: true,
      opacity: 0.32,
    });
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: 0x9eff5a,
      transparent: true,
      opacity: 0.28,
    });

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Architectural gimbal rings exposed prominently during explosion
    const outerRing = new THREE.Mesh(ringGeo, ringMat);
    outerRing.rotation.x = Math.PI / 3;
    rootGroup.add(outerRing);

    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.rotation.y = Math.PI / 4;
    rootGroup.add(innerRing);

    const cubesGroup = new THREE.Group();
    rootGroup.add(cubesGroup);

    const nodes: CubeNode[] = [];
    const hitTargets: THREE.Mesh[] = [];
    const spacing = 0.88;

    let idx = 0;
    for (let gx = -1; gx <= 1; gx++) {
      for (let gy = -1; gy <= 1; gy++) {
        for (let gz = -1; gz <= 1; gz++) {
          const isCore = gx === 0 && gy === 0 && gz === 0;
          const isCorner = Math.abs(gx) + Math.abs(gy) + Math.abs(gz) === 3;
          const isGlass = !isCore && (isCorner || (gx + gy + gz) % 4 === 1);

          const group = new THREE.Group();
          const basePos = new THREE.Vector3(gx * spacing, gy * spacing, gz * spacing);
          group.position.copy(basePos);

          const mat = isCore
            ? coreMat
            : isGlass
              ? glassMat
              : (idx % 2 === 0 ? metalMat : matteObsidianMat);

          const bodyMesh = new THREE.Mesh(isCore ? coreGeo : cubeGeo, mat);
          bodyMesh.castShadow = !isSoftwareGl && !isGlass;
          bodyMesh.receiveShadow = !isSoftwareGl && !isGlass;
          bodyMesh.userData.cubeIndex = idx;
          group.add(bodyMesh);

          // Sharp architectural edge lines (alternating electric lime & pixel cobalt)
          const useLimeTrim = isGlass || idx % 3 === 0;
          const baseEdgeHex = isCore ? 0xffffff : useLimeTrim ? 0x84e03c : 0x4d88ff;
          const edgeMat = new THREE.LineBasicMaterial({
            color: baseEdgeHex,
            transparent: true,
            opacity: isCore ? 0.95 : isGlass ? 0.82 : 0.72,
          });
          const edgeLines = new THREE.LineSegments(isCore ? coreEdgesGeo : edgesGeo, edgeMat);
          edgeLines.scale.setScalar(1.003);
          group.add(edgeLines);

          cubesGroup.add(group);
          hitTargets.push(bodyMesh);

          // Radial explosion vector with subtle asymmetric scatter
          const dir = new THREE.Vector3(gx, gy, gz);
          if (dir.lengthSq() === 0) {
            dir.set(0, 0.1, 0);
          } else {
            dir.normalize();
          }
          const radialMag = isCorner ? 1.95 : 1.35 + (idx % 3) * 0.22;
          const explodeDir = dir.multiplyScalar(radialMag);

          const spinAxis = new THREE.Vector3(
            Math.sin(idx * 1.7 + 0.5),
            Math.cos(idx * 2.3 + 0.9),
            Math.sin(idx * 3.1 + 1.4)
          ).normalize();

          nodes.push({
            group,
            bodyMesh,
            edgeLines,
            edgeMat,
            basePos,
            explodeDir,
            spinAxis,
            currentOffset: new THREE.Vector3(),
            velocity: new THREE.Vector3(),
            hoverAmount: 0,
            shockwaveEnergy: 0,
            phase: idx * 0.42,
            isGlass,
            isCore,
            baseEdgeHex,
          });
          idx++;
        }
      }
    }

    // Floating kinetic energy particles that burst outward on explosion
    const particleCount = 120;
    const pPositions = new Float32Array(particleCount * 3);
    const pBase = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 1.6 + Math.random() * 2.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const px = r * Math.sin(phi) * Math.cos(theta);
      const py = r * Math.sin(phi) * Math.sin(theta);
      const pz = r * Math.cos(phi);
      pBase[i * 3] = px;
      pBase[i * 3 + 1] = py;
      pBase[i * 3 + 2] = pz;
      pPositions[i * 3] = px;
      pPositions[i * 3 + 1] = py;
      pPositions[i * 3 + 2] = pz;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.14,
      map: particleTex,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycaster for hover + click shockwave
    const raycaster = new THREE.Raycaster();
    let lastRaycastMs = 0;

    const updatePointerCoords = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((clientY - rect.top) / rect.height) * 2 + 1;
      interactionRef.current.pointerX = nx;
      interactionRef.current.pointerY = ny;
      _pointerNdc.set(nx, ny);
    };

    const runRaycast = () => {
      if (!interactionRef.current.pointerInside) {
        interactionRef.current.hoveredIndex = -1;
        return;
      }
      raycaster.setFromCamera(_pointerNdc, camera);
      const hits = raycaster.intersectObjects(hitTargets, false);
      if (hits.length > 0) {
        const hitIdx = hits[0].object.userData.cubeIndex;
        interactionRef.current.hoveredIndex = typeof hitIdx === 'number' ? hitIdx : -1;
      } else {
        interactionRef.current.hoveredIndex = -1;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      interactionRef.current.pointerInside = true;
      interactionRef.current.lastInteractionTime = performance.now();
      updatePointerCoords(e.clientX, e.clientY);
      const now = performance.now();
      if (now - lastRaycastMs > 32) {
        lastRaycastMs = now;
        runRaycast();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      interactionRef.current.holding = true;
      interactionRef.current.pointerInside = true;
      interactionRef.current.lastInteractionTime = performance.now();
      setIsHolding(true);
      setStatusLabel('Matrix Exploded');
      updatePointerCoords(e.clientX, e.clientY);
      runRaycast();

      // Trigger radial shockwave impulse on click/press
      for (let i = 0; i < nodes.length; i++) {
        nodes[i].shockwaveEnergy = 1.0;
      }
    };

    const onPointerUp = () => {
      interactionRef.current.holding = false;
      setIsHolding(false);
      setStatusLabel(interactionRef.current.explodeLocked ? 'Matrix Exploded' : 'Interactive 3D Matrix');
    };

    const onPointerLeave = () => {
      interactionRef.current.pointerInside = false;
      interactionRef.current.holding = false;
      interactionRef.current.hoveredIndex = -1;
      setIsHolding(false);
      setStatusLabel(interactionRef.current.explodeLocked ? 'Matrix Exploded' : 'Interactive 3D Matrix');
    };

    const canvasEl = renderer.domElement;
    canvasEl.addEventListener('pointermove', onPointerMove);
    canvasEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    canvasEl.addEventListener('pointerleave', onPointerLeave);

    // ResizeObserver for crisp viewport sizing
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(Math.round(entry.contentRect.width), 280);
      const h = Math.max(Math.round(entry.contentRect.height), 280);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(wrapperEl);

    // Animation loop with software WebGL afterDraw pacing
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    let explodeLevel = 0;
    let rotVelY = 0.28;
    let rotXCurrent = 0.18;
    let rotYCurrent = -0.45;
    let lastShockCounter = interactionRef.current.shockwaveTrigger;

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;

      const rawDt = clock.getDelta();
      const dt = Math.min(rawDt, 0.05);
      const elapsed = clock.getElapsedTime();
      const state = interactionRef.current;

      // External shockwave button trigger
      if (state.shockwaveTrigger !== lastShockCounter) {
        lastShockCounter = state.shockwaveTrigger;
        for (let i = 0; i < nodes.length; i++) {
          nodes[i].shockwaveEnergy = 1.15;
          nodes[i].velocity.addScaledVector(nodes[i].explodeDir, 6.2);
        }
      }

      // Auto kinetic breathing burst when idle so the matrix always showcases explode motion
      const idleSeconds = (performance.now() - state.lastInteractionTime) / 1000;
      const autoCycle = !prefersReducedMotion && idleSeconds > 2.2
        ? Math.pow(Math.max(0, Math.sin(elapsed * 0.9)), 6) * 0.65
        : 0;

      const activeExplodeTarget =
        state.holding || state.explodeLocked
          ? 1.0
          : Math.max(0.06, autoCycle);

      explodeLevel = THREE.MathUtils.damp(explodeLevel, activeExplodeTarget, 6.5, dt);

      // Smooth root rotation responding to pointer + continuous spin
      const targetTiltX = state.pointerInside ? state.pointerY * 0.45 : Math.sin(elapsed * 0.55) * 0.14;
      const targetSpinBoost = state.holding ? 1.15 : state.explodeLocked ? 0.42 : 0.28;
      rotVelY = THREE.MathUtils.damp(rotVelY, targetSpinBoost, 4.0, dt);

      if (!prefersReducedMotion) {
        rotYCurrent += rotVelY * dt + (state.pointerInside ? state.pointerX * 0.75 * dt : 0);
        rotXCurrent = THREE.MathUtils.damp(rotXCurrent, 0.16 + targetTiltX, 4.5, dt);
      }

      rootGroup.rotation.y = rotYCurrent;
      rootGroup.rotation.x = rotXCurrent;
      rootGroup.position.y = prefersReducedMotion ? 0 : Math.sin(elapsed * 1.15) * 0.09;

      // Gimbal ring animations
      outerRing.rotation.z = elapsed * (0.45 + explodeLevel * 0.9);
      outerRing.scale.setScalar(0.75 + explodeLevel * 0.65);
      ringMat.opacity = 0.14 + explodeLevel * 0.52;

      innerRing.rotation.x = -elapsed * (0.65 + explodeLevel * 1.1);
      innerRing.scale.setScalar(0.65 + explodeLevel * 0.55);
      innerRingMat.opacity = 0.12 + explodeLevel * 0.55;

      // Dynamic core lighting & camera subtle push on explosion
      coreLight.intensity = 2.4 + explodeLevel * 5.2 + Math.sin(elapsed * 4.5) * 0.4;
      coreMat.emissiveIntensity = 1.6 + explodeLevel * 2.4;

      const targetCamZ = 6.2 + explodeLevel * 1.25;
      camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCamZ, 4.0, dt);

      // Update each of the 27 cubes with second-order spring physics
      const stiffness = state.holding ? 135 : 95;
      const damping = state.holding ? 12 : 11;

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        const isHovered = state.hoveredIndex === i;
        node.hoverAmount = THREE.MathUtils.damp(node.hoverAmount, isHovered ? 1 : 0, 10, dt);
        node.shockwaveEnergy = THREE.MathUtils.damp(node.shockwaveEnergy, 0, 4.5, dt);

        const waveOffset = prefersReducedMotion
          ? 0
          : Math.sin(elapsed * 2.1 + node.phase) * (0.045 + explodeLevel * 0.14);

        const totalSpread =
          explodeLevel + node.hoverAmount * 0.42 + node.shockwaveEnergy * 0.85;

        _targetPos
          .copy(node.explodeDir)
          .multiplyScalar(totalSpread + waveOffset);

        // Second-order spring kinematics
        _deltaPos.copy(node.currentOffset).sub(_targetPos);
        _force.copy(_deltaPos).multiplyScalar(-stiffness);
        _force.addScaledVector(node.velocity, -damping);
        node.velocity.addScaledVector(_force, dt);
        node.currentOffset.addScaledVector(node.velocity, dt);

        node.group.position.copy(node.basePos).add(node.currentOffset);

        // Dynamic tilt / spin as cubes explode outward
        if (!node.isCore && !prefersReducedMotion) {
          const rotAmount = totalSpread * 0.85 + Math.sin(elapsed * 1.6 + node.phase) * 0.08;
          node.group.rotation.set(
            node.spinAxis.x * rotAmount,
            node.spinAxis.y * rotAmount,
            node.spinAxis.z * rotAmount
          );
        } else if (node.isCore && !prefersReducedMotion) {
          node.group.rotation.y = elapsed * 1.4;
          node.group.rotation.x = elapsed * 0.9;
        }

        // Scale pop on hover & core pulse
        const targetScale = node.isCore
          ? 1 + explodeLevel * 0.22 + Math.sin(elapsed * 4) * 0.05
          : 1 + node.hoverAmount * 0.14 - explodeLevel * 0.04;
        node.group.scale.setScalar(targetScale);

        // Edge highlight color interpolation on hover/explode
        _baseColorTmp.setHex(node.baseEdgeHex);
        if (explodeLevel > 0.25) {
          _baseColorTmp.lerp(_explodeEdgeColor, Math.min(1, (explodeLevel - 0.25) * 0.55));
        }
        if (node.hoverAmount > 0.02) {
          _baseColorTmp.lerp(_hoverColor, node.hoverAmount * 0.85);
        }
        node.edgeMat.color.copy(_baseColorTmp);
        node.edgeMat.opacity = Math.min(1, 0.65 + explodeLevel * 0.3 + node.hoverAmount * 0.35);
      }

      // Animate particle burst expansion
      const posAttr = particleGeo.attributes.position as THREE.BufferAttribute;
      const expandFactor = 1 + explodeLevel * 0.85;
      for (let i = 0; i < particleCount; i++) {
        const bx = pBase[i * 3];
        const by = pBase[i * 3 + 1];
        const bz = pBase[i * 3 + 2];
        const drift = prefersReducedMotion ? 0 : Math.sin(elapsed * 1.3 + i) * 0.14;
        posAttr.setXYZ(
          i,
          bx * expandFactor + drift,
          by * expandFactor + Math.cos(elapsed + i * 0.7) * 0.12,
          bz * expandFactor
        );
      }
      posAttr.needsUpdate = true;
      particles.rotation.y = elapsed * 0.14;
      particleMat.opacity = 0.55 + explodeLevel * 0.45;

      renderer.render(scene, camera);

      if (prefersReducedMotion) {
        return; // Render single static frame if reduced motion is requested
      }
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      canvasEl.removeEventListener('pointermove', onPointerMove);
      canvasEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      canvasEl.removeEventListener('pointerleave', onPointerLeave);

      cubeGeo.dispose();
      coreGeo.dispose();
      edgesGeo.dispose();
      coreEdgesGeo.dispose();
      ringGeo.dispose();
      innerRingGeo.dispose();
      particleGeo.dispose();

      metalMat.dispose();
      matteObsidianMat.dispose();
      glassMat.dispose();
      coreMat.dispose();
      ringMat.dispose();
      innerRingMat.dispose();
      particleMat.dispose();
      nodes.forEach((n) => n.edgeMat.dispose());

      brushedTex.dispose();
      particleTex.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, []);

  const triggerShockwave = () => {
    interactionRef.current.shockwaveTrigger += 1;
    interactionRef.current.lastInteractionTime = performance.now();
    setStatusLabel('Shockwave Pulse');
    window.setTimeout(() => {
      setStatusLabel(interactionRef.current.explodeLocked ? 'Matrix Exploded' : 'Interactive 3D Matrix');
    }, 900);
  };

  return (
    <div
      ref={containerRef}
      className="group relative flex min-h-[360px] w-full select-none flex-col justify-between overflow-hidden rounded-lg border border-[#0a0a0d] bg-[#090b10] shadow-[14px_14px_0px_0px_rgba(0,71,255,0.14)] lg:min-h-[490px]"
    >
      {/* Dedicated isolated WebGL canvas container */}
      <div
        ref={canvasMountRef}
        aria-label="Interactive 3D exploding pixel cube matrix"
        className="absolute inset-0 cursor-grab active:cursor-grabbing"
      />

      {/* Top HUD Row (solid/rgba surface — no backdrop-blur over WebGL) */}
      <div className="pointer-events-none relative z-10 flex flex-wrap items-center justify-between gap-2 p-4 sm:p-5">
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setExplodeLocked((prev) => !prev)}
            className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-sm border px-3 font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors ${
              explodeLocked
                ? 'border-[#84e03c] bg-[#84e03c] text-[#090b10]'
                : 'border-[#ffffff]/25 bg-[#0a0a0d]/90 text-[#ffffff] hover:border-[#4d88ff] hover:text-[#80a6ff]'
            }`}
          >
            {explodeLocked ? (
              <>
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reassemble</span>
              </>
            ) : (
              <>
                <Bomb className="h-3.5 w-3.5 text-[#84e03c]" aria-hidden="true" />
                <span>Explode</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={triggerShockwave}
            aria-label="Trigger shockwave pulse"
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-sm border border-[#ffffff]/25 bg-[#0a0a0d]/90 px-2.5 font-mono text-[11px] uppercase tracking-wider text-[#ffffff] transition-colors hover:border-[#84e03c] hover:text-[#84e03c]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#4d88ff]" aria-hidden="true" />
            <span className="hidden sm:inline">Pulse</span>
          </button>
        </div>

        <div className="flex items-center gap-2 rounded-sm border border-[#ffffff]/25 bg-[#0a0a0d]/90 px-3 py-1.5">
          <Layers
            className={`h-3.5 w-3.5 ${
              isHolding || explodeLocked ? 'text-[#84e03c]' : 'text-[#4d88ff]'
            }`}
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#ffffff]">
            {statusLabel}
          </span>
        </div>
      </div>

      {/* Bottom Caption Bar (non-occluding gradient & rgba bar) */}
      <div className="pointer-events-none relative z-10 mt-auto flex items-end justify-between gap-4 bg-gradient-to-t from-[#090b10]/95 via-[#090b10]/60 to-transparent p-5 sm:p-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#80a6ff]">
            Pixel Architecture
          </p>
          <p className="mt-1 text-sm font-medium text-[#ffffff]">
            Move pointer or press &amp; hold to explode
          </p>
        </div>
        <span className="font-mono text-xs text-[#c5c9d4] tabular-nums">
          01 / STUDIO
        </span>
      </div>
    </div>
  );
};

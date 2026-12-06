import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { PageId } from './Navbar';

interface SpatialBackground3DProps {
  isDark: boolean;
  activePage: PageId;
}

interface MonolithData {
  x: number;
  y: number;
  z: number;
  sx: number;
  sy: number;
  sz: number;
  phase: number;
  rotY: number;
}

interface DustData {
  x: number;
  y: number;
  z: number;
  driftX: number;
  driftY: number;
  phase: number;
}

// Pre-allocated math scratchpads (zero GC in render loop)
const _dummy = new THREE.Object3D();
const _targetBg = new THREE.Color();
const _targetWire = new THREE.Color();
const _targetAccent = new THREE.Color();
const _targetMonolith = new THREE.Color();
const _targetFog = new THREE.Color();
const _tmpColor = new THREE.Color();

const DARK_PALETTE = {
  bg: 0x060709,
  wire: 0x262b34,
  accent: 0x9ca3af,
  monolith: 0x161920,
  keyLight: 0xfff1e0,
  rimLight: 0x94a3b8,
  hemiSky: 0xd1d5db,
  hemiGround: 0x090a0d,
};

const LIGHT_PALETTE = {
  bg: 0xf1f0ec,
  wire: 0xcfcac0,
  accent: 0x4b5563,
  monolith: 0xdedad2,
  keyLight: 0xfff8ee,
  rimLight: 0x64748b,
  hemiSky: 0xffffff,
  hemiGround: 0xd6d2c9,
};

const PAGE_CAMERA_TARGETS: Record<
  PageId,
  { x: number; y: number; z: number; lookX: number; lookY: number; lookZ: number }
> = {
  home: { x: 0, y: 1.6, z: 22, lookX: 0, lookY: 0.2, lookZ: -38 },
  about: { x: -3.2, y: 2.2, z: 20, lookX: 0.5, lookY: 0.2, lookZ: -38 },
  portfolio: { x: 3.0, y: 2.6, z: 19, lookX: -0.5, lookY: 0.0, lookZ: -38 },
  contact: { x: 0, y: 1.2, z: 24, lookX: 0, lookY: 0.1, lookZ: -40 },
};

export const SpatialBackground3D: React.FC<SpatialBackground3DProps> = ({
  isDark,
  activePage,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const isDarkRef = useRef(isDark);
  const activePageRef = useRef<PageId>(activePage);
  const needsStaticRenderRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    isDarkRef.current = isDark;
    needsStaticRenderRef.current?.();
  }, [isDark]);

  useEffect(() => {
    activePageRef.current = activePage;
    needsStaticRenderRef.current?.();
  }, [activePage]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const width = window.innerWidth;
    const height = window.innerHeight;

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const initialPalette = isDarkRef.current ? DARK_PALETTE : LIGHT_PALETTE;
    const bgColor = new THREE.Color(initialPalette.bg);
    scene.background = bgColor;
    const fog = new THREE.FogExp2(initialPalette.bg, 0.0135);
    scene.fog = fog;

    // Mandatory studio environment reflection map
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const startCam = PAGE_CAMERA_TARGETS[activePageRef.current];
    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 240);
    camera.position.set(startCam.x, startCam.y, startCam.z);

    const lookTarget = new THREE.Vector3(
      startCam.lookX,
      startCam.lookY,
      startCam.lookZ
    );
    camera.lookAt(lookTarget);

    // Soft Architectural Studio Lighting
    const hemiLight = new THREE.HemisphereLight(
      initialPalette.hemiSky,
      initialPalette.hemiGround,
      0.85
    );
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(initialPalette.keyLight, 1.6);
    keyLight.position.set(16, 26, 18);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(initialPalette.rimLight, 0.9);
    rimLight.position.set(-18, 12, -24);
    scene.add(rimLight);

    const disposables: { dispose: () => void }[] = [];

    // ------------------------------------------------------------------
    // 1. Calm Spacious Horizon Plane (Gentle slow architectural waves)
    // ------------------------------------------------------------------
    const waveUniforms = {
      uTime: { value: 0 },
    };

    const floorGeo = new THREE.PlaneGeometry(240, 240, 64, 64);
    const floorMat = new THREE.MeshStandardMaterial({
      color: initialPalette.wire,
      roughness: 0.65,
      metalness: 0.3,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    floorMat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = waveUniforms.uTime;
      shader.vertexShader =
        `
        uniform float uTime;
      ` + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
        #include <begin_vertex>
        float gentle1 = sin(transformed.x * 0.055 + uTime * 0.22) * cos(transformed.y * 0.05 + uTime * 0.18) * 1.85;
        float gentle2 = sin((transformed.x - transformed.y) * 0.03 + uTime * 0.14) * 1.1;
        transformed.z += gentle1 + gentle2;
        `
      );
    };
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.set(0, -11.5, -75);
    scene.add(floorMesh);
    disposables.push(floorGeo, floorMat);

    // ------------------------------------------------------------------
    // 2. Calm Architectural Halo Sculpture (3-part composite group, deep horizon)
    // ------------------------------------------------------------------
    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(0, 1.5, -56);
    scene.add(sculptureGroup);

    const ringPrimaryMat = new THREE.MeshStandardMaterial({
      color: initialPalette.accent,
      metalness: 0.72,
      roughness: 0.28,
      transparent: true,
      opacity: 0.22,
    });
    const ringSecondaryMat = new THREE.MeshStandardMaterial({
      color: initialPalette.wire,
      metalness: 0.35,
      roughness: 0.65,
      transparent: true,
      opacity: 0.18,
    });
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: initialPalette.monolith,
      metalness: 0.15,
      roughness: 0.45,
      clearcoat: 0.6,
      transparent: true,
      opacity: 0.36,
    });

    const outerHaloGeo = new THREE.TorusGeometry(18, 0.09, 16, 128);
    const outerHalo = new THREE.Mesh(outerHaloGeo, ringPrimaryMat);
    sculptureGroup.add(outerHalo);

    const innerHaloGeo = new THREE.TorusGeometry(13.2, 0.06, 14, 112);
    const innerHalo = new THREE.Mesh(innerHaloGeo, ringSecondaryMat);
    innerHalo.rotation.x = Math.PI / 5;
    sculptureGroup.add(innerHalo);

    const horizonSphereGeo = new THREE.IcosahedronGeometry(3.4, 1);
    const horizonSphere = new THREE.Mesh(horizonSphereGeo, coreMat);
    sculptureGroup.add(horizonSphere);

    disposables.push(
      ringPrimaryMat,
      ringSecondaryMat,
      coreMat,
      outerHaloGeo,
      innerHaloGeo,
      horizonSphereGeo
    );

    // ------------------------------------------------------------------
    // 3. Calm Architectural Monoliths Spaced Wide in Perspective (28)
    // ------------------------------------------------------------------
    const MONOLITH_COUNT = 28;
    const monolithGeo = new THREE.BoxGeometry(1, 1, 1);
    const monolithMat = new THREE.MeshStandardMaterial({
      color: initialPalette.monolith,
      metalness: 0.45,
      roughness: 0.52,
      transparent: true,
      opacity: 0.34,
    });
    const monolithMesh = new THREE.InstancedMesh(
      monolithGeo,
      monolithMat,
      MONOLITH_COUNT
    );
    monolithMesh.frustumCulled = false;
    scene.add(monolithMesh);
    disposables.push(monolithGeo, monolithMat);

    const monoliths: MonolithData[] = [];
    for (let i = 0; i < MONOLITH_COUNT; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      // Wide open center channel so content stands out clearly
      const x = side * (21 + ((i * 7) % 28));
      const y = -6 + ((i * 5) % 14);
      const z = -14 - (i / MONOLITH_COUNT) * 95;
      monoliths.push({
        x,
        y,
        z,
        sx: 0.8 + (i % 3) * 0.55,
        sy: 8 + (i % 5) * 3.8,
        sz: 1.8 + (i % 4) * 1.1,
        phase: i * 0.65,
        rotY: side * (0.15 + (i % 3) * 0.08),
      });
    }

    // ------------------------------------------------------------------
    // 4. Serene Atmospheric Dust Motes (220 gentle drifting points)
    // ------------------------------------------------------------------
    const DUST_COUNT = 220;
    const dustPositions = new Float32Array(DUST_COUNT * 3);
    const dustMeta: DustData[] = [];
    for (let i = 0; i < DUST_COUNT; i++) {
      const x = (Math.random() - 0.5) * 90;
      const y = (Math.random() - 0.5) * 44;
      const z = -95 + Math.random() * 110;
      dustPositions[i * 3] = x;
      dustPositions[i * 3 + 1] = y;
      dustPositions[i * 3 + 2] = z;
      dustMeta.push({
        x,
        y,
        z,
        driftX: (Math.random() - 0.5) * 0.25,
        driftY: 0.08 + Math.random() * 0.16,
        phase: Math.random() * Math.PI * 2,
      });
    }

    const dustGeo = new THREE.BufferGeometry();
    const dustAttr = new THREE.BufferAttribute(dustPositions, 3);
    dustGeo.setAttribute('position', dustAttr);

    const dustMat = new THREE.PointsMaterial({
      color: initialPalette.accent,
      size: 0.16,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.35,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);
    disposables.push(dustGeo, dustMat);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // ------------------------------------------------------------------
    // Calm Animation Loop
    // ------------------------------------------------------------------
    let frameId = 0;
    let isDisposed = false;
    const clock = new THREE.Clock();
    let elapsed = 0;

    const updateScene = (delta: number) => {
      const clampedDelta = Math.min(delta, 0.1);
      elapsed += clampedDelta;
      waveUniforms.uTime.value = elapsed;

      const palette = isDarkRef.current ? DARK_PALETTE : LIGHT_PALETTE;
      const colorLerp = 1 - Math.exp(-5 * clampedDelta);

      _targetBg.setHex(palette.bg);
      _targetFog.setHex(palette.bg);
      _targetWire.setHex(palette.wire);
      _targetAccent.setHex(palette.accent);
      _targetMonolith.setHex(palette.monolith);

      bgColor.lerp(_targetBg, colorLerp);
      fog.color.lerp(_targetFog, colorLerp);
      floorMat.color.lerp(_targetWire, colorLerp);
      ringPrimaryMat.color.lerp(_targetAccent, colorLerp);
      ringSecondaryMat.color.lerp(_targetWire, colorLerp);
      coreMat.color.lerp(_targetMonolith, colorLerp);
      monolithMat.color.lerp(_targetMonolith, colorLerp);
      dustMat.color.lerp(_targetAccent, colorLerp);

      keyLight.color.lerp(_tmpColor.setHex(palette.keyLight), colorLerp);
      rimLight.color.lerp(_tmpColor.setHex(palette.rimLight), colorLerp);
      hemiLight.color.lerp(_tmpColor.setHex(palette.hemiSky), colorLerp);
      hemiLight.groundColor.lerp(
        _tmpColor.setHex(palette.hemiGround),
        colorLerp
      );

      // Slow, poised motion on the distant halo sculpture
      sculptureGroup.position.y = 1.6 + Math.sin(elapsed * 0.25) * 0.65;
      outerHalo.rotation.z = elapsed * 0.05;
      outerHalo.rotation.x = Math.sin(elapsed * 0.12) * 0.12;
      innerHalo.rotation.y = -elapsed * 0.07;
      innerHalo.rotation.x = Math.PI / 5 + Math.cos(elapsed * 0.14) * 0.1;
      horizonSphere.rotation.y = elapsed * 0.08;
      horizonSphere.rotation.x = elapsed * 0.04;

      // Serene floating motion on wide architectural monoliths
      for (let i = 0; i < MONOLITH_COUNT; i++) {
        const m = monoliths[i];
        const hoverY = m.y + Math.sin(elapsed * 0.24 + m.phase) * 0.85;
        _dummy.position.set(m.x, hoverY, m.z);
        _dummy.rotation.set(
          0,
          m.rotY + Math.sin(elapsed * 0.1 + m.phase) * 0.06,
          0
        );
        _dummy.scale.set(m.sx, m.sy, m.sz);
        _dummy.updateMatrix();
        monolithMesh.setMatrixAt(i, _dummy.matrix);
      }
      monolithMesh.instanceMatrix.needsUpdate = true;

      // Gentle ambient dust drift
      const posArr = dustAttr.array as Float32Array;
      for (let i = 0; i < DUST_COUNT; i++) {
        const d = dustMeta[i];
        const px = d.x + Math.sin(elapsed * 0.16 + d.phase) * 1.4;
        const py =
          ((d.y + elapsed * d.driftY + 22) % 44) - 22;
        posArr[i * 3] = px;
        posArr[i * 3 + 1] = py;
      }
      dustAttr.needsUpdate = true;

      // Calm breathing camera glide between pages
      const camTarget = PAGE_CAMERA_TARGETS[activePageRef.current];
      const breatheX = Math.sin(elapsed * 0.14) * 0.8;
      const breatheY = Math.cos(elapsed * 0.12) * 0.4;

      camera.position.x = THREE.MathUtils.damp(
        camera.position.x,
        camTarget.x + breatheX,
        1.8,
        clampedDelta
      );
      camera.position.y = THREE.MathUtils.damp(
        camera.position.y,
        camTarget.y + breatheY,
        1.8,
        clampedDelta
      );
      camera.position.z = THREE.MathUtils.damp(
        camera.position.z,
        camTarget.z,
        1.8,
        clampedDelta
      );

      lookTarget.x = THREE.MathUtils.damp(
        lookTarget.x,
        camTarget.lookX,
        1.8,
        clampedDelta
      );
      lookTarget.y = THREE.MathUtils.damp(
        lookTarget.y,
        camTarget.lookY,
        1.8,
        clampedDelta
      );
      lookTarget.z = THREE.MathUtils.damp(
        lookTarget.z,
        camTarget.lookZ,
        1.8,
        clampedDelta
      );
      camera.lookAt(lookTarget);
    };

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (isDisposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const renderStaticFrame = () => {
      if (isDisposed) return;
      updateScene(0.016);
      renderer.render(scene, camera);
    };

    const tick = () => {
      if (isDisposed) return;
      const delta = clock.getDelta();
      updateScene(delta);
      renderer.render(scene, camera);
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (prefersReducedMotion) {
      needsStaticRenderRef.current = renderStaticFrame;
      renderStaticFrame();
    } else {
      tick();
    }

    const handleResize = () => {
      if (isDisposed) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
      );
      if (prefersReducedMotion) {
        renderStaticFrame();
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      isDisposed = true;
      needsStaticRenderRef.current = null;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);

      envTarget.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    />
  );
};

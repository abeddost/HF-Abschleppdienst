"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import {
  BED,
  SHOULDER,
  Z_CAR,
  Z_END,
  cameraAt,
  carAt,
  dawnAt,
  truckAt,
} from "./timeline";

/* ------------------------------------------------------------------ */
/* Shared materials: plain, flat-shaded surfaces                       */
/* ------------------------------------------------------------------ */
const std = (color: string, roughness = 0.7, metalness = 0.05) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness, flatShading: true });
const lit = (color: string) => new THREE.MeshBasicMaterial({ color, toneMapped: false });

const M = {
  yellow: std("#ffbf2e", 0.5, 0.15),
  dark: std("#1c1f26", 0.8),
  tyre: std("#0b0c0f", 0.95),
  hub: std("#c9ccd2", 0.4, 0.5),
  paper: std("#e9e5dc", 0.45, 0.1),
  glass: std("#0a1019", 0.15, 0.7),
  road: std("#1d2028", 1, 0),
  ground: std("#0b0f13", 1, 0),
  line: std("#c4c8d0", 0.85, 0),
  post: std("#d8dade", 0.8, 0),
  tree: std("#0e1b18", 1, 0),
  wall: std("#1a1f2a", 0.9, 0),
  pole: std("#22262e", 0.7, 0.3),
  headlight: lit("#fff6dc"),
  lamp: lit("#ffc98a"),
  door: lit("#ffd49a"),
  tail: lit("#ff2d1a"),
  skyline: new THREE.MeshBasicMaterial({ color: "#060910", fog: false }),
};

const AMBER_OFF = new THREE.Color("#3a2606");
const AMBER_ON = new THREE.Color("#ffab1a");
const WHITE_OFF = new THREE.Color("#2a2a2a");
const WHITE_ON = new THREE.Color("#ffffff");

const SKY = {
  topNight: new THREE.Color("#060a18"),
  topDawn: new THREE.Color("#182446"),
  horizonNight: new THREE.Color("#152240"),
  horizonDawn: new THREE.Color("#4b4762"),
  glow: new THREE.Color("#ff9448"),
};

/* ------------------------------------------------------------------ */
/* Small canvas-made textures                                          */
/* ------------------------------------------------------------------ */
function radialTexture(inner: string, outer: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.35, inner.replace(/[\d.]+\)$/, "0.35)"));
  grad.addColorStop(1, outer);
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function signTexture(text: string) {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 176;
  const g = c.getContext("2d")!;
  g.fillStyle = "#0d0f14";
  g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = "#ffbf2e";
  g.font = "800 104px 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, c.width / 2, c.height / 2 + 6, c.width - 80);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Repeatable random numbers, so the roadside is the same on every visit. */
function seeded(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */
type V3 = [number, number, number];

function Box({ s, p, m, r }: { s: V3; p: V3; m: THREE.Material; r?: V3 }) {
  return (
    <mesh position={p} rotation={r} material={m}>
      <boxGeometry args={s} />
    </mesh>
  );
}

function Wheel({
  p,
  radius,
  width,
  bind,
}: {
  p: V3;
  radius: number;
  width: number;
  bind: (el: THREE.Group | null) => void;
}) {
  return (
    <group position={p} ref={bind}>
      <mesh rotation={[0, 0, Math.PI / 2]} material={M.tyre}>
        <cylinderGeometry args={[radius, radius, width, 18]} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]} material={M.hub}>
        <cylinderGeometry args={[radius * 0.56, radius * 0.56, width + 0.05, 6]} />
      </mesh>
    </group>
  );
}

function Glow({
  p,
  size,
  color,
  map,
  bind,
  opacity = 1,
}: {
  p: V3;
  size: number;
  color: string;
  map: THREE.Texture;
  bind?: (el: THREE.Sprite | null) => void;
  opacity?: number;
}) {
  return (
    <sprite position={p} scale={[size, size, 1]} ref={bind}>
      <spriteMaterial
        map={map}
        color={color}
        opacity={opacity}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        transparent
        toneMapped={false}
        fog={false}
      />
    </sprite>
  );
}

/* ------------------------------------------------------------------ */
/* The road and everything beside it (never changes)                   */
/* ------------------------------------------------------------------ */
const ROAD_FROM = 70;
const ROAD_TO = -480;
const ROAD_LEN = ROAD_FROM - ROAD_TO;
const ROAD_MID = (ROAD_FROM + ROAD_TO) / 2;
const WORKSHOP_Z = Z_END - 28;

function Roadside({ lite, glow }: { lite: boolean; glow: THREE.Texture }) {
  const dashes = useRef<THREE.InstancedMesh>(null);
  const posts = useRef<THREE.InstancedMesh>(null);
  const trees = useRef<THREE.InstancedMesh>(null);
  const towers = useRef<THREE.InstancedMesh>(null);

  const dashCount = Math.floor(ROAD_LEN / 9);
  const postCount = Math.floor(ROAD_LEN / 12.5) * 2;
  const treeCount = lite ? 130 : 280;
  const towerCount = 46;

  const lamps = useMemo(() => {
    const out: number[] = [];
    for (let z = 34; z > ROAD_TO + 20; z -= 38) out.push(z);
    return out;
  }, []);

  const signs = useMemo(
    () => ({ depot: signTexture("HF ABSCHLEPPDIENST"), workshop: signTexture("WERKSTATT") }),
    [],
  );

  const cityLights = useMemo(() => {
    const rand = seeded(11);
    const count = lite ? 160 : 320;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (rand() - 0.5) * 520;
      arr[i * 3 + 1] = 2 + rand() * 26;
      arr[i * 3 + 2] = ROAD_TO - 110 - rand() * 60;
    }
    return arr;
  }, [lite]);

  useLayoutEffect(() => {
    const o = new THREE.Object3D();
    const rand = seeded(7);

    if (dashes.current) {
      for (let i = 0; i < dashCount; i++) {
        o.position.set(0, 0.012, ROAD_FROM - 4 - i * 9);
        o.rotation.set(0, 0, 0);
        o.scale.set(1, 1, 1);
        o.updateMatrix();
        dashes.current.setMatrixAt(i, o.matrix);
      }
      dashes.current.instanceMatrix.needsUpdate = true;
    }

    if (posts.current) {
      for (let i = 0; i < postCount; i++) {
        const row = Math.floor(i / 2);
        o.position.set(i % 2 ? 7.1 : -4.9, 0.5, ROAD_FROM - 6 - row * 12.5);
        o.rotation.set(0, 0, 0);
        o.scale.set(1, 1, 1);
        o.updateMatrix();
        posts.current.setMatrixAt(i, o.matrix);
      }
      posts.current.instanceMatrix.needsUpdate = true;
    }

    if (trees.current) {
      let placed = 0;
      let guard = 0;
      while (placed < treeCount && guard++ < treeCount * 6) {
        const right = rand() > 0.5;
        const x = right ? 30 + rand() * 60 : -12 - rand() * 60;
        const z = ROAD_FROM - rand() * (ROAD_LEN + 20);
        // keep the depot and the workshop clear
        if (!right && z > -6 && z < 24 && x > -30) continue;
        if (right && Math.abs(z - WORKSHOP_Z) < 16 && x < 40) continue;
        const h = 5 + rand() * 7;
        const r = 1.5 + rand() * 1.6;
        o.position.set(x, h / 2, z);
        o.rotation.set(0, rand() * 6, 0);
        o.scale.set(r, h, r);
        o.updateMatrix();
        trees.current.setMatrixAt(placed++, o.matrix);
      }
      trees.current.count = placed;
      trees.current.instanceMatrix.needsUpdate = true;
    }

    if (towers.current) {
      for (let i = 0; i < towerCount; i++) {
        const w = 10 + rand() * 22;
        const h = 8 + rand() * 34;
        o.position.set((rand() - 0.5) * 560, h / 2, ROAD_TO - 120 - rand() * 60);
        o.rotation.set(0, 0, 0);
        o.scale.set(w, h, 12);
        o.updateMatrix();
        towers.current.setMatrixAt(i, o.matrix);
      }
      towers.current.instanceMatrix.needsUpdate = true;
    }
  }, [dashCount, postCount, treeCount]);

  return (
    <group>
      {/* ground and road */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, ROAD_MID]} material={M.ground}>
        <planeGeometry args={[1500, 1500]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.1, 0, ROAD_MID]} material={M.road}>
        <planeGeometry args={[11.4, ROAD_LEN]} />
      </mesh>
      <Box s={[0.14, 0.012, ROAD_LEN]} p={[3.6, 0.008, ROAD_MID]} m={M.line} />
      <Box s={[0.14, 0.012, ROAD_LEN]} p={[-3.6, 0.008, ROAD_MID]} m={M.line} />

      <instancedMesh ref={dashes} args={[undefined, undefined, dashCount]} material={M.line}>
        <boxGeometry args={[0.14, 0.012, 3.2]} />
      </instancedMesh>
      <instancedMesh ref={posts} args={[undefined, undefined, postCount]} material={M.post}>
        <boxGeometry args={[0.1, 1, 0.14]} />
      </instancedMesh>
      <instancedMesh ref={trees} args={[undefined, undefined, treeCount]} material={M.tree}>
        <coneGeometry args={[1, 1, 6]} />
      </instancedMesh>
      <instancedMesh ref={towers} args={[undefined, undefined, towerCount]} material={M.skyline}>
        <boxGeometry args={[1, 1, 1]} />
      </instancedMesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[cityLights, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#ffc88a"
          size={2}
          sizeAttenuation={false}
          fog={false}
          toneMapped={false}
          transparent
          opacity={0.8}
        />
      </points>

      {/* street lamps on the far side, each with a pool of light on the road */}
      {lamps.map((z) => (
        <group key={z} position={[-6.4, 0, z]}>
          <Box s={[0.16, 8, 0.16]} p={[0, 4, 0]} m={M.pole} />
          <Box s={[2.8, 0.12, 0.12]} p={[1.4, 8, 0]} m={M.pole} />
          <Box s={[0.8, 0.1, 0.34]} p={[2.6, 7.9, 0]} m={M.lamp} />
          <Glow p={[2.6, 7.85, 0]} size={3.2} color="#ffb870" map={glow} opacity={0.9} />
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[3.6, 0.02, 0]}>
            <circleGeometry args={[11, 24]} />
            <meshBasicMaterial
              map={glow}
              color="#ffad60"
              transparent
              opacity={0.2}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>
        </group>
      ))}

      {/* the depot, where the film starts */}
      <group position={[-16, 0, 11]}>
        <Box s={[14, 5.4, 10]} p={[0, 2.7, 0]} m={M.wall} />
        <mesh position={[0.5, 4.2, -5.02]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[9.6, 1.65]} />
          <meshBasicMaterial map={signs.depot} toneMapped={false} />
        </mesh>
        <mesh position={[-1.8, 1.75, -5.02]} rotation={[0, Math.PI, 0]} material={M.door}>
          <planeGeometry args={[4.4, 3.5]} />
        </mesh>
        <Glow p={[-1.8, 2, -6.5]} size={12} color="#ffb060" map={glow} opacity={0.35} />
      </group>

      {/* the workshop, where it ends */}
      <group position={[15, 0, WORKSHOP_Z]}>
        <Box s={[13, 5.4, 12]} p={[0, 2.7, 0]} m={M.wall} />
        <mesh position={[0, 4.3, 6.02]}>
          <planeGeometry args={[8.2, 1.4]} />
          <meshBasicMaterial map={signs.workshop} toneMapped={false} />
        </mesh>
        <mesh position={[-1.5, 1.75, 6.02]} material={M.door}>
          <planeGeometry args={[4.6, 3.5]} />
        </mesh>
        <mesh position={[-6.52, 1.75, 1]} rotation={[0, -Math.PI / 2, 0]} material={M.door}>
          <planeGeometry args={[5, 3.5]} />
        </mesh>
        <Glow p={[-3, 2, 8]} size={14} color="#ffb060" map={glow} opacity={0.4} />
      </group>

      {/* warning triangle behind the stranded car */}
      <group position={[SHOULDER, 0, Z_CAR + 26]}>
        <mesh position={[0, 0.45, 0]} rotation={[0, 0, 0]}>
          <coneGeometry args={[0.5, 0.8, 3]} />
          <meshBasicMaterial color="#ff3b1f" toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Everything that moves                                               */
/* ------------------------------------------------------------------ */
const SKY_VERT = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const SKY_FRAG = /* glsl */ `
  uniform vec3 uTop;
  uniform vec3 uHorizon;
  uniform vec3 uGlow;
  uniform float uDawn;
  varying vec3 vDir;
  void main() {
    float h = clamp(vDir.y, 0.0, 1.0);
    vec3 c = mix(uHorizon, uTop, pow(h, 0.45));
    vec2 flat2 = normalize(vDir.xz + vec2(0.0001));
    float ahead = pow(max(-flat2.y, 0.0), 2.5);
    c += uGlow * ahead * pow(1.0 - h, 7.0) * uDawn * 1.15;
    gl_FragColor = vec4(c, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

type WorldProps = {
  progress: RefObject<number>;
  still: boolean;
  lite: boolean;
};

function World({ progress, still, lite }: WorldProps) {
  const glow = useMemo(() => radialTexture("rgba(255,255,255,1)", "rgba(255,255,255,0)"), []);
  const shadow = useMemo(() => radialTexture("rgba(0,0,0,0.85)", "rgba(0,0,0,0)"), []);

  const stars = useMemo(() => {
    const rand = seeded(3);
    const count = lite ? 500 : 1100;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const u = rand() * Math.PI * 2;
      const v = 0.08 + rand() * 0.92;
      const r = Math.sqrt(1 - v * v);
      arr[i * 3] = Math.cos(u) * r * 700;
      arr[i * 3 + 1] = v * 700;
      arr[i * 3 + 2] = Math.sin(u) * r * 700;
    }
    return arr;
  }, [lite]);

  const skyUniforms = useMemo(
    () => ({
      uTop: { value: SKY.topNight.clone() },
      uHorizon: { value: SKY.horizonNight.clone() },
      uGlow: { value: SKY.glow.clone() },
      uDawn: { value: 0 },
    }),
    [],
  );

  const smoothed = useRef(still ? 0.27 : 0);
  const truck = useRef<THREE.Group>(null);
  const bedTilt = useRef<THREE.Group>(null);
  const bedSlide = useRef<THREE.Group>(null);
  const truckWheels = useRef<(THREE.Group | null)[]>([]);
  const car = useRef<THREE.Group>(null);
  const carWheels = useRef<(THREE.Group | null)[]>([]);
  const carShadow = useRef<THREE.MeshBasicMaterial>(null);
  const carShadowMesh = useRef<THREE.Mesh>(null);
  const beaconMat = useRef<THREE.MeshBasicMaterial>(null);
  const beaconLight = useRef<THREE.PointLight>(null);
  const beaconGlow = useRef<THREE.Sprite | null>(null);
  const hazardMat = useRef<THREE.MeshBasicMaterial>(null);
  const hazardLight = useRef<THREE.PointLight>(null);
  const hazardGlows = useRef<(THREE.Sprite | null)[]>([]);
  const reverseMat = useRef<THREE.MeshBasicMaterial>(null);
  const spot = useRef<THREE.SpotLight>(null);
  const spotTarget = useRef<THREE.Object3D>(null);
  const dome = useRef<THREE.Group>(null);
  const skyMat = useRef<THREE.ShaderMaterial>(null);
  const starMat = useRef<THREE.PointsMaterial>(null);
  const ambient = useRef<THREE.AmbientLight>(null);
  const moon = useRef<THREE.DirectionalLight>(null);
  const fog = useRef<THREE.FogExp2>(null);
  const look = useRef(new THREE.Vector3());

  useLayoutEffect(() => {
    if (spot.current && spotTarget.current) spot.current.target = spotTarget.current;
    if (car.current) car.current.rotation.order = "YXZ";
  }, []);

  useFrame((state, dt) => {
    const target = still ? 0.27 : (progress.current ?? 0);
    smoothed.current += (target - smoothed.current) * (still ? 1 : 1 - Math.exp(-dt * 7));
    const p = smoothed.current;
    const time = still ? 0.07 : state.clock.elapsedTime;

    const t = truckAt(p);
    const c = carAt(p, t);
    const dawn = dawnAt(p);
    const { width, height } = state.size;
    const aspect = width / height;
    const cam = cameraAt(p, t, aspect);

    /* truck */
    if (truck.current) {
      truck.current.position.set(t.x, 0, t.z);
      truck.current.rotation.y = t.yaw;
    }
    if (bedTilt.current) bedTilt.current.rotation.x = t.tilt;
    if (bedSlide.current) bedSlide.current.position.z = t.slide;
    for (const w of truckWheels.current) if (w) w.rotation.x = t.z / 0.5;

    /* beacon: a double flash, like a real light bar */
    const phase = (time % 1.15) / 1.15;
    const bump = (centre: number) => Math.exp(-Math.pow((phase - centre) / 0.045, 2));
    const flash = t.beacon * (still ? 1 : Math.max(bump(0.07), bump(0.24)));
    if (beaconMat.current) beaconMat.current.color.lerpColors(AMBER_OFF, AMBER_ON, flash);
    if (beaconLight.current) beaconLight.current.intensity = flash * 90;
    if (beaconGlow.current) {
      const s = 0.6 + flash * 5.5;
      beaconGlow.current.scale.set(s, s, 1);
      beaconGlow.current.material.opacity = 0.15 + flash * 0.85;
    }
    if (reverseMat.current) reverseMat.current.color.copy(t.reversing ? WHITE_ON : WHITE_OFF);

    /* stranded car */
    if (car.current) {
      car.current.position.set(c.x, c.y, c.z);
      car.current.rotation.set(c.pitch, c.yaw, 0);
    }
    for (const w of carWheels.current) if (w) w.rotation.x = -c.roll / 0.33;
    const blink = c.hazards && (still || time % 1 < 0.5);
    if (hazardMat.current) hazardMat.current.color.copy(blink ? AMBER_ON : AMBER_OFF);
    if (hazardLight.current) hazardLight.current.intensity = blink ? 14 : 0;
    for (const g of hazardGlows.current) if (g) g.visible = blink;
    if (carShadowMesh.current) carShadowMesh.current.position.set(c.x, 0.03, c.z);
    if (carShadow.current) carShadow.current.opacity = 0.6 * c.onGround;

    /* camera, with a very small drift so the picture never freezes */
    const camera = state.camera as THREE.PerspectiveCamera;
    const drift = still ? 0 : 1;
    camera.position.set(
      cam.pos[0] + Math.sin(time * 0.5) * 0.06 * drift,
      cam.pos[1] + Math.sin(time * 0.37) * 0.04 * drift,
      cam.pos[2],
    );
    look.current.set(cam.target[0], cam.target[1], cam.target[2]);
    camera.lookAt(look.current);
    camera.fov = cam.fov;
    // leave room for the words: push the picture right on wide screens,
    // down under the headline and then up above the captions on tall ones
    const wide = aspect >= 1.25;
    const hero = 1 - THREE.MathUtils.smoothstep(p, 0.08, 0.16);
    const shiftX = wide ? -0.13 * width : 0;
    const shiftY = wide ? 0 : (-0.17 * hero + 0.1 * (1 - hero)) * height;
    camera.setViewOffset(width, height, shiftX, shiftY, width, height);

    /* sky, haze and light: night until the car is loaded, then dawn */
    if (dome.current) dome.current.position.copy(camera.position);
    if (skyMat.current) {
      const u = skyMat.current.uniforms;
      (u.uTop.value as THREE.Color).lerpColors(SKY.topNight, SKY.topDawn, dawn);
      (u.uHorizon.value as THREE.Color).lerpColors(SKY.horizonNight, SKY.horizonDawn, dawn);
      u.uDawn.value = dawn;
    }
    if (fog.current) fog.current.color.lerpColors(SKY.horizonNight, SKY.horizonDawn, dawn);
    if (starMat.current) starMat.current.opacity = 0.9 * (1 - dawn);
    if (ambient.current) ambient.current.intensity = 1.1 + dawn * 0.6;
    if (moon.current) moon.current.intensity = 2.6 + dawn * 0.6;
  });

  const bedLength = BED.rear - BED.front;
  const bedMid = (BED.rear + BED.front) / 2;

  return (
    <>
      <fogExp2 ref={fog} attach="fog" args={["#152240", 0.0075]} />
      <ambientLight ref={ambient} color="#93a6ff" intensity={1.1} />
      <directionalLight ref={moon} color="#a9bcff" intensity={2.6} position={[40, 60, 30]} />

      {/* sky and stars travel with the camera */}
      <group ref={dome}>
        <mesh renderOrder={-10} frustumCulled={false}>
          <sphereGeometry args={[900, 24, 16]} />
          <shaderMaterial
            ref={skyMat}
            vertexShader={SKY_VERT}
            fragmentShader={SKY_FRAG}
            uniforms={skyUniforms}
            side={THREE.BackSide}
            depthWrite={false}
            fog={false}
          />
        </mesh>
        <points frustumCulled={false}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[stars, 3]} />
          </bufferGeometry>
          <pointsMaterial
            ref={starMat}
            color="#dfe6ff"
            size={1.6}
            sizeAttenuation={false}
            fog={false}
            transparent
            depthWrite={false}
            opacity={0.9}
          />
        </points>
      </group>

      <Roadside lite={lite} glow={glow} />

      {/* ---------------- the tow truck ---------------- */}
      <group ref={truck}>
        {/* soft shadow */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0.2]}>
          <planeGeometry args={[4.4, 10.5]} />
          <meshBasicMaterial map={shadow} transparent opacity={0.7} depthWrite={false} />
        </mesh>

        {/* chassis */}
        <Box s={[1.9, 0.3, 6.4]} p={[0, 0.82, 0.05]} m={M.dark} />
        <Box s={[0.5, 0.42, 1.3]} p={[1.0, 0.62, -0.35]} m={M.dark} />
        <Box s={[0.5, 0.42, 1.3]} p={[-1.0, 0.62, -0.35]} m={M.dark} />

        {/* cab */}
        <group position={[0, 0, -2.7]}>
          <Box s={[2.36, 1.72, 1.9]} p={[0, 1.76, 0]} m={M.yellow} />
          <Box s={[2.12, 0.78, 0.06]} p={[0, 2.1, -0.95]} m={M.glass} />
          <Box s={[0.06, 0.72, 1.15]} p={[1.18, 2.1, -0.15]} m={M.glass} />
          <Box s={[0.06, 0.72, 1.15]} p={[-1.18, 2.1, -0.15]} m={M.glass} />
          <Box s={[1.4, 0.42, 0.06]} p={[0, 1.3, -0.96]} m={M.dark} />
          <Box s={[2.44, 0.3, 0.3]} p={[0, 0.78, -1.02]} m={M.dark} />
          <Box s={[0.4, 0.2, 0.06]} p={[0.86, 1.24, -0.97]} m={M.headlight} />
          <Box s={[0.4, 0.2, 0.06]} p={[-0.86, 1.24, -0.97]} m={M.headlight} />
          <Box s={[0.1, 0.34, 0.2]} p={[1.34, 2.2, -0.8]} m={M.dark} />
          <Box s={[0.1, 0.34, 0.2]} p={[-1.34, 2.2, -0.8]} m={M.dark} />
          <Glow p={[0.86, 1.24, -1.1]} size={1.7} color="#fff2cc" map={glow} />
          <Glow p={[-0.86, 1.24, -1.1]} size={1.7} color="#fff2cc" map={glow} />

          {/* light bar */}
          <Box s={[1.5, 0.08, 0.36]} p={[0, 2.66, 0.1]} m={M.dark} />
          <mesh position={[0, 2.77, 0.1]}>
            <boxGeometry args={[1.3, 0.16, 0.28]} />
            <meshBasicMaterial ref={beaconMat} color="#3a2606" toneMapped={false} />
          </mesh>
          <Glow
            p={[0, 2.86, 0.1]}
            size={1}
            color="#ffa51a"
            map={glow}
            bind={(el) => {
              beaconGlow.current = el;
            }}
          />
          <pointLight
            ref={beaconLight}
            color="#ffa21a"
            intensity={0}
            distance={30}
            decay={1.6}
            position={[0, 3.6, 0.1]}
          />

          {/* headlights */}
          <spotLight
            ref={spot}
            color="#fff1d0"
            intensity={900}
            distance={75}
            angle={0.5}
            penumbra={0.7}
            decay={1.5}
            position={[0, 1.3, -1.1]}
          />
          <object3D ref={spotTarget} position={[0, 0.2, -22]} />
        </group>

        {/* wall behind the cab */}
        <Box s={[2.3, 1.5, 0.1]} p={[0, 1.78, -1.67]} m={M.dark} />

        {/* the bed: slides back along its own length, then tips */}
        <group ref={bedTilt} position={[0, BED.pivotY, BED.pivotZ]}>
          <group ref={bedSlide}>
            <Box s={[2.44, BED.thickness, bedLength]} p={[0, BED.thickness / 2, bedMid]} m={M.yellow} />
            <Box s={[0.07, 0.16, bedLength]} p={[1.19, 0.2, bedMid]} m={M.dark} />
            <Box s={[0.07, 0.16, bedLength]} p={[-1.19, 0.2, bedMid]} m={M.dark} />
            <Box s={[2.44, 0.18, 0.05]} p={[0, 0.06, BED.rear + 0.03]} m={M.dark} />
            <Box s={[0.34, 0.14, 0.05]} p={[0.98, 0.06, BED.rear + 0.06]} m={M.tail} />
            <Box s={[0.34, 0.14, 0.05]} p={[-0.98, 0.06, BED.rear + 0.06]} m={M.tail} />
            <mesh position={[0.58, 0.06, BED.rear + 0.06]}>
              <boxGeometry args={[0.24, 0.12, 0.05]} />
              <meshBasicMaterial ref={reverseMat} color="#2a2a2a" toneMapped={false} />
            </mesh>
            <Glow p={[0.98, 0.06, BED.rear + 0.2]} size={1.1} color="#ff2a14" map={glow} opacity={0.8} />
            <Glow p={[-0.98, 0.06, BED.rear + 0.2]} size={1.1} color="#ff2a14" map={glow} opacity={0.8} />
          </group>
        </group>

        {/* wheels */}
        {(
          [
            [1.06, 0.5, -2.6, 0.38],
            [-1.06, 0.5, -2.6, 0.38],
            [0.98, 0.5, 1.7, 0.62],
            [-0.98, 0.5, 1.7, 0.62],
          ] as const
        ).map(([x, y, z, w], i) => (
          <Wheel
            key={i}
            p={[x, y, z]}
            radius={0.5}
            width={w}
            bind={(el) => {
              truckWheels.current[i] = el;
            }}
          />
        ))}

        {/* a soft key light so the truck always reads against the night */}
        <pointLight color="#ffe6c2" intensity={110} distance={30} decay={1.7} position={[6, 5.5, 2]} />
      </group>

      {/* ---------------- the stranded car ---------------- */}
      <mesh ref={carShadowMesh} rotation={[-Math.PI / 2, 0, 0]} position={[SHOULDER, 0.03, Z_CAR]}>
        <planeGeometry args={[3.2, 6.4]} />
        <meshBasicMaterial ref={carShadow} map={shadow} transparent opacity={0.6} depthWrite={false} />
      </mesh>
      <group ref={car} position={[SHOULDER, 0, Z_CAR]}>
        <Box s={[1.78, 0.56, 4.2]} p={[0, 0.62, 0]} m={M.paper} />
        <Box s={[1.56, 0.48, 2.05]} p={[0, 1.13, 0.2]} m={M.glass} />
        <Box s={[1.6, 0.08, 1.95]} p={[0, 1.4, 0.2]} m={M.paper} />
        <Box s={[1.82, 0.16, 0.2]} p={[0, 0.44, -2.06]} m={M.dark} />
        <Box s={[1.82, 0.16, 0.2]} p={[0, 0.44, 2.06]} m={M.dark} />
        <Box s={[0.42, 0.14, 0.05]} p={[0.6, 0.72, -2.11]} m={M.headlight} />
        <Box s={[0.42, 0.14, 0.05]} p={[-0.6, 0.72, -2.11]} m={M.headlight} />
        <Box s={[0.42, 0.14, 0.05]} p={[0.6, 0.74, 2.11]} m={M.tail} />
        <Box s={[0.42, 0.14, 0.05]} p={[-0.6, 0.74, 2.11]} m={M.tail} />
        {/* hazard lights at the four corners */}
        {(
          [
            [0.84, 0.72, -2.08],
            [-0.84, 0.72, -2.08],
            [0.84, 0.74, 2.08],
            [-0.84, 0.74, 2.08],
          ] as const
        ).map(([x, y, z], i) => (
          <group key={i}>
            <mesh position={[x, y, z]}>
              <boxGeometry args={[0.16, 0.14, 0.1]} />
              {i === 0 ? (
                <meshBasicMaterial ref={hazardMat} color="#3a2606" toneMapped={false} />
              ) : (
                <HazardFollower source={hazardMat} />
              )}
            </mesh>
            <Glow
              p={[x * 1.05, y, z * 1.04]}
              size={1.5}
              color="#ffa51a"
              map={glow}
              bind={(el) => {
                hazardGlows.current[i] = el;
              }}
            />
          </group>
        ))}
        <pointLight ref={hazardLight} color="#ffa21a" intensity={0} distance={14} decay={1.6} position={[0, 1.2, 0]} />
        {(
          [
            [0.86, 0.33, -1.3],
            [-0.86, 0.33, -1.3],
            [0.86, 0.33, 1.3],
            [-0.86, 0.33, 1.3],
          ] as const
        ).map(([x, y, z], i) => (
          <Wheel
            key={i}
            p={[x, y, z]}
            radius={0.33}
            width={0.24}
            bind={(el) => {
              carWheels.current[i] = el;
            }}
          />
        ))}
      </group>
    </>
  );
}

/** The other three indicator lamps copy the colour of the first. */
function HazardFollower({ source }: { source: RefObject<THREE.MeshBasicMaterial | null> }) {
  const mat = useRef<THREE.MeshBasicMaterial>(null);
  useFrame(() => {
    if (mat.current && source.current) mat.current.color.copy(source.current.color);
  });
  return <meshBasicMaterial ref={mat} color="#3a2606" toneMapped={false} />;
}

/* ------------------------------------------------------------------ */
/* The canvas                                                          */
/* ------------------------------------------------------------------ */
export type SceneProps = WorldProps & {
  /** render continuously only while the film is on screen */
  active: boolean;
  onReady?: () => void;
};

export default function Scene({ progress, still, lite, active, onReady }: SceneProps) {
  return (
    <Canvas
      dpr={lite ? [1, 1.5] : [1, 1.75]}
      camera={{ fov: 34, near: 0.3, far: 1600, position: [7.2, 1.5, -8.2] }}
      gl={{ antialias: !lite, powerPreference: "high-performance" }}
      frameloop={still ? "demand" : active ? "always" : "never"}
      onCreated={() => onReady?.()}
      aria-hidden="true"
    >
      <World progress={progress} still={still} lite={lite} />
    </Canvas>
  );
}

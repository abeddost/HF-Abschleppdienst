/**
 * The film's script as pure maths: for a scroll progress p between 0 and 1
 * these functions say where the truck, the stranded car and the camera are.
 *
 * World units are metres. The road runs along Z and everything drives
 * towards negative Z. X is across the road, Y is up.
 */

/* ---------- World layout ---------- */
export const LANE = 1.8; // centre of the driving lane
export const SHOULDER = 5.0; // centre of the hard shoulder
export const Z_CAR = -200; // where the stranded car stands

/* ---------- Truck geometry (truck space, origin on the ground under its centre) ---------- */
export const BED = {
  pivotY: 0.98, // height of the bed's underside
  pivotZ: 2.9, // rear end of the chassis, where the bed tips
  thickness: 0.14,
  front: -4.5, // bed extent measured from the pivot, before it slides
  rear: 0.7,
  slideMax: 2.9,
};

/** Tilt at which the slid-out bed touches the ground. */
export const TILT_MAX = Math.asin(BED.pivotY / (BED.rear + BED.slideMax));
const SIN_T = Math.sin(TILT_MAX);
const COS_T = Math.cos(TILT_MAX);

/** Truck-space Z where the tilted bed's top surface would meet the road. */
const RAMP_FOOT_Z =
  BED.pivotZ + BED.thickness * SIN_T + ((BED.pivotY + BED.thickness * COS_T) / SIN_T) * COS_T;

const CAR_HALF_WHEELBASE = 1.3;
const CAR_LOADED = -1.9; // car centre on the bed, measured from the pivot
/** Truck-space Z of the car before it is pulled up: just behind the ramp. */
const CAR_START_Z = RAMP_FOOT_Z + 0.8 + 2.1;
const CAR_LOADED_TILTED_Z =
  BED.pivotZ + BED.thickness * SIN_T + (CAR_LOADED + BED.slideMax) * COS_T;

export const Z_STOP = Z_CAR - CAR_START_Z; // truck stops here, the car right behind it
export const Z_FAR = Z_STOP - 26; // it first pulls over this far ahead, then reverses
export const Z_END = Z_STOP - 170;

/* ---------- When things happen (scroll progress) ---------- */
export const PHASE = {
  beacon: [0.02, 0.05],
  drive: [0.06, 0.47],
  reverse: [0.49, 0.57],
  slide: [0.59, 0.63],
  tilt: [0.61, 0.655],
  winch: [0.66, 0.745],
  untilt: [0.75, 0.785],
  unslide: [0.765, 0.8],
  leave: [0.81, 1],
  dawn: [0.7, 1],
} as const;

type Range = readonly [number, number];

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lin = (p: number, [a, b]: Range) => clamp01((p - a) / (b - a));
const smooth = (t: number) => {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
};
const smoother = (t: number) => {
  const c = clamp01(t);
  return c * c * c * (c * (c * 6 - 15) + 10);
};
const easeInOut = (t: number) => {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
};

/* ---------- Truck ---------- */
export type TruckState = {
  x: number;
  z: number;
  yaw: number;
  beacon: number; // 0 off, 1 on
  reversing: boolean;
  slide: number;
  tilt: number;
};

const xArriving = (z: number) =>
  LANE + (SHOULDER - LANE) * smooth((Z_STOP - 3 - z) / 20);
const xLeaving = (z: number) =>
  SHOULDER + (LANE - SHOULDER) * smooth((Z_STOP - 6 - z) / 40);

export function truckAt(p: number): TruckState {
  const driving = easeInOut(lin(p, PHASE.drive));
  const reversing = easeInOut(lin(p, PHASE.reverse));
  const leaving = Math.pow(lin(p, PHASE.leave), 1.7);

  const z =
    lerp(0, Z_FAR, driving) + (Z_STOP - Z_FAR) * reversing + (Z_END - Z_STOP) * leaving;

  let x = SHOULDER;
  let slope = 0; // dx/dz
  const h = 0.3;
  if (p <= PHASE.drive[1]) {
    x = xArriving(z);
    slope = (xArriving(z + h) - xArriving(z - h)) / (2 * h);
  } else if (p >= PHASE.leave[0]) {
    x = xLeaving(z);
    slope = (xLeaving(z + h) - xLeaving(z - h)) / (2 * h);
  }

  return {
    x,
    z,
    yaw: Math.atan(slope),
    beacon: smooth(lin(p, PHASE.beacon)),
    reversing: p > PHASE.reverse[0] && p < PHASE.reverse[1],
    slide: BED.slideMax * (easeInOut(lin(p, PHASE.slide)) - easeInOut(lin(p, PHASE.unslide))),
    tilt: TILT_MAX * (easeInOut(lin(p, PHASE.tilt)) - easeInOut(lin(p, PHASE.untilt))),
  };
}

/* ---------- Stranded car ---------- */
export type CarState = {
  x: number;
  y: number;
  z: number;
  pitch: number;
  yaw: number;
  hazards: boolean;
  onGround: number; // 1 standing on the road, 0 lifted
  roll: number; // metres the wheels have rolled
};

/** Height of the surface the car's wheels stand on, in truck space. */
const surface = (z: number) => Math.max(0, (RAMP_FOOT_Z - z) * Math.tan(TILT_MAX));

export function carAt(p: number, truck: TruckState): CarState {
  if (p < PHASE.winch[0]) {
    return {
      x: SHOULDER,
      y: 0,
      z: Z_CAR,
      pitch: 0,
      yaw: 0,
      hazards: true,
      onGround: 1,
      roll: 0,
    };
  }

  let ly: number;
  let lz: number;
  let pitch: number;
  let roll = CAR_START_Z - CAR_LOADED_TILTED_Z;

  if (p < PHASE.winch[1]) {
    // pulled up the ramp: each axle follows the surface under it
    const w = easeInOut(lin(p, PHASE.winch));
    lz = lerp(CAR_START_Z, CAR_LOADED_TILTED_Z, w);
    const front = surface(lz - CAR_HALF_WHEELBASE);
    const rear = surface(lz + CAR_HALF_WHEELBASE);
    ly = (front + rear) / 2;
    pitch = Math.atan2(front - rear, 2 * CAR_HALF_WHEELBASE);
    roll = CAR_START_Z - lz;
  } else {
    // strapped down: moves with the bed
    const t = CAR_LOADED + truck.slide;
    const sin = Math.sin(truck.tilt);
    const cos = Math.cos(truck.tilt);
    ly = BED.pivotY + BED.thickness * cos - t * sin;
    lz = BED.pivotZ + BED.thickness * sin + t * cos;
    pitch = truck.tilt;
  }

  const sinY = Math.sin(truck.yaw);
  const cosY = Math.cos(truck.yaw);
  return {
    x: truck.x + lz * sinY,
    y: ly,
    z: truck.z + lz * cosY,
    pitch,
    yaw: truck.yaw,
    hazards: p < PHASE.winch[1],
    onGround: 1 - smooth(ly / 0.5),
    roll,
  };
}

/* ---------- Camera ---------- */
type Shot = {
  p: number;
  /** camera position, measured from the truck */
  from: [number, number, number];
  /** point the camera looks at, measured from the truck */
  at: [number, number, number];
  fov: number;
};

const SHOTS: Shot[] = [
  // the depot: low, in front of the truck
  { p: 0.0, from: [8.5, 2.0, -12.5], at: [0.5, 1.6, -0.5], fov: 34 },
  { p: 0.08, from: [9.5, 2.2, -11.5], at: [0.3, 1.6, -0.5], fov: 34 },
  // on the road: alongside
  { p: 0.2, from: [17.0, 2.6, -2.0], at: [0, 1.6, 0], fov: 32 },
  { p: 0.34, from: [16.5, 3.0, 3.5], at: [0, 1.5, -0.5], fov: 32 },
  // passing the stranded car: high, from behind
  { p: 0.43, from: [11.0, 7.5, 19.0], at: [1.0, 1.0, -8.0], fov: 36 },
  // pulled over, reversing: stay behind, the car comes into view
  { p: 0.51, from: [12.5, 6.5, 24.0], at: [0.5, 1.0, 2.0], fov: 36 },
  // stopped: truck and car together
  { p: 0.59, from: [14.5, 5.0, 21.0], at: [0, 1.0, 5.5], fov: 34 },
  // loading: low, looking along the ramp
  { p: 0.7, from: [11.5, 2.6, 15.0], at: [0, 1.3, 5.0], fov: 34 },
  // loaded: side on
  { p: 0.79, from: [12.0, 3.2, 3.0], at: [0, 1.7, 0.8], fov: 34 },
  // leaving: from behind
  { p: 0.89, from: [4.0, 3.2, 17.0], at: [-1.0, 1.8, -8.0], fov: 38 },
  // the end: rise above the road, dawn ahead
  { p: 1.0, from: [1.0, 8.5, 27.0], at: [-1.5, 3.0, -32.0], fov: 40 },
];

export type CameraState = {
  pos: [number, number, number];
  target: [number, number, number];
  fov: number;
};

export function cameraAt(p: number, truck: TruckState, aspect: number): CameraState {
  let i = 0;
  while (i < SHOTS.length - 2 && p > SHOTS[i + 1].p) i++;
  const a = SHOTS[i];
  const b = SHOTS[i + 1];
  const t = smoother((p - a.p) / (b.p - a.p));

  // tall screens: step back so the truck still fits across the frame
  const tall = aspect < 1.25;
  const back = tall ? Math.min(2.05, 1.25 / aspect) : 1;
  const rise = 1 + (back - 1) * 0.45;

  const from: [number, number, number] = [
    lerp(a.from[0], b.from[0], t) * back,
    lerp(a.from[1], b.from[1], t) * rise,
    lerp(a.from[2], b.from[2], t) * back,
  ];
  const at: [number, number, number] = [
    lerp(a.at[0], b.at[0], t),
    lerp(a.at[1], b.at[1], t),
    lerp(a.at[2], b.at[2], t),
  ];

  return {
    pos: [truck.x + from[0], from[1], truck.z + from[2]],
    target: [truck.x + at[0], at[1], truck.z + at[2]],
    fov: lerp(a.fov, b.fov, t) + (tall ? 8 : 0),
  };
}

/** 0 at night, 1 at dawn. */
export const dawnAt = (p: number) => smooth(lin(p, PHASE.dawn));

/* ---------- Words on screen ---------- */
/** [fade in from, fully in, fully in until, faded out] */
export const CAPTIONS: readonly (readonly [number, number, number, number])[] = [
  [-1, -0.5, 0.07, 0.12],
  [0.15, 0.19, 0.33, 0.38],
  [0.42, 0.46, 0.55, 0.59],
  [0.62, 0.66, 0.76, 0.8],
  [0.85, 0.89, 2, 3],
];

export function captionOpacity(p: number, range: readonly number[]) {
  const [a, b, c, d] = range;
  if (p <= a || p >= d) return 0;
  if (p < b) return (p - a) / (b - a);
  if (p > c) return 1 - (p - c) / (d - c);
  return 1;
}

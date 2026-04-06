import { ROUTES as OSM_ROUTES, TERMINAL_ACEB } from './osmRoutes'

export const ST = {
  active: { label: 'Active', dot: '#34c759', bg: '#f0fdf4', text: '#15803d' },
  idle: { label: 'Idle', dot: '#ff9f0a', bg: '#fff7ed', text: '#c2410c' },
  charging: {
    label: 'Charging',
    dot: '#007aff',
    bg: '#eff6ff',
    text: '#1d4ed8',
  },
  error: { label: 'Error', dot: '#ff3b30', bg: '#fff1f2', text: '#be123c' },
}

export const TERMINAL_POINT = TERMINAL_ACEB
export const ROUTES = OSM_ROUTES

const DEFAULT_ATTACHMENTS = {
  batteryModule: true,
  plow: true,
  saltDispenser: {
    installed: true,
    remainingPct: 70,
    remainingKg: 84,
    capacityKg: 120,
  },
  liquidSaltDispenser: {
    installed: true,
    remainingPct: 65,
    remainingLitres: 78,
    capacityLitres: 120,
  },
  brush: { installed: true },
  trackWheels: { installed: true },
  lcdScreen: true,
}

const ATTACHMENT_OVERRIDES = {
  'R-01': {
    saltDispenser: { remainingPct: 72, remainingKg: 86 },
    liquidSaltDispenser: { remainingPct: 69, remainingLitres: 83 },
  },
  'R-02': {
    saltDispenser: { remainingPct: 55, remainingKg: 66 },
    liquidSaltDispenser: { remainingPct: 61, remainingLitres: 73 },
  },
  'R-03': {
    plow: false,
    brush: false,
    saltDispenser: { remainingPct: 10, remainingKg: 12 },
    liquidSaltDispenser: {
      installed: false,
      remainingPct: 0,
      remainingLitres: 0,
    },
  },
  'R-04': {
    saltDispenser: { remainingPct: 80, remainingKg: 96 },
    liquidSaltDispenser: { remainingPct: 74, remainingLitres: 89 },
  },
  'R-05': {
    liquidSaltDispenser: {
      installed: false,
      remainingPct: 0,
      remainingLitres: 0,
    },
  },
  'R-06': {
    plow: false,
    brush: false,
    saltDispenser: { remainingPct: 40, remainingKg: 48 },
    liquidSaltDispenser: { remainingPct: 34, remainingLitres: 41 },
  },
  'R-07': {
    trackWheels: false,
    saltDispenser: { remainingPct: 48, remainingKg: 58 },
    liquidSaltDispenser: { remainingPct: 52, remainingLitres: 62 },
  },
  'R-08': {
    lcdScreen: false,
    saltDispenser: { remainingPct: 32, remainingKg: 38 },
    liquidSaltDispenser: { remainingPct: 46, remainingLitres: 55 },
  },
}

function buildAttachments(id) {
  const override = ATTACHMENT_OVERRIDES[id] ?? {}

  return {
    batteryModule: override.batteryModule ?? DEFAULT_ATTACHMENTS.batteryModule,
    plow: override.plow ?? DEFAULT_ATTACHMENTS.plow,
    saltDispenser: {
      ...DEFAULT_ATTACHMENTS.saltDispenser,
      ...(override.saltDispenser ?? {}),
    },
    liquidSaltDispenser: {
      ...DEFAULT_ATTACHMENTS.liquidSaltDispenser,
      ...(override.liquidSaltDispenser ?? {}),
    },
    brush:
      typeof override.brush === 'object'
        ? { ...DEFAULT_ATTACHMENTS.brush, ...override.brush }
        : (override.brush ?? DEFAULT_ATTACHMENTS.brush),
    trackWheels:
      typeof override.trackWheels === 'object'
        ? { ...DEFAULT_ATTACHMENTS.trackWheels, ...override.trackWheels }
        : (override.trackWheels ?? DEFAULT_ATTACHMENTS.trackWheels),
    lcdScreen: override.lcdScreen ?? DEFAULT_ATTACHMENTS.lcdScreen,
  }
}

export const ROBOT_META = [
  {
    id: 'R-01',
    name: 'Mustang I',
    zone: 'University College',
    status: 'active',
    battery: 87,
    task: 'Snow clearing - UC Hill path',
    salt: 72,
    deliveries: 14,
    speed: 2.1,
  },
  {
    id: 'R-02',
    name: 'Mustang II',
    zone: 'Thames Hall',
    status: 'active',
    battery: 64,
    task: 'Delivery - Lab supplies to Thames 204',
    salt: 55,
    deliveries: 21,
    speed: 1.8,
  },
  {
    id: 'R-03',
    name: 'Mustang III',
    zone: 'Somerville House',
    status: 'charging',
    battery: 23,
    task: 'Charging - Depot A',
    salt: 10,
    deliveries: 9,
    speed: 0,
  },
  {
    id: 'R-04',
    name: 'Mustang IV',
    zone: 'University Hospital',
    status: 'active',
    battery: 91,
    task: 'Snow clearing - Hospital perimeter',
    salt: 80,
    deliveries: 18,
    speed: 2.3,
  },
  {
    id: 'R-05',
    name: 'Mustang V',
    zone: 'Alumni Hall / WSRC',
    status: 'idle',
    battery: 78,
    task: 'Awaiting dispatch',
    salt: 65,
    deliveries: 7,
    speed: 0,
  },
  {
    id: 'R-06',
    name: 'Mustang VI',
    zone: 'Natural Sciences Centre',
    status: 'error',
    battery: 45,
    task: 'Obstacle detected - path blocked',
    salt: 40,
    deliveries: 4,
    speed: 0,
  },
  {
    id: 'R-07',
    name: 'Mustang VII',
    zone: 'Western Science Centre',
    status: 'active',
    battery: 56,
    task: 'Delivery - Medical supplies to WSC',
    salt: 48,
    deliveries: 11,
    speed: 1.5,
  },
  {
    id: 'R-08',
    name: 'Mustang VIII',
    zone: 'Elborn -> Lambton corridor',
    status: 'active',
    battery: 38,
    task: 'Snow clearing - Elborn to Lambton',
    salt: 32,
    deliveries: 6,
    speed: 1.9,
  },
].map((robot) => ({
  ...robot,
  attachments: buildAttachments(robot.id),
}))

export const INITIAL_ALERTS = [
  {
    id: 1,
    robot: 'R-06',
    type: 'error',
    msg: 'Obstacle detected at Natural Sciences Centre. Manual review needed.',
    time: '09:14',
    ack: false,
  },
  {
    id: 2,
    robot: 'R-03',
    type: 'warning',
    msg: 'Battery critical (23%). Returning to Depot A.',
    time: '09:08',
    ack: false,
  },
  {
    id: 3,
    robot: 'R-02',
    type: 'info',
    msg: 'Salt reservoir at 55% - schedule refill within 2 missions.',
    time: '08:55',
    ack: true,
  },
]

export const STEP = 0.007
export const ALERT_COLORS = { error: '#ff3b30', warning: '#ff9f0a', info: '#007aff' }

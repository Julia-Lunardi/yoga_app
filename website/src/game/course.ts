// The walk in the game: where everything stands, in scene units from the start.
export const PUDDLES = [640, 1060, 1500, 1960, 2340];
export const LAMPS = [520, 1180, 1840, 2480];
export const PAIRS = [960, 1400, 2050];
export const BENCHES = [740, 1620, 2240];

// [distance, height]. An arc over every puddle, plus some along the ground.
export const COINS: [number, number][] = [
  ...PUDDLES.flatMap((x): [number, number][] => [[x - 44, 162], [x, 182], [x + 44, 162]]),
  ...[330, 380, 430, 800, 850, 1230, 1280, 1330, 1700, 1750, 2130, 2180].map((x): [number, number] => [x, 56]),
];

export const at = (x: number, y: number) => `translate(${x},${y})`;

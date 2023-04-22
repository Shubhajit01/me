export function clamp(
  x: number,
  [y1, y2]: [number, number],
  [z1, z2]: [number, number],
) {
  if (x <= y1) {
    return z1;
  }
  if (x >= y2) {
    return z2;
  }
  const slope = (z2 - z1) / (y2 - y1);
  return z1 + slope * (x - y1);
}

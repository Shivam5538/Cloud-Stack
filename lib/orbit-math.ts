/**
 * Orbit geometry and 2.5D elliptical depth helpers.
 */

export interface OrbitPoint {
  x: number;
  y: number;
  /** -1 (far back) to +1 (front) */
  depth: number;
  scale: number;
  opacity: number;
  blur: number;
  zIndex: number;
}

/**
 * Computes screen-space position and depth cues for an orbiting node
 * on an elliptical plane tilted by ~60deg around the X axis.
 *
 * @param angle Current angle in radians
 * @param radius Horizontal radius in px
 * @param verticalFlatten Vertical compression factor (cos(60deg) ≈ 0.46)
 */
export function getOrbitPoint(
  angle: number,
  radius: number,
  verticalFlatten = 0.44
): OrbitPoint {
  const x = Math.cos(angle) * radius;
  const sinVal = Math.sin(angle);
  const y = sinVal * radius * verticalFlatten;

  // sinVal: -1 is top/back of ellipse, +1 is bottom/front
  const depth = sinVal;
  const normalized = (depth + 1) / 2; // 0 (back) -> 1 (front)

  const scale = 0.8 + normalized * 0.28; // 0.80 -> 1.08
  const opacity = 0.48 + normalized * 0.52; // 0.48 -> 1.0
  const blur = depth < -0.15 ? Math.abs(depth + 0.15) * 1.4 : 0; // slight blur at back
  const zIndex = Math.round(10 + normalized * 30);

  return { x, y, depth, scale, opacity, blur, zIndex };
}

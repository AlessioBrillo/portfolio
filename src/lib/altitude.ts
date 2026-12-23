/**
 * The gauge's rise-and-fall fill (ADR-0006, ADR-0010): the flight's altitude
 * as a pure function of page scroll progress. Ground and landing sit at 0,
 * cruise at the peak (1); climb and descent are linear ramps between the
 * anchors, whose scroll-progress fractions are measured from the live page
 * (`useAltitudeProfile`). Kept DOM-free so the profile is unit-testable and
 * the gauge cannot drift from the page structure.
 */
export interface FlightAnchors {
  /** Scroll progress at which the flight is on the ground (hero). */
  readonly ground: number;
  /** Scroll progress of the cruise peak (projects). */
  readonly cruise: number;
  /** Scroll progress of the night landing (contact). */
  readonly night: number;
}

export function flightPositionAt(progress: number, anchors: FlightAnchors): number {
  const { ground, cruise, night } = anchors;
  if (progress <= ground || progress >= night) return 0;
  // The clamp above guarantees ground < progress < night. While progress is
  // at or below cruise the climb ramp is valid; beyond it the descent ramp is
  // valid. Out-of-order anchors (e.g. cruise below ground) can only produce
  // flat or mirrored ramps, never a division by a non-positive distance.
  if (progress <= cruise) return (progress - ground) / (cruise - ground);
  return 1 - (progress - cruise) / (night - cruise);
}

/** Percent-based anchors relative to scene container (0–100). Tune after robot-hero.png is in place. */

export type SceneAnchor = { x: number; y: number };

export type SceneVariant = "desktop" | "mobile";

export type HeroSceneLayout = {
  robot: {
    /** Physical right in RTL (inline-start) */
    insetInlineStart: string;
    bottom?: string;
    top?: string;
    width: string;
    height: string;
    objectPosition: string;
    /** Mobile-only vertical nudge (e.g. "10%") */
    translateY?: string;
  };
  finger: SceneAnchor;
  core: SceneAnchor;
  textSafe: {
    /** Physical left edge offset (desktop) */
    left?: string;
    /** Physical left in RTL (inline-end) — mobile fallback */
    insetInlineEnd?: string;
    top: string;
    maxWidth: string;
  };
  coreFloat: { y: number; duration: number };
};

/** Head / sensor region on robot (% of robot box) for awareness glow */
export const heroAwareness = {
  desktop: { x: 62, y: 22 },
  mobile: { x: 50, y: 8 },
} as const;

export const heroScene: Record<SceneVariant, HeroSceneLayout> = {
  desktop: {
    robot: {
      insetInlineStart: "-6%",
      bottom: "-5%",
      width: "min(88vw, 1280px)",
      height: "min(115vh, 1200px)",
      objectPosition: "bottom right",
    },
    finger: { x: 58, y: 33 },
    core: { x: 47, y: 37 },
    textSafe: {
      left: "4%",
      top: "50%",
      maxWidth: "min(34vw, 460px)",
    },
    coreFloat: { y: 10, duration: 4.5 },
  },
  mobile: {
    robot: {
      insetInlineStart: "auto",
      top: "20%",
      bottom: "auto",
      width: "min(128vw, 660px)",
      height: "min(48vh, 460px)",
      objectPosition: "48% 16%",
      translateY: "0%",
    },
    finger: { x: 27, y: 38 },
    core: { x: 27, y: 33 },
    textSafe: {
      insetInlineEnd: "0",
      top: "0",
      maxWidth: "100%",
    },
    coreFloat: { y: 6, duration: 4 },
  },
};

export function beamPathFromAnchors(finger: SceneAnchor, core: SceneAnchor): string {
  const cx = (finger.x + core.x) / 2;
  const cy =
    core.y < finger.y
      ? (finger.y + core.y) / 2 - 4
      : Math.min(finger.y, core.y) - 6;
  return `M ${finger.x} ${finger.y} Q ${cx} ${cy}, ${core.x} ${core.y}`;
}

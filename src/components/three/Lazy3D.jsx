import { Component, Suspense, lazy, useState } from "react";
import { hasWebGL } from "./hooks";

// The 3D code (Three.js) is split into its own chunk and only loaded in the
// browser, after the page has rendered, so it never slows the first paint.
const HeroBackground = lazy(() => import("./HeroBackground"));
const SkillOrbit = lazy(() => import("./SkillOrbit"));

// If WebGL fails at runtime, show the fallback instead of breaking the page.
class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(err) {
    console.warn("3D scene disabled:", err);
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function useCan3D() {
  // Checked once per component; this is a browser-only app, so it is safe here.
  const [ok] = useState(hasWebGL);
  return ok;
}

export function Hero3DBackground({ fallback = null }) {
  const ok = useCan3D();
  if (!ok) return fallback;
  return (
    <Boundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <HeroBackground />
      </Suspense>
    </Boundary>
  );
}

// The skill rings need room on both sides of the photo, so they only appear
// from tablet width up; phones keep the scrolling skills list below.
const wideEnough = () => window.matchMedia("(min-width: 768px)").matches;

export function SkillOrbit3D({ skills }) {
  const ok = useCan3D();
  const [wide] = useState(wideEnough);
  if (!ok || !wide) return null;
  return (
    <Boundary fallback={null}>
      <Suspense fallback={null}>
        <SkillOrbit skills={skills} />
      </Suspense>
    </Boundary>
  );
}

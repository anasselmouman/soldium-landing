"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const LogoFragmentLayer = dynamic(
  () =>
    import("@/components/product/LogoFragmentLayer").then((m) => m.LogoFragmentLayer),
  { ssr: false },
);

export function LogoFragmentLayerDeferred() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mount = () => setReady(true);

    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(mount, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }

    const t = setTimeout(mount, 800);
    return () => clearTimeout(t);
  }, []);

  if (!ready) return null;

  return <LogoFragmentLayer />;
}

import { useEffect, useState } from "react";

export type DeviceMode = "mobile" | "desktop";

function detectDeviceMode(): DeviceMode {
  if (typeof window === "undefined") {
    return "desktop";
  }
  if (typeof window.matchMedia === "function") {
    const isNarrow = window.matchMedia("(max-width: 767px)").matches;
    const isCoarseSmall = window.matchMedia(
      "(pointer: coarse) and (max-width: 1023px)"
    ).matches;
    return isNarrow || isCoarseSmall ? "mobile" : "desktop";
  }
  return window.innerWidth < 768 ? "mobile" : "desktop";
}

export function useDeviceMode() {
  const [detectedMode, setDetectedMode] = useState<DeviceMode>(detectDeviceMode);
  const [overrideMode, setOverrideMode] = useState<DeviceMode | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const narrowQuery = window.matchMedia("(max-width: 767px)");
    const coarseQuery = window.matchMedia(
      "(pointer: coarse) and (max-width: 1023px)"
    );

    const handleChange = () => {
      setDetectedMode(detectDeviceMode());
    };

    narrowQuery.addEventListener("change", handleChange);
    coarseQuery.addEventListener("change", handleChange);

    return () => {
      narrowQuery.removeEventListener("change", handleChange);
      coarseQuery.removeEventListener("change", handleChange);
    };
  }, []);

  const activeMode = overrideMode ?? detectedMode;

  return {
    deviceMode: activeMode,
    detectedMode,
    isOverridden: overrideMode !== null,
    setOverrideMode,
  };
}

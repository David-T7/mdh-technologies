"use client";

import { useEffect, useRef } from "react";

/**
 * The one fixed canvas behind Home. <head> has already decided, before the
 * first paint, whether this visitor gets 3D (html[data-scene="3d"]) or the
 * flat stair — so nobody sees one swap for the other.
 *
 * With 3D, three.js loads once the page is idle, while the still picture of
 * the cube holds its place; the first rendered frame matches it exactly, and
 * the still fades out underneath (html[data-scene-live]).
 */
export function SceneMount() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const host = hostRef.current;
    const stage = document.querySelector<HTMLElement>("[data-stage]");
    if (root.dataset.scene !== "3d" || !host || !stage) return;

    let dispose: (() => void) | undefined;
    let cancelled = false;
    const toFlat = () => {
      root.removeAttribute("data-scene-live");
      root.dataset.scene = "flat";
      try {
        // Don't try 3D on this device again — for a week, so one busy moment doesn't remove it forever
        localStorage.setItem("mdh-scene-v2", `flat:${Date.now()}`);
      } catch {}
    };

    const start = () =>
      import("@/scene/runtime")
        .then(({ mountScene }) => {
          if (cancelled) return;
          dispose = mountScene({
            host,
            stage,
            onReady: () => root.setAttribute("data-scene-live", ""),
            onFail: toFlat,
          });
        })
        .catch(toFlat);

    const hasIdle = typeof window.requestIdleCallback === "function";
    const idle = hasIdle ? window.requestIdleCallback(start, { timeout: 1500 }) : setTimeout(start, 300);

    return () => {
      cancelled = true;
      if (hasIdle) window.cancelIdleCallback(idle as number);
      else clearTimeout(idle);
      dispose?.();
      root.removeAttribute("data-scene-live");
    };
  }, []);

  // Behind everything; the page's blue lives here so the canvas can sit on it
  return <div ref={hostRef} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 bg-blue" />;
}

/**
 * Runs in <head> before the first paint. 3D only when it will run well:
 * not for reduced motion, data saver, 2 GB of memory or less, no WebGL, or a
 * device that was too slow in the last 7 days. (For testing, ?scene=3d forces 3D and
 * forgets a remembered "too slow".) Without JavaScript the attribute is never
 * set, so the flat stair shows.
 */
export const sceneChoiceScript = `(function(){try{var d=document.documentElement,n=navigator,f=!window.WebGLRenderingContext;
if(matchMedia("(prefers-reduced-motion: reduce)").matches)f=1;
if(n.connection&&n.connection.saveData)f=1;
if(n.deviceMemory&&n.deviceMemory<=2)f=1;
try{var s=localStorage.getItem("mdh-scene-v2"),t=s&&+s.split(":")[1];if(t&&Date.now()-t<6048e5)f=1;else if(s)localStorage.removeItem("mdh-scene-v2")}catch(e){}
if(/[?&]scene=3d(&|$)/.test(location.search)){f=0;try{localStorage.removeItem("mdh-scene-v2")}catch(e){}}
d.setAttribute("data-scene",f?"flat":"3d")}catch(e){}})()`;

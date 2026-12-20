"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import styles from "../home/Portfolio.module.css";

export interface StageState {
  paused?: boolean;
  focus?: { index: number };
  onSelect?: (index: number) => void;
  onPause?: () => void;
}

export default function PointCloudHero({ children, ...props }: StageState & { children?: ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const state = useRef({ ...props });
  const renderer = useRef<ReturnType<typeof import("../home/renderStage").renderStage>>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    Object.assign(state.current, props);
    renderer.current?.update();
  }, [props]);

  useEffect(() => {
    let disposed = false;
    const element = canvas.current!;
    function lost(event: Event) {
      event.preventDefault();
      renderer.current?.dispose();
      renderer.current = null;
      setReady(false);
    }
    async function start() {
      try {
        const { renderStage } = await import("../home/renderStage");
        if (disposed) return;
        renderer.current = renderStage(element, state.current);
        if (renderer.current) setReady(true);
      } catch (error) {
        console.warn("Unable to start 3D scene", error);
      }
    }
    element.addEventListener("webglcontextlost", lost);
    element.addEventListener("webglcontextrestored", start);
    start();
    return () => {
      disposed = true;
      element.removeEventListener("webglcontextlost", lost);
      element.removeEventListener("webglcontextrestored", start);
      renderer.current?.dispose();
    };
  }, []);

  return (
    <div className={styles.scene} data-ready={ready}>
      {!ready && <div className={styles.poster} />}
      <canvas aria-hidden ref={canvas} />
      {children}
    </div>
  );
}

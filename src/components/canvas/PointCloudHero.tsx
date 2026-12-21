"use client";

import { type ReactNode, useEffect, useRef } from "react";
import styles from "../home/Portfolio.module.css";

export type SceneStatus = "loading" | "ready" | "fallback";

export interface StageState {
  paused: boolean;
  focus?: { index: number; landing?: boolean };
  onSelect: (index: number) => void;
  onLand: (index: number) => void;
  onPause: () => void;
  onStatus: (status: SceneStatus) => void;
}

export default function PointCloudHero({ children, ...props }: StageState & { children: ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const state = useRef({ ...props });
  const renderer = useRef<ReturnType<typeof import("../home/renderStage").renderStage>>(null);

  useEffect(() => {
    Object.assign(state.current, props);
    renderer.current?.update();
  }, [props]);

  useEffect(() => {
    let disposed = false;
    const element = canvas.current!;
    function fallback() {
      window.clearTimeout(timeout);
      renderer.current?.dispose();
      renderer.current = null;
      state.current.onStatus("fallback");
    }
    function lost(event: Event) {
      event.preventDefault();
      fallback();
    }
    async function start() {
      try {
        const { renderStage } = await import("../home/renderStage");
        if (disposed) return;
        renderer.current = renderStage(element, state.current, () => {
          window.clearTimeout(timeout);
          state.current.onStatus("ready");
        });
        if (!renderer.current) fallback();
      } catch (error) {
        console.warn("Unable to start 3D scene", error);
        if (!disposed) fallback();
      }
    }
    // Neither a stalled chunk nor an incomplete first frame should block navigation.
    const timeout = window.setTimeout(fallback, 3500);
    element.addEventListener("webglcontextlost", lost);
    element.addEventListener("webglcontextrestored", start);
    start();
    return () => {
      disposed = true;
      window.clearTimeout(timeout);
      element.removeEventListener("webglcontextlost", lost);
      element.removeEventListener("webglcontextrestored", start);
      renderer.current?.dispose();
    };
  }, []);

  return (
    <div className={styles.scene}>
      <canvas aria-hidden ref={canvas} />
      {children}
    </div>
  );
}

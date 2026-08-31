"use client";

import { useCallback, useEffect, useRef, type Dispatch, type SetStateAction } from "react";
import type { Node } from "@xyflow/react";
import { useReactFlow, useViewport } from "@xyflow/react";

/** Screen-space radius (px) within which cards fully expand */
const SCREEN_THRESHOLD = 380;
const MIN_SCALE = 0.72;
const MAX_SCALE = 1;
const MIN_OPACITY = 0.82;
const MAX_OPACITY = 1;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Expands project cards near the viewport center.
 * Uses screen-space distance so zoom-in actually brightens/scales nearby cards.
 */
export function useProximityExpansion(
  setNodes: Dispatch<SetStateAction<Node[]>>,
  enabled = true
) {
  const { x, y, zoom } = useViewport();
  const { flowToScreenPosition } = useReactFlow();
  const rafRef = useRef<number | null>(null);
  const lastSignature = useRef("");

  const updateProximity = useCallback(() => {
    if (!enabled) return;

    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    setNodes((currentNodes) => {
      let changed = false;
      const next = currentNodes.map((node) => {
        if (node.type !== "project") return node;

        const width = Number(node.style?.width ?? node.data.cardWidth ?? 280);
        const height = Number(node.style?.height ?? 220);
        const screen = flowToScreenPosition({
          x: node.position.x + width / 2,
          y: node.position.y + height / 2,
        });

        const dx = screen.x - centerX;
        const dy = screen.y - centerY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        // Zoom boost: when zoomed in, nearby cards expand more aggressively
        const zoomBoost = clamp((zoom - 0.6) / 1.2, 0, 1);
        const proximity = clamp(1 - distance / SCREEN_THRESHOLD, 0, 1);
        const combined = clamp(proximity * 0.75 + zoomBoost * proximity * 0.25 + proximity * 0.15, 0, 1);

        const scale = MIN_SCALE + (MAX_SCALE - MIN_SCALE) * combined;
        const opacity = MIN_OPACITY + (MAX_OPACITY - MIN_OPACITY) * combined;

        const prevScale = Number(node.data.proximityScale ?? -1);
        const prevOpacity = Number(node.data.proximityOpacity ?? -1);
        if (Math.abs(prevScale - scale) < 0.01 && Math.abs(prevOpacity - opacity) < 0.01) {
          return node;
        }

        changed = true;
        return {
          ...node,
          data: {
            ...node.data,
            proximityScale: scale,
            proximityOpacity: opacity,
          },
        };
      });

      return changed ? next : currentNodes;
    });
  }, [enabled, flowToScreenPosition, setNodes, zoom]);

  useEffect(() => {
    if (!enabled) {
      // Restore full visibility in admin / when disabled
      setNodes((current) =>
        current.map((node) =>
          node.type === "project"
            ? {
                ...node,
                data: {
                  ...node.data,
                  proximityScale: 1,
                  proximityOpacity: 1,
                },
              }
            : node
        )
      );
      return;
    }

    const signature = `${x.toFixed(1)}:${y.toFixed(1)}:${zoom.toFixed(3)}`;
    if (signature === lastSignature.current) return;
    lastSignature.current = signature;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(updateProximity);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [x, y, zoom, enabled, setNodes, updateProximity]);

  const onMove = useCallback(() => {
    if (!enabled) return;
    lastSignature.current = "";
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(updateProximity);
  }, [enabled, updateProximity]);

  return { onMove };
}

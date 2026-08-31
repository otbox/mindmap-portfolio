"use client";

import { useCallback } from "react";
import { BaseEdge, getBezierPath, useStore, type EdgeProps, type InternalNode, type Node } from "@xyflow/react";
import { getEdgeParams } from "@/lib/floatingEdgeUtils";

export default function FloatingEdge({
  id,
  source,
  target,
  markerEnd,
  style,
  animated,
}: EdgeProps) {
  const sourceNode = useStore(
    useCallback((store) => store.nodeLookup.get(source) as InternalNode<Node> | undefined, [source])
  );
  const targetNode = useStore(
    useCallback((store) => store.nodeLookup.get(target) as InternalNode<Node> | undefined, [target])
  );

  if (!sourceNode || !targetNode) {
    return null;
  }

  const { sx, sy, tx, ty, sourcePos, targetPos } = getEdgeParams(sourceNode, targetNode);

  const [edgePath] = getBezierPath({
    sourceX: sx,
    sourceY: sy,
    sourcePosition: sourcePos,
    targetX: tx,
    targetY: ty,
    targetPosition: targetPos,
  });

  return (
    <BaseEdge
      id={id}
      path={edgePath}
      markerEnd={markerEnd}
      style={style}
      className={animated ? "mindmap-floating-edge animated" : "mindmap-floating-edge"}
    />
  );
}

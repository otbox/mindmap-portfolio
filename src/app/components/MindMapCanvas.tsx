"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Edge, Node, NodeChange } from "@xyflow/react";
import {
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  applyNodeChanges,
  useNodesInitialized,
} from "@xyflow/react";
import { useProximityExpansion } from "@/hooks/useProximityExpansion";
import { nodeTypes } from "@/components/nodes/types";
import { edgeTypes } from "@/components/edges/types";

interface MindMapCanvasProps {
  initialNodes: Node[];
  initialEdges: Edge[];
  editable?: boolean;
  onNodeDragStop?: (node: Node) => void;
  onNodeResize?: (node: Node, width: number) => void;
  onNodeClick?: (node: Node) => void;
}

function MindMapInner({
  initialNodes,
  initialEdges,
  editable = false,
  onNodeDragStop,
  onNodeResize,
  onNodeClick,
}: MindMapCanvasProps) {
  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [edges, setEdges] = useState<Edge[]>(initialEdges);
  const nodesRef = useRef(nodes);
  nodesRef.current = nodes;
  const nodesInitialized = useNodesInitialized();

  const { onMove } = useProximityExpansion(setNodes, !editable);

  useEffect(() => {
    setNodes(
      initialNodes.map((node) => {
        if (node.type !== "project") return node;
        const width = Number(node.style?.width ?? node.data.cardWidth ?? node.width ?? 280);
        return {
          ...node,
          width,
          height: node.height ?? 220,
          data: { ...node.data, editable, cardWidth: width },
          style: { ...(node.style ?? {}), width },
        };
      })
    );
    setEdges(initialEdges.map((edge) => ({ ...edge, type: "floating" })));
  }, [initialNodes, initialEdges, editable]);

  useEffect(() => {
    if (!nodesInitialized) return;
    setEdges((current) => current.map((edge) => ({ ...edge, type: "floating" as const })));
  }, [nodesInitialized]);

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => {
      const finishedResizes: { node: Node; width: number }[] = [];

      for (const change of changes) {
        if (
          change.type === "dimensions" &&
          change.dimensions &&
          change.resizing === false
        ) {
          const found = nodesRef.current.find((n) => n.id === change.id);
          if (found?.type === "project") {
            finishedResizes.push({
              node: found,
              width: change.dimensions.width,
            });
          }
        }
      }

      setNodes((snapshot) => {
        const next = applyNodeChanges(changes, snapshot) as Node[];
        return next.map((node) => {
          if (node.type !== "project") return node;
          const width = Number(
            (node.style?.width as number | undefined) ??
              (node.data.cardWidth as number | undefined) ??
              280
          );
          return {
            ...node,
            data: { ...node.data, cardWidth: width, editable },
            style: { ...(node.style ?? {}), width },
          };
        });
      });

      if (editable && onNodeResize && finishedResizes.length > 0) {
        queueMicrotask(() => {
          for (const item of finishedResizes) {
            onNodeResize(
              {
                ...item.node,
                data: { ...item.node.data, cardWidth: item.width },
                style: { ...(item.node.style ?? {}), width: item.width },
              },
              item.width
            );
          }
        });
      }
    },
    [editable, onNodeResize]
  );

  const handleNodeDragStop = useCallback(
    (_event: React.MouseEvent, node: Node) => {
      if (editable && onNodeDragStop) {
        onNodeDragStop(node);
      }
    },
    [editable, onNodeDragStop]
  );

  const handleNodeClick = useCallback(
    (_event: React.MouseEvent, node: Node) => {
      if (onNodeClick) {
        onNodeClick(node);
      }
    },
    [onNodeClick]
  );

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onNodeDragStop={handleNodeDragStop}
      onNodeClick={handleNodeClick}
      onMove={onMove}
      onMoveEnd={onMove}
      nodeTypes={nodeTypes}
      edgeTypes={edgeTypes}
      nodesDraggable={editable}
      nodesConnectable={false}
      elementsSelectable
      defaultEdgeOptions={{
        type: "floating",
        animated: true,
        style: { stroke: "rgba(0, 255, 247, 0.55)", strokeWidth: 2 },
      }}
      panOnDrag
      zoomOnScroll
      fitView
      minZoom={0.25}
      maxZoom={2.5}
      colorMode="dark"
      proOptions={{ hideAttribution: true }}
    >
      <Background variant={BackgroundVariant.Dots} gap={28} size={1} color="#00fff733" />
      <Controls />
      <MiniMap
        nodeColor={(node) =>
          node.type === "category" ? "#ff00c8" : "#00fff7"
        }
        maskColor="rgba(8, 8, 16, 0.85)"
      />
    </ReactFlow>
  );
}

export default function MindMapCanvas(props: MindMapCanvasProps) {
  return (
    <ReactFlowProvider>
      <MindMapInner {...props} />
    </ReactFlowProvider>
  );
}

"use client";

import { useEffect, useState } from "react";
import {
  Handle,
  NodeResizer,
  Position,
  useNodeId,
  useUpdateNodeInternals,
  type NodeProps,
} from "@xyflow/react";
import { AnimatePresence, motion } from "motion/react";
import ImageCarousel, { resolveProjectImages } from "@/components/ImageCarousel";
import ProjectModuleCard from "@/components/ProjectModuleCard";
import type { ProjectModuleData } from "@/types/projectModule";

interface ProjectNodeData {
  title: string;
  description?: string;
  imageUrl?: string | null;
  imageUrls?: string[];
  githubUrl?: string | null;
  liveUrl?: string | null;
  cardWidth?: number;
  proximityScale?: number;
  proximityOpacity?: number;
  editable?: boolean;
  modules?: ProjectModuleData[];
  categoryTags?: Array<{ name: string; slug: string; color: string }>;
}

const MODULE_WIDTH = 200;
const MODULE_GAP = 10;
const MODULE_ACCENTS: Array<"cyan" | "green" | "magenta"> = ["cyan", "green", "magenta"];

const HANDLE_SIDES = [
  { position: Position.Top, label: "top" },
  { position: Position.Right, label: "right" },
  { position: Position.Bottom, label: "bottom" },
  { position: Position.Left, label: "left" },
] as const;

export default function ProjectNode({ data, selected }: NodeProps) {
  const nodeData = data as unknown as ProjectNodeData;
  const nodeId = useNodeId();
  const updateNodeInternals = useUpdateNodeInternals();
  const [expanded, setExpanded] = useState(false);

  const scale = nodeData.proximityScale ?? 0.85;
  const opacity = nodeData.proximityOpacity ?? 0.9;
  const width = nodeData.cardWidth ?? 280;
  const editable = Boolean(nodeData.editable);
  const images = resolveProjectImages(nodeData.imageUrls, nodeData.imageUrl);
  const modules = nodeData.modules ?? [];
  const categoryTags = nodeData.categoryTags ?? [];
  const hasModules = modules.length > 0;
  const expandedWidth =
    width + (expanded ? modules.length * (MODULE_WIDTH + MODULE_GAP) + 36 : 0);

  useEffect(() => {
    if (nodeId) {
      updateNodeInternals(nodeId);
    }
  }, [expanded, expandedWidth, nodeId, updateNodeInternals, modules.length]);

  function toggleExpanded() {
    setExpanded((prev) => !prev);
  }

  return (
    <motion.div
      animate={{ scale, opacity }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="mindmap-project-expandable"
      style={{ width: expandedWidth }}
    >
      {editable && (
        <NodeResizer
          isVisible={selected}
          minWidth={180}
          maxWidth={520}
          minHeight={160}
          keepAspectRatio={false}
          color="#00fff7"
          handleStyle={{ width: 8, height: 8, borderRadius: 2 }}
        />
      )}

      {HANDLE_SIDES.map(({ position, label }) => (
        <Handle
          key={`target-${label}`}
          type="target"
          position={position}
          id={`target-${label}`}
          className="mindmap-handle"
        />
      ))}

      <div className="mindmap-project-row">
        <div className="mindmap-project-node" style={{ width }}>
          <ImageCarousel images={images} alt={nodeData.title} width={width} height={140} />

          <div className="mindmap-project-content">
            <h3 className="mindmap-project-title">{nodeData.title}</h3>

            {categoryTags.length > 0 && (
              <div className="mindmap-project-tags">
                {categoryTags.map((tag) => (
                  <span
                    key={tag.slug}
                    className="mindmap-project-tag"
                    style={{
                      color: tag.color,
                      borderColor: `${tag.color}55`,
                      background: `${tag.color}14`,
                    }}
                  >
                    {tag.name}
                  </span>
                ))}
              </div>
            )}

            {nodeData.description && (
              <p className="mindmap-project-description">{nodeData.description}</p>
            )}

            <div className="mindmap-project-links">
              {nodeData.githubUrl && (
                <a
                  href={nodeData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mindmap-project-link nodrag nopan"
                >
                  💻
                </a>
              )}
              {nodeData.liveUrl && (
                <a
                  href={nodeData.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mindmap-project-link nodrag nopan"
                >
                  🔗
                </a>
              )}
            </div>
          </div>
        </div>

        {hasModules && (
          <button
            type="button"
            className={`mindmap-project-expand-btn nodrag nopan ${expanded ? "expanded" : ""}`}
            onClick={toggleExpanded}
            aria-expanded={expanded}
            aria-label={expanded ? "Recolher módulos" : "Expandir módulos"}
            title={expanded ? "Recolher" : "Ver frontend / backend"}
          >
            {expanded ? "‹" : "›"}
          </button>
        )}

        <AnimatePresence initial={false}>
          {expanded &&
            modules.map((mod, index) => (
              <motion.div
                key={mod.id || mod.slug}
                className="mindmap-project-module-wrap"
                initial={{ opacity: 0, x: -16, width: 0 }}
                animate={{ opacity: 1, x: 0, width: MODULE_WIDTH }}
                exit={{ opacity: 0, x: -16, width: 0 }}
                transition={{ duration: 0.22, ease: "easeOut", delay: index * 0.05 }}
              >
                <ProjectModuleCard
                  module={mod}
                  width={MODULE_WIDTH}
                  accent={MODULE_ACCENTS[index % MODULE_ACCENTS.length]}
                />
              </motion.div>
            ))}
        </AnimatePresence>
      </div>

      {HANDLE_SIDES.map(({ position, label }) => (
        <Handle
          key={`source-${label}`}
          type="source"
          position={position}
          id={`source-${label}`}
          className="mindmap-handle"
        />
      ))}
    </motion.div>
  );
}

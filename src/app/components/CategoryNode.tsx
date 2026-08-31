import { Handle, Position, type NodeProps } from "@xyflow/react";
import { motion } from "motion/react";

interface CategoryNodeData {
  label: string;
  color?: string;
  isRoot?: boolean;
}

const HANDLE_SIDES = [
  { position: Position.Top, label: "top" },
  { position: Position.Right, label: "right" },
  { position: Position.Bottom, label: "bottom" },
  { position: Position.Left, label: "left" },
] as const;

export default function CategoryNode({ data }: NodeProps) {
  const nodeData = data as unknown as CategoryNodeData;
  const color = nodeData.color ?? "#00fff7";
  const isRoot = nodeData.isRoot ?? false;

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="mindmap-category-node"
      style={{
        borderColor: color,
        boxShadow: `0 0 24px ${color}33`,
        minWidth: isRoot ? "140px" : "120px",
      }}
    >
      {!isRoot &&
        HANDLE_SIDES.map(({ position, label }) => (
          <Handle
            key={`target-${label}`}
            type="target"
            position={position}
            id={`target-${label}`}
            className="mindmap-handle"
          />
        ))}

      <span className="mindmap-category-label" style={{ color }}>
        {nodeData.label}
      </span>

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

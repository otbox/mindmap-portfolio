import { Position, type InternalNode, type Node, type XYPosition } from "@xyflow/react";

function getFallbackDimensions(node: InternalNode<Node>) {
  if (node.type === "project") {
    const cardWidth = Number(node.data?.cardWidth ?? node.width ?? 280);
    return { width: cardWidth, height: 220 };
  }

  const isRoot = Boolean(node.data?.isRoot);
  return { width: isRoot ? 140 : 120, height: 52 };
}

export function getNodeDimensions(node: InternalNode<Node>) {
  const fallback = getFallbackDimensions(node);
  return {
    width: node.measured.width ?? node.width ?? fallback.width,
    height: node.measured.height ?? node.height ?? fallback.height,
  };
}

function getNodeIntersection(
  intersectionNode: InternalNode<Node>,
  targetNode: InternalNode<Node>
): XYPosition {
  const { width, height } = getNodeDimensions(intersectionNode);
  const targetDimensions = getNodeDimensions(targetNode);

  const intersectionPosition = intersectionNode.internals.positionAbsolute;
  const targetPosition = targetNode.internals.positionAbsolute;

  const halfWidth = width / 2;
  const halfHeight = height / 2;
  const targetHalfWidth = targetDimensions.width / 2;
  const targetHalfHeight = targetDimensions.height / 2;

  const intersectionCenterX = intersectionPosition.x + halfWidth;
  const intersectionCenterY = intersectionPosition.y + halfHeight;
  const targetCenterX = targetPosition.x + targetHalfWidth;
  const targetCenterY = targetPosition.y + targetHalfHeight;

  const dx = targetCenterX - intersectionCenterX;
  const dy = targetCenterY - intersectionCenterY;

  if (halfWidth <= 0 || halfHeight <= 0) {
    return { x: intersectionCenterX, y: intersectionCenterY };
  }

  if (dx === 0 && dy === 0) {
    return { x: intersectionCenterX + halfWidth, y: intersectionCenterY };
  }

  const xx1 = dx / (2 * halfWidth) - dy / (2 * halfHeight);
  const yy1 = dx / (2 * halfWidth) + dy / (2 * halfHeight);
  const scale = 1 / (Math.abs(xx1) + Math.abs(yy1));
  const xx3 = scale * xx1;
  const yy3 = scale * yy1;

  return {
    x: halfWidth * (xx3 + yy3) + intersectionCenterX,
    y: halfHeight * (-xx3 + yy3) + intersectionCenterY,
  };
}

function getEdgePosition(
  node: InternalNode<Node>,
  intersectionPoint: XYPosition
): Position {
  const position = node.internals.positionAbsolute;
  const { width, height } = getNodeDimensions(node);

  const px = Math.round(intersectionPoint.x);
  const py = Math.round(intersectionPoint.y);
  const nx = Math.round(position.x);
  const ny = Math.round(position.y);

  if (px <= nx + 1) return Position.Left;
  if (px >= nx + width - 1) return Position.Right;
  if (py <= ny + 1) return Position.Top;
  if (py >= ny + height - 1) return Position.Bottom;

  return Position.Top;
}

export function getEdgeParams(source: InternalNode<Node>, target: InternalNode<Node>) {
  const sourcePoint = getNodeIntersection(source, target);
  const targetPoint = getNodeIntersection(target, source);

  return {
    sx: sourcePoint.x,
    sy: sourcePoint.y,
    tx: targetPoint.x,
    ty: targetPoint.y,
    sourcePos: getEdgePosition(source, sourcePoint),
    targetPos: getEdgePosition(target, targetPoint),
  };
}

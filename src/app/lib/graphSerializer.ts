import type { Edge, Node } from "@xyflow/react";
import type { GraphEdge, MindMapConfig, Project, ProjectModule, ProjectTag, Tag } from "@prisma/client";

export const ROOT_NODE_ID = "root";

type ProjectWithTags = Project & {
  tags: (ProjectTag & { tag: Tag })[];
  modules?: ProjectModule[];
};

type TagWithCount = Tag & {
  projects: ProjectTag[];
};

export interface GraphPayload {
  nodes: Node[];
  edges: Edge[];
}

export function serializeGraph(
  tags: TagWithCount[],
  projects: ProjectWithTags[],
  graphEdges: GraphEdge[],
  options?: { editable?: boolean; rootPosition?: Pick<MindMapConfig, "rootPositionX" | "rootPositionY"> }
): GraphPayload {
  const editable = options?.editable ?? false;
  const rootX = options?.rootPosition?.rootPositionX ?? 0;
  const rootY = options?.rootPosition?.rootPositionY ?? 0;

  const nodes: Node[] = [
    {
      id: ROOT_NODE_ID,
      type: "category",
      position: { x: rootX, y: rootY },
      width: 140,
      height: 52,
      data: {
        label: "Portfolio",
        color: "#ff00c8",
        isRoot: true,
      },
      draggable: editable,
    },
  ];

  const edges: Edge[] = [];

  for (const tag of tags) {
    nodes.push({
      id: `tag-${tag.id}`,
      type: "category",
      position: { x: tag.positionX, y: tag.positionY },
      width: 120,
      height: 52,
      data: {
        label: tag.name,
        color: tag.color,
        tagId: tag.id,
      },
    });

    edges.push({
      id: `e-root-${tag.id}`,
      type: "floating",
      source: ROOT_NODE_ID,
      target: `tag-${tag.id}`,
      animated: true,
    });
  }

  for (const project of projects) {
    const cardWidth = project.cardWidth ?? 280;
    nodes.push({
      id: `project-${project.id}`,
      type: "project",
      position: { x: project.positionX, y: project.positionY },
      width: cardWidth,
      height: 220,
      style: { width: cardWidth },
      data: {
        title: project.title,
        description: project.description,
        imageUrl: project.imageUrl,
        imageUrls: project.imageUrls?.length
          ? project.imageUrls
          : project.imageUrl
            ? [project.imageUrl]
            : [],
        githubUrl: project.githubUrl,
        liveUrl: project.liveUrl,
        tagIds: project.tags.map((t) => t.tagId),
        tags: project.tags.map((t) => t.tag.slug),
        categoryTags: project.tags.map((t) => ({
          name: t.tag.name,
          slug: t.tag.slug,
          color: t.tag.color,
        })),
        projectId: project.id,
        cardWidth,
        editable,
        modules: (project.modules ?? []).map((mod) => ({
          id: mod.id,
          slug: mod.slug,
          title: mod.title,
          description: mod.description,
          imageUrl: mod.imageUrl,
          imageUrls: mod.imageUrls?.length
            ? mod.imageUrls
            : mod.imageUrl
              ? [mod.imageUrl]
              : [],
          githubUrl: mod.githubUrl,
          liveUrl: mod.liveUrl,
          sortOrder: mod.sortOrder,
        })),
        proximityScale: editable ? 1 : 0.85,
        proximityOpacity: editable ? 1 : 0.9,
      },
    });

    for (const projectTag of project.tags) {
      edges.push({
        id: `e-tag-${projectTag.tagId}-project-${project.id}`,
        type: "floating",
        source: `tag-${projectTag.tagId}`,
        target: `project-${project.id}`,
        animated: true,
      });
    }
  }

  for (const edge of graphEdges) {
    edges.push({
      id: `e-project-${edge.id}`,
      type: "floating",
      source: `project-${edge.sourceId}`,
      target: `project-${edge.targetId}`,
      label: edge.label,
      animated: true,
    });
  }

  return { nodes, edges };
}

export function parseProjectNodeId(nodeId: string) {
  if (!nodeId.startsWith("project-")) return null;
  return nodeId.replace("project-", "");
}

export function parseTagNodeId(nodeId: string) {
  if (!nodeId.startsWith("tag-")) return null;
  return nodeId.replace("tag-", "");
}

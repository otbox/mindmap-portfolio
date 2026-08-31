import { prisma } from "@/lib/prisma";
import { serializeGraph } from "@/lib/graphSerializer";
import {
  computeProjectPosition,
  computeTagPosition,
  slugify,
} from "@/lib/positioning";
import type { ProjectModuleInput } from "@/types/projectModule";

export async function loadGraphData(options?: { editable?: boolean }) {
  const [tags, projects, graphEdges, config] = await Promise.all([
    prisma.tag.findMany({ include: { projects: true } }),
    prisma.project.findMany({
      include: {
        tags: { include: { tag: true } },
        modules: { orderBy: { sortOrder: "asc" } },
      },
    }),
    prisma.graphEdge.findMany(),
    getMindMapConfig(),
  ]);

  return serializeGraph(tags, projects, graphEdges, {
    editable: options?.editable,
    rootPosition: config,
  });
}

export async function loadProjectList() {
  return prisma.project.findMany({
    orderBy: { createdAt: "asc" },
    select: {
      id: true,
      title: true,
      description: true,
      imageUrl: true,
      imageUrls: true,
      githubUrl: true,
      liveUrl: true,
    },
  });
}

export async function getProjectById(projectId: string) {
  return prisma.project.findUnique({
    where: { id: projectId },
    include: {
      tags: { include: { tag: true } },
      modules: { orderBy: { sortOrder: "asc" } },
    },
  });
}

export async function updateProjectDetails(
  projectId: string,
  input: RegisterProjectInput
) {
  const imageUrls = [
    ...(input.imageUrls ?? []),
    ...(input.imageUrl && !(input.imageUrls ?? []).includes(input.imageUrl)
      ? [input.imageUrl]
      : []),
  ].filter(Boolean);

  const tagSlugs = (input.tags ?? ["web"]).map((t) => slugify(t));
  const tagRecords = await Promise.all(
    tagSlugs.map(async (slug) => {
      const name = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
      return prisma.tag.upsert({
        where: { slug },
        create: { slug, name, positionX: 0, positionY: 0 },
        update: {},
      });
    })
  );

  await prisma.$transaction([
    prisma.project.update({
      where: { id: projectId },
      data: {
        title: input.title,
        description: input.description,
        imageUrl: imageUrls[0] ?? input.imageUrl,
        imageUrls,
        githubUrl: input.githubUrl,
        liveUrl: input.liveUrl,
      },
    }),
    prisma.projectTag.deleteMany({ where: { projectId } }),
    ...tagRecords.map((tag) =>
      prisma.projectTag.create({
        data: { projectId, tagId: tag.id },
      })
    ),
  ]);

  return getProjectById(projectId);
}

interface RegisterProjectInput {
  title: string;
  description: string;
  imageUrl?: string;
  imageUrls?: string[];
  githubUrl?: string;
  liveUrl?: string;
  tags?: string[];
}

export async function registerProject(input: RegisterProjectInput) {
  const tagSlugs = (input.tags ?? ["web"]).map((t) => slugify(t));
  const tagRecords = await Promise.all(
    tagSlugs.map(async (slug) => {
      const name = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
      return prisma.tag.upsert({
        where: { slug },
        create: {
          slug,
          name,
          positionX: 0,
          positionY: 0,
        },
        update: {},
      });
    })
  );

  const primaryTag = tagRecords[0];
  const siblingCount = await prisma.projectTag.count({
    where: { tagId: primaryTag.id },
  });

  const position = computeProjectPosition(
    primaryTag.positionX,
    primaryTag.positionY,
    siblingCount,
    siblingCount + 1
  );

  const imageUrls = [
    ...(input.imageUrls ?? []),
    ...(input.imageUrl && !(input.imageUrls ?? []).includes(input.imageUrl)
      ? [input.imageUrl]
      : []),
  ].filter(Boolean);

  const project = await prisma.project.create({
    data: {
      title: input.title,
      description: input.description,
      imageUrl: imageUrls[0] ?? input.imageUrl,
      imageUrls,
      githubUrl: input.githubUrl,
      liveUrl: input.liveUrl,
      positionX: position.x,
      positionY: position.y,
    },
  });

  for (const tag of tagRecords) {
    await prisma.projectTag.create({
      data: { projectId: project.id, tagId: tag.id },
    });
  }

  return project;
}

export async function updateNodePosition(
  nodeId: string,
  positionX: number,
  positionY: number,
  cardWidth?: number
) {
  if (nodeId === "root") {
    return updateRootPosition(positionX, positionY);
  }

  if (nodeId.startsWith("project-")) {
    const projectId = nodeId.replace("project-", "");
    return prisma.project.update({
      where: { id: projectId },
      data: {
        positionX,
        positionY,
        ...(typeof cardWidth === "number" ? { cardWidth } : {}),
      },
    });
  }

  if (nodeId.startsWith("tag-")) {
    const tagId = nodeId.replace("tag-", "");
    return prisma.tag.update({
      where: { id: tagId },
      data: { positionX, positionY },
    });
  }

  return null;
}

export async function updateProjectCardWidth(projectId: string, cardWidth: number) {
  return prisma.project.update({
    where: { id: projectId },
    data: { cardWidth },
  });
}

export async function deleteProject(projectId: string) {
  return prisma.project.delete({ where: { id: projectId } });
}

export async function createProjectManual(input: RegisterProjectInput) {
  return registerProject(input);
}

export async function getProjectModules(projectId: string) {
  return prisma.projectModule.findMany({
    where: { projectId },
    orderBy: { sortOrder: "asc" },
  });
}

export async function replaceProjectModules(
  projectId: string,
  modules: ProjectModuleInput[]
) {
  const normalized = modules.map((mod, index) => {
    const imageUrls = [
      ...(mod.imageUrls ?? []),
      ...(mod.imageUrl && !(mod.imageUrls ?? []).includes(mod.imageUrl)
        ? [mod.imageUrl]
        : []),
    ].filter(Boolean);

    return {
      slug: slugify(mod.slug || mod.title),
      title: mod.title,
      description: mod.description,
      imageUrl: imageUrls[0] ?? mod.imageUrl,
      imageUrls,
      githubUrl: mod.githubUrl,
      liveUrl: mod.liveUrl,
      sortOrder: mod.sortOrder ?? index,
    };
  });

  await prisma.$transaction([
    prisma.projectModule.deleteMany({ where: { projectId } }),
    ...normalized.map((mod) =>
      prisma.projectModule.create({
        data: { projectId, ...mod },
      })
    ),
  ]);

  return getProjectModules(projectId);
}

export async function ensureDefaultTags() {
  const defaults = [
    { name: "Web", slug: "web", color: "#00fff7" },
    { name: "Mobile", slug: "mobile", color: "#ff00c8" },
    { name: "Backend", slug: "backend", color: "#39ff14" },
  ];

  for (let i = 0; i < defaults.length; i++) {
    const position = computeTagPosition(i, defaults.length);
    await prisma.tag.upsert({
      where: { slug: defaults[i].slug },
      create: {
        ...defaults[i],
        positionX: position.x,
        positionY: position.y,
      },
      update: {},
    });
  }
}

export async function getMindMapConfig() {
  return prisma.mindMapConfig.upsert({
    where: { id: "default" },
    create: { id: "default" },
    update: {},
  });
}

export async function updateRootPosition(positionX: number, positionY: number) {
  return prisma.mindMapConfig.upsert({
    where: { id: "default" },
    create: {
      id: "default",
      rootPositionX: positionX,
      rootPositionY: positionY,
    },
    update: {
      rootPositionX: positionX,
      rootPositionY: positionY,
    },
  });
}

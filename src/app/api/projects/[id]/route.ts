import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getProjectById, loadGraphData, updateProjectDetails } from "@/lib/projectService";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_req: Request, context: RouteContext) {
  const session = await requireAdmin(_req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const project = await getProjectById(id);

    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    return NextResponse.json({
      project: {
        id: project.id,
        title: project.title,
        description: project.description,
        imageUrl: project.imageUrl,
        imageUrls: project.imageUrls,
        githubUrl: project.githubUrl,
        liveUrl: project.liveUrl,
        cardWidth: project.cardWidth,
        tags: project.tags.map((t) => t.tag.slug),
        modules: project.modules.map((mod) => ({
          id: mod.id,
          slug: mod.slug,
          title: mod.title,
          description: mod.description,
          imageUrl: mod.imageUrl,
          imageUrls: mod.imageUrls,
          githubUrl: mod.githubUrl,
          liveUrl: mod.liveUrl,
          sortOrder: mod.sortOrder,
        })),
      },
    });
  } catch (error) {
    console.error("GET /api/projects/[id] failed:", error);
    return NextResponse.json({ error: "Failed to load project" }, { status: 500 });
  }
}

export async function PATCH(req: Request, context: RouteContext) {
  const session = await requireAdmin(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = await req.json();

    if (!body.title || !body.description) {
      return NextResponse.json(
        { error: "title and description are required" },
        { status: 400 }
      );
    }

    const project = await updateProjectDetails(id, {
      title: body.title,
      description: body.description,
      imageUrl: body.imageUrl,
      imageUrls: Array.isArray(body.imageUrls) ? body.imageUrls : undefined,
      githubUrl: body.githubUrl,
      liveUrl: body.liveUrl,
      tags: body.tags,
    });

    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    const graph = await loadGraphData({ editable: true });
    return NextResponse.json({ ok: true, project, graph });
  } catch (error) {
    console.error("PATCH /api/projects/[id] failed:", error);
    return NextResponse.json({ error: "Failed to update project" }, { status: 500 });
  }
}

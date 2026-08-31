import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { createProjectManual, loadGraphData } from "@/lib/projectService";

export async function POST(req: Request) {
  const session = await requireAdmin(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();

    if (!body.title || !body.description) {
      return NextResponse.json(
        { error: "title and description are required" },
        { status: 400 }
      );
    }

    const project = await createProjectManual({
      title: body.title,
      description: body.description,
      imageUrl: body.imageUrl,
      imageUrls: Array.isArray(body.imageUrls) ? body.imageUrls : undefined,
      githubUrl: body.githubUrl,
      liveUrl: body.liveUrl,
      tags: body.tags,
    });

    const graph = await loadGraphData({ editable: true });
    return NextResponse.json({ ok: true, project, graph }, { status: 201 });
  } catch (error) {
    console.error("POST /api/projects/create failed:", error);
    return NextResponse.json({ error: "Create failed" }, { status: 500 });
  }
}

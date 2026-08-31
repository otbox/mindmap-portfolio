import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import {
  getProjectModules,
  loadGraphData,
  replaceProjectModules,
} from "@/lib/projectService";
import type { ProjectModuleInput } from "@/types/projectModule";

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
    const modules = await getProjectModules(id);
    return NextResponse.json({ modules });
  } catch (error) {
    console.error("GET /api/projects/[id]/modules failed:", error);
    return NextResponse.json({ error: "Failed to load modules" }, { status: 500 });
  }
}

export async function PUT(req: Request, context: RouteContext) {
  const session = await requireAdmin(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = await req.json();
    const modules = (body.modules ?? []) as ProjectModuleInput[];

    if (!Array.isArray(modules)) {
      return NextResponse.json({ error: "modules must be an array" }, { status: 400 });
    }

    for (const mod of modules) {
      if (!mod.slug || !mod.title || !mod.description) {
        return NextResponse.json(
          { error: "Each module requires slug, title and description" },
          { status: 400 }
        );
      }
    }

    const saved = await replaceProjectModules(id, modules);
    const graph = await loadGraphData({ editable: true });
    return NextResponse.json({ ok: true, modules: saved, graph });
  } catch (error) {
    console.error("PUT /api/projects/[id]/modules failed:", error);
    return NextResponse.json({ error: "Failed to save modules" }, { status: 500 });
  }
}

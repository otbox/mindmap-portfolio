import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { parseProjectNodeId } from "@/lib/graphSerializer";
import {
  deleteProject,
  loadGraphData,
  updateNodePosition,
  updateProjectCardWidth,
} from "@/lib/projectService";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const editable = searchParams.get("editable") === "1";
    const data = await loadGraphData({ editable });
    return NextResponse.json(data);
  } catch (error) {
    console.error("GET /api/projects failed:", error);
    return NextResponse.json(
      { error: "Failed to load projects graph" },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request) {
  const session = await requireAdmin(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const nodeId = body.id as string;
    const position = body.position as { x: number; y: number } | undefined;
    const cardWidth = body.cardWidth as number | undefined;

    if (!nodeId) {
      return NextResponse.json({ error: "id required" }, { status: 400 });
    }

    if (typeof cardWidth === "number" && !position) {
      const projectId = parseProjectNodeId(nodeId);
      if (!projectId) {
        return NextResponse.json({ error: "Only projects support cardWidth" }, { status: 400 });
      }
      await updateProjectCardWidth(projectId, cardWidth);
      const data = await loadGraphData({ editable: true });
      return NextResponse.json({ ok: true, graph: data });
    }

    if (!position) {
      return NextResponse.json({ error: "id and position required" }, { status: 400 });
    }

    const updated = await updateNodePosition(
      nodeId,
      position.x,
      position.y,
      typeof cardWidth === "number" ? cardWidth : undefined
    );
    if (!updated) {
      return NextResponse.json({ error: "Node not found" }, { status: 404 });
    }

    const data = await loadGraphData({ editable: true });
    return NextResponse.json({ ok: true, graph: data });
  } catch (error) {
    console.error("PUT /api/projects failed:", error);
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const session = await requireAdmin(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const nodeId = body.id as string;
    const projectId = parseProjectNodeId(nodeId) ?? body.projectId;

    if (!projectId) {
      return NextResponse.json({ error: "Project id required" }, { status: 400 });
    }

    await deleteProject(projectId);
    const data = await loadGraphData({ editable: true });
    return NextResponse.json({ ok: true, graph: data });
  } catch (error) {
    console.error("DELETE /api/projects failed:", error);
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}

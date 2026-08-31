import { NextResponse } from "next/server";
import { loadProjectList } from "@/lib/projectService";

export async function GET() {
  try {
    const projects = await loadProjectList();
    return NextResponse.json({ projects });
  } catch (error) {
    console.error("GET /api/projects/list failed:", error);
    return NextResponse.json(
      { error: "Failed to load project list" },
      { status: 500 }
    );
  }
}

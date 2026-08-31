import { NextResponse } from "next/server";
import { validateApiKey } from "@/lib/apiKey";
import { registerProject } from "@/lib/projectService";

export async function POST(req: Request) {
  if (!validateApiKey(req)) {
    return NextResponse.json({ error: "Invalid API key" }, { status: 401 });
  }

  try {
    const body = await req.json();

    if (!body.title || !body.description) {
      return NextResponse.json(
        { error: "title and description are required" },
        { status: 400 }
      );
    }

    const project = await registerProject({
      title: body.title,
      description: body.description,
      imageUrl: body.imageUrl,
      imageUrls: Array.isArray(body.imageUrls) ? body.imageUrls : undefined,
      githubUrl: body.githubUrl,
      liveUrl: body.liveUrl,
      tags: body.tags,
    });

    return NextResponse.json({ ok: true, project }, { status: 201 });
  } catch (error) {
    console.error("POST /api/projects/register failed:", error);
    return NextResponse.json({ error: "Registration failed" }, { status: 500 });
  }
}

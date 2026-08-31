"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import type { Edge, Node } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import MindMapCanvas from "@/components/MindMapCanvas";
import CreateNodeButton from "@/components/admin/CreateNodeButton";
import ModuleEditor from "@/components/admin/ModuleEditor";
import ProjectEditor, { type AdminProjectDetail } from "@/components/admin/ProjectEditor";
import type { ProjectModuleData, ProjectModuleInput } from "@/types/projectModule";

type SelectedProject = AdminProjectDetail & { modules: ProjectModuleInput[] };

function projectFromNode(node: Node): SelectedProject {
  const modules = ((node.data.modules ?? []) as ProjectModuleData[]).map((mod) => ({
    slug: mod.slug,
    title: mod.title,
    description: mod.description,
    githubUrl: mod.githubUrl ?? undefined,
    liveUrl: mod.liveUrl ?? undefined,
    imageUrls: mod.imageUrls ?? [],
    sortOrder: mod.sortOrder,
  }));

  return {
    id: String(node.data.projectId),
    title: String(node.data.title ?? ""),
    description: String(node.data.description ?? ""),
    imageUrls: (node.data.imageUrls as string[] | undefined) ?? [],
    githubUrl: (node.data.githubUrl as string | null | undefined) ?? null,
    liveUrl: (node.data.liveUrl as string | null | undefined) ?? null,
    tags: (node.data.tags as string[] | undefined) ?? [],
    modules,
  };
}

function findProjectNode(graph: { nodes: Node[] }, projectId: string) {
  return graph.nodes.find(
    (node) => node.type === "project" && String(node.data.projectId) === projectId
  );
}

export default function AdminPage() {
  const [graph, setGraph] = useState<{ nodes: Node[]; edges: Edge[] } | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("web");
  const [githubUrl, setGithubUrl] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [imageUrls, setImageUrls] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<SelectedProject | null>(null);

  const loadGraph = useCallback(async () => {
    const res = await fetch("/api/projects?editable=1", { credentials: "include" });
    if (!res.ok) throw new Error("Failed to load graph");
    return res.json();
  }, []);

  useEffect(() => {
    loadGraph()
      .then(setGraph)
      .catch((err) => console.error(err));
  }, [loadGraph]);

  const handleNodeDragStop = useCallback(async (node: Node) => {
    const cardWidth =
      node.type === "project"
        ? Number(node.style?.width ?? node.data.cardWidth ?? 280)
        : undefined;

    await fetch("/api/projects", {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: node.id,
        position: node.position,
        ...(cardWidth ? { cardWidth } : {}),
      }),
    });
  }, []);

  const handleNodeResize = useCallback(async (node: Node, width: number) => {
    if (node.type !== "project") return;

    setMessage(`Largura salva: ${Math.round(width)}px`);
    await fetch("/api/projects", {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: node.id,
        cardWidth: width,
      }),
    });
  }, []);

  const handleNodeClick = useCallback((node: Node) => {
    if (node.type !== "project" || !node.data.projectId) return;
    setMessage(null);
    setSelectedProject(projectFromNode(node));
  }, []);

  const handleGraphSaved = useCallback((nextGraph: { nodes: Node[]; edges: Edge[] }) => {
    setGraph(nextGraph);
    setSelectedProject((current) => {
      if (!current) return current;
      const node = findProjectNode(nextGraph, current.id);
      return node ? projectFromNode(node) : current;
    });
  }, []);

  async function handleCreate(event: FormEvent) {
    event.preventDefault();
    setMessage(null);

    const res = await fetch("/api/projects/create", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        description,
        githubUrl: githubUrl || undefined,
        liveUrl: liveUrl || undefined,
        imageUrls: imageUrls
          .split(/[\n,]/)
          .map((u) => u.trim())
          .filter(Boolean),
        tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
      }),
    });

    if (!res.ok) {
      setMessage("Erro ao criar projeto");
      return;
    }

    const data = await res.json();
    setGraph(data.graph);

    if (data.project?.id) {
      const node = findProjectNode(data.graph, data.project.id);
      setSelectedProject(
        node
          ? projectFromNode(node)
          : {
              id: data.project.id,
              title: data.project.title,
              description: data.project.description,
              imageUrls: data.project.imageUrls ?? [],
              githubUrl: data.project.githubUrl,
              liveUrl: data.project.liveUrl,
              tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
              modules: [],
            }
      );
    }

    setTitle("");
    setDescription("");
    setGithubUrl("");
    setLiveUrl("");
    setImageUrls("");
    setTags("web");
    setMessage("Projeto criado");
  }

  if (!graph) {
    return <div className="mindmap-loading-screen">Carregando admin...</div>;
  }

  return (
    <div className="admin-page">
      <aside className="admin-sidebar">
        <h1>Admin Mind Map</h1>
        <p className="admin-hint">
          Clique num card de projeto para editar suas propriedades e módulos. Arraste
          para reposicionar ou use as alças para redimensionar.
        </p>

        {selectedProject && (
          <>
            <ProjectEditor
              key={selectedProject.id}
              project={selectedProject}
              onSaved={handleGraphSaved}
              onMessage={setMessage}
            />
            <ModuleEditor
              key={`${selectedProject.id}-modules`}
              projectId={selectedProject.id}
              projectTitle={selectedProject.title}
              initialModules={selectedProject.modules}
              onSaved={handleGraphSaved}
              onMessage={setMessage}
            />
          </>
        )}

        <section className="admin-create-panel">
          <h2>{selectedProject ? "Novo projeto" : "Criar projeto"}</h2>
          <form className="admin-form" onSubmit={handleCreate}>
            <label>
              Título
              <input value={title} onChange={(e) => setTitle(e.target.value)} required />
            </label>
            <label>
              Descrição
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                rows={4}
              />
            </label>
            <label>
              Tags (vírgula)
              <input value={tags} onChange={(e) => setTags(e.target.value)} />
            </label>
            <label>
              GitHub URL
              <input value={githubUrl} onChange={(e) => setGithubUrl(e.target.value)} />
            </label>
            <label>
              Live URL
              <input value={liveUrl} onChange={(e) => setLiveUrl(e.target.value)} />
            </label>
            <label>
              Imagens (URL, uma por linha)
              <textarea
                value={imageUrls}
                onChange={(e) => setImageUrls(e.target.value)}
                rows={3}
                placeholder="/projects/tmdb/hero.png"
              />
            </label>
            <CreateNodeButton />
            <button type="submit" className="admin-submit-btn">
              Salvar projeto
            </button>
          </form>
        </section>

        {message && <p className="admin-message">{message}</p>}
      </aside>
      <div className="admin-canvas">
        <MindMapCanvas
          initialNodes={graph.nodes}
          initialEdges={graph.edges}
          editable
          onNodeDragStop={handleNodeDragStop}
          onNodeResize={handleNodeResize}
          onNodeClick={handleNodeClick}
        />
      </div>
    </div>
  );
}

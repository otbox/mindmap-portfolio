"use client";

import { FormEvent, useEffect, useState } from "react";

import type { Edge, Node } from "@xyflow/react";

export interface AdminProjectDetail {
  id: string;
  title: string;
  description: string;
  imageUrl?: string | null;
  imageUrls: string[];
  githubUrl?: string | null;
  liveUrl?: string | null;
  tags: string[];
}

interface ProjectEditorProps {
  project: AdminProjectDetail;
  onSaved: (graph: { nodes: Node[]; edges: Edge[] }) => void;
  onMessage: (message: string) => void;
}

export default function ProjectEditor({
  project,
  onSaved,
  onMessage,
}: ProjectEditorProps) {
  const [title, setTitle] = useState(project.title);
  const [description, setDescription] = useState(project.description);
  const [tags, setTags] = useState(project.tags.join(", "));
  const [githubUrl, setGithubUrl] = useState(project.githubUrl ?? "");
  const [liveUrl, setLiveUrl] = useState(project.liveUrl ?? "");
  const [imageUrls, setImageUrls] = useState((project.imageUrls ?? []).join("\n"));

  useEffect(() => {
    setTitle(project.title);
    setDescription(project.description);
    setTags((project.tags ?? []).join(", "));
    setGithubUrl(project.githubUrl ?? "");
    setLiveUrl(project.liveUrl ?? "");
    setImageUrls((project.imageUrls ?? []).join("\n"));
  }, [project]);

  async function handleSave(event: FormEvent) {
    event.preventDefault();

    const res = await fetch(`/api/projects/${project.id}`, {
      method: "PATCH",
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
      onMessage("Erro ao atualizar projeto");
      return;
    }

    const data = await res.json();
    onSaved(data.graph);
    onMessage(`Projeto "${title}" atualizado`);
  }

  return (
    <section className="admin-edit-panel">
      <h2>Editar — {project.title}</h2>
      <form className="admin-form" onSubmit={handleSave}>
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
          />
        </label>
        <button type="submit" className="admin-submit-btn">
          Salvar alterações
        </button>
      </form>
    </section>
  );
}

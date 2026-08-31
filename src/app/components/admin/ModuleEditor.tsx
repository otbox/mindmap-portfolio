"use client";

import { FormEvent, useEffect, useState } from "react";
import type { Edge, Node } from "@xyflow/react";
import type { ProjectModuleInput } from "@/types/projectModule";

interface ModuleEditorProps {
  projectId: string;
  projectTitle: string;
  initialModules: ProjectModuleInput[];
  onSaved: (graph: { nodes: Node[]; edges: Edge[] }) => void;
  onMessage: (message: string) => void;
}

function emptyModule(slug = "", title = ""): ProjectModuleInput {
  return {
    slug,
    title,
    description: "",
    githubUrl: "",
    liveUrl: "",
    imageUrls: [],
  };
}

export default function ModuleEditor({
  projectId,
  projectTitle,
  initialModules,
  onSaved,
  onMessage,
}: ModuleEditorProps) {
  const [modules, setModules] = useState<ProjectModuleInput[]>(initialModules);

  useEffect(() => {
    setModules(initialModules);
  }, [projectId, initialModules]);

  function updateModule(index: number, patch: Partial<ProjectModuleInput>) {
    setModules((prev) =>
      prev.map((mod, i) => (i === index ? { ...mod, ...patch } : mod))
    );
  }

  function addModule() {
    setModules((prev) => [...prev, emptyModule()]);
  }

  function removeModule(index: number) {
    setModules((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSave(event: FormEvent) {
    event.preventDefault();

    const payload = modules.map((mod, index) => ({
      slug: mod.slug,
      title: mod.title,
      description: mod.description,
      githubUrl: mod.githubUrl || undefined,
      liveUrl: mod.liveUrl || undefined,
      imageUrls: Array.isArray(mod.imageUrls)
        ? mod.imageUrls.filter(Boolean)
        : String(mod.imageUrls ?? "")
            .split(/[\n,]/)
            .map((u) => u.trim())
            .filter(Boolean),
      sortOrder: index,
    }));

    const res = await fetch(`/api/projects/${projectId}/modules`, {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ modules: payload }),
    });

    if (!res.ok) {
      onMessage("Erro ao salvar módulos");
      return;
    }

    const data = await res.json();
    onSaved(data.graph);
    onMessage(`Módulos de "${projectTitle}" salvos`);
  }

  return (
    <section className="admin-modules-panel">
      <h2>Módulos — {projectTitle}</h2>
      <p className="admin-hint">
        Projetos com subpastas (ex.: frontend/backend). Aparecem colapsados no card e
        expandem lateralmente no mind map.
      </p>

      <form className="admin-form" onSubmit={handleSave}>
        {modules.length === 0 && (
          <p className="admin-hint">Nenhum módulo. Adicione frontend/backend se o projeto tiver subpastas.</p>
        )}

        {modules.map((mod, index) => (
          <fieldset key={`${projectId}-mod-${index}`} className="admin-module-fieldset">
            <legend>Módulo {index + 1}</legend>
            <label>
              Slug
              <input
                value={mod.slug}
                onChange={(e) => updateModule(index, { slug: e.target.value })}
                placeholder="frontend"
                required
              />
            </label>
            <label>
              Título
              <input
                value={mod.title}
                onChange={(e) => updateModule(index, { title: e.target.value })}
                required
              />
            </label>
            <label>
              Descrição
              <textarea
                value={mod.description}
                onChange={(e) => updateModule(index, { description: e.target.value })}
                rows={2}
                required
              />
            </label>
            <label>
              GitHub URL
              <input
                value={mod.githubUrl ?? ""}
                onChange={(e) => updateModule(index, { githubUrl: e.target.value })}
              />
            </label>
            <label>
              Live URL
              <input
                value={mod.liveUrl ?? ""}
                onChange={(e) => updateModule(index, { liveUrl: e.target.value })}
              />
            </label>
            <label>
              Imagens (URL, uma por linha)
              <textarea
                value={
                  Array.isArray(mod.imageUrls)
                    ? mod.imageUrls.join("\n")
                    : String(mod.imageUrls ?? "")
                }
                onChange={(e) =>
                  updateModule(index, {
                    imageUrls: e.target.value
                      .split(/[\n,]/)
                      .map((u) => u.trim())
                      .filter(Boolean),
                  })
                }
                rows={2}
              />
            </label>
            {modules.length > 1 && (
              <button
                type="button"
                className="admin-module-remove-btn"
                onClick={() => removeModule(index)}
              >
                Remover módulo
              </button>
            )}
          </fieldset>
        ))}

        <button type="button" className="admin-module-add-btn" onClick={addModule}>
          + Adicionar módulo
        </button>
        {modules.length > 0 && (
          <button type="submit" className="admin-submit-btn">
            Salvar módulos
          </button>
        )}
      </form>
    </section>
  );
}

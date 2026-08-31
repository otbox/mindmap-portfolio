"use client";

import { useEffect, useState } from "react";
import type { Edge, Node } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import MindMapCanvas from "@/components/MindMapCanvas";

export default function ProjectsPage() {
  const [data, setData] = useState<{ nodes: Node[]; edges: Edge[] } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/projects")
      .then(async (res) => {
        if (!res.ok) throw new Error("Failed to load graph");
        return res.json();
      })
      .then(setData)
      .catch((err) => {
        console.error(err);
        setError("Não foi possível carregar o mind map. Verifique a conexão com o banco.");
      });
  }, []);

  if (error) {
    return (
      <div className="mindmap-loading-screen">
        <p>{error}</p>
      </div>
    );
  }

  if (!data) {
    return <div className="mindmap-loading-screen">Carregando mind map...</div>;
  }

  return (
    <div className="mindmap-page">
      <div className="mindmap-header">
        <span className="mindmap-header-hint">
          {"// mind map — navegue até as categorias para expandir projetos"}
        </span>
      </div>
      <div className="mindmap-canvas">
        <MindMapCanvas initialNodes={data.nodes} initialEdges={data.edges} />
      </div>
    </div>
  );
}

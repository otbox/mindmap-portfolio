"use client";

import ImageCarousel, { resolveProjectImages } from "@/components/ImageCarousel";
import type { ProjectModuleData } from "@/types/projectModule";

interface ProjectModuleCardProps {
  module: ProjectModuleData;
  width?: number;
  accent?: "cyan" | "green" | "magenta";
}

const accentColors = {
  cyan: "#00fff7",
  green: "#39ff14",
  magenta: "#ff00c8",
};

export default function ProjectModuleCard({
  module,
  width = 200,
  accent = "cyan",
}: ProjectModuleCardProps) {
  const images = resolveProjectImages(module.imageUrls, module.imageUrl);
  const borderColor = accentColors[accent];

  return (
    <div
      className="mindmap-project-module"
      style={{ width, borderColor: `${borderColor}55` }}
    >
      <ImageCarousel
        images={images}
        alt={module.title}
        width={width}
        height={90}
        nodrag
      />

      <div className="mindmap-project-module-content">
        <span className="mindmap-project-module-slug" style={{ color: borderColor }}>
          {module.slug}
        </span>
        <h4 className="mindmap-project-module-title">{module.title}</h4>
        {module.description && (
          <p className="mindmap-project-module-description">{module.description}</p>
        )}

        <div className="mindmap-project-links">
          {module.githubUrl && (
            <a
              href={module.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mindmap-project-link nodrag nopan"
              title="GitHub"
            >
              💻
            </a>
          )}
          {module.liveUrl && (
            <a
              href={module.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mindmap-project-link nodrag nopan"
              title="Live"
            >
              🔗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

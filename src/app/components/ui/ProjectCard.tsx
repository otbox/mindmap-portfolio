"use client";

import React from "react";
import cardStyles from "@/styles/Card.module.css";
import ImageCarousel, { resolveProjectImages } from "@/components/ImageCarousel";

interface ProjectLink {
  href: string;
  emoji: string;
  disabled?: boolean;
}

interface ProjectCardProps {
  title: string;
  description: string;
  links?: ProjectLink[];
  imageUrl?: string | null;
  imageUrls?: string[] | null;
  imageEmoji?: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  links = [],
  imageUrl,
  imageUrls,
  imageEmoji = "💻",
}) => {
  const images = resolveProjectImages(imageUrls, imageUrl);

  return (
    <div className={cardStyles.card}>
      <div className={cardStyles.cardImage}>
        {images.length > 0 ? (
          <ImageCarousel images={images} alt={title} width={400} height={192} />
        ) : (
          <div className="text-6xl opacity-30">{imageEmoji}</div>
        )}
      </div>
      <div className={cardStyles.cardContent}>
        <h3 className={cardStyles.cardTitle}>{title}</h3>
        <p className={cardStyles.cardDescription}>{description}</p>

        {links.length > 0 && (
          <div className={cardStyles.cardLinks}>
            {links.map((link, index) => {
              if (link.disabled) {
                return (
                  <div
                    key={index}
                    className={cardStyles.cardLinkDisabled}
                    title="Em desenvolvimento"
                  >
                    <span>{link.emoji}</span>
                  </div>
                );
              }

              return (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cardStyles.cardLink}
                  title={
                    link.emoji === "💻"
                      ? "Ver código no GitHub"
                      : "Acessar projeto"
                  }
                >
                  <span>{link.emoji}</span>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;

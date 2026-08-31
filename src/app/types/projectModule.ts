export interface ProjectModuleData {
  id: string;
  slug: string;
  title: string;
  description: string;
  imageUrl?: string | null;
  imageUrls?: string[];
  githubUrl?: string | null;
  liveUrl?: string | null;
  sortOrder?: number;
}

export interface ProjectModuleInput {
  slug: string;
  title: string;
  description: string;
  imageUrl?: string;
  imageUrls?: string[];
  githubUrl?: string;
  liveUrl?: string;
  sortOrder?: number;
}

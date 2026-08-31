/**
 * Seeds frontend/backend modules for the TMDB project.
 * Run: npx tsx scripts/seed-tmdb-modules.ts
 */
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const project = await prisma.project.findFirst({
    where: { title: { contains: "TMDB", mode: "insensitive" } },
  });

  if (!project) {
    throw new Error("TMDB project not found in database");
  }

  await prisma.projectModule.deleteMany({ where: { projectId: project.id } });

  await prisma.projectModule.createMany({
    data: [
      {
        projectId: project.id,
        slug: "frontend",
        title: "Frontend",
        description:
          "React + Vite, React Router v7, Axios. Páginas Home e RatedMovies com grid de filmes, modal e rating.",
        githubUrl: "https://github.com/otbox/TMDB_App/tree/main/frontend",
        imageUrls: ["/projects/tmdb/grid.png", "/projects/tmdb/modal.png"],
        sortOrder: 0,
      },
      {
        projectId: project.id,
        slug: "backend",
        title: "Backend",
        description:
          "Flask + Python 3.11, JWT, SQLAlchemy. API REST para usuários e ratings sobre SQLite.",
        githubUrl: "https://github.com/otbox/TMDB_App/tree/main/backend",
        imageUrls: ["/projects/tmdb/og.png"],
        sortOrder: 1,
      },
    ],
  });

  const modules = await prisma.projectModule.findMany({
    where: { projectId: project.id },
    orderBy: { sortOrder: "asc" },
  });

  console.log(`Seeded ${modules.length} modules for "${project.title}"`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

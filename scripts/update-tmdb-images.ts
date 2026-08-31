import { PrismaClient } from "@prisma/client";

const TMDB_IMAGES = [
  "/projects/tmdb/hero.png",
  "/projects/tmdb/grid.png",
  "/projects/tmdb/modal.png",
  "/projects/tmdb/og.png",
];

const prisma = new PrismaClient();

async function main() {
  const project = await prisma.project.findFirst({
    where: { title: { contains: "TMDB", mode: "insensitive" } },
  });

  if (!project) {
    throw new Error("TMDB project not found");
  }

  await prisma.project.update({
    where: { id: project.id },
    data: {
      imageUrl: TMDB_IMAGES[0],
      imageUrls: TMDB_IMAGES,
    },
  });

  console.log(`Updated carousel for "${project.title}":`, TMDB_IMAGES.join(", "));
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

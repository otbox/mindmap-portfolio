import { prisma } from "@/lib/prisma";
import { computeProjectPosition, computeTagPosition, slugify } from "@/lib/positioning";

const TAG_SEED = [
  { name: "Web", slug: "web", color: "#00fff7" },
  { name: "Mobile", slug: "mobile", color: "#ff00c8" },
  { name: "Backend", slug: "backend", color: "#39ff14" },
];

const PROJECT_SEED = [
  {
    title: "Gestão de Estufa",
    description:
      "Web e App, feitos com React, React Native, Axios. Usando Arduino para coletar dados sobre umidade e temperatura, e depois controlar dispositivos. Com uma API PHP, para enviar dados e recebê-los no banco de dados MySQL.",
    githubUrl: "https://github.com/otbox/TCC",
    liveUrl: "https://estufa-5414b.web.app/",
    tags: ["web", "mobile"],
  },
  {
    title: "Ecommerce Simples",
    description:
      "Um ecommerce simples feito com React, com API PHP para gerenciar os dados, e banco de dados MySQL. O mais difícil nesse projeto foi o orçamento baixo, usando diferentes maneiras de armazenar dados.",
    liveUrl: "https://loja-705b4.web.app/",
    tags: ["web", "backend"],
  },
  {
    title: "Spotify Downloader com Letras (em andamento)",
    description:
      "Um simples Spotify Downloader feito com cliente web, usando a API do Spotify para baixar as músicas e as letras. No servidor, foi utilizado o nodeJS, e o FFmpeg é necessário para a biblioteca ytdlp.",
    tags: ["web", "backend"],
  },
];

async function main() {
  await prisma.graphEdge.deleteMany();
  await prisma.projectTag.deleteMany();
  await prisma.project.deleteMany();
  await prisma.tag.deleteMany();

  const tagRecords = await Promise.all(
    TAG_SEED.map(async (tag, index) => {
      const position = computeTagPosition(index, TAG_SEED.length);
      return prisma.tag.create({
        data: {
          name: tag.name,
          slug: tag.slug,
          color: tag.color,
          positionX: position.x,
          positionY: position.y,
        },
      });
    })
  );

  const tagBySlug = Object.fromEntries(tagRecords.map((t) => [t.slug, t]));

  for (const projectSeed of PROJECT_SEED) {
    const primaryTag = tagBySlug[projectSeed.tags[0]];
    const siblings = PROJECT_SEED.filter((p) => p.tags[0] === projectSeed.tags[0]);
    const index = siblings.findIndex((p) => p.title === projectSeed.title);
    const position = computeProjectPosition(
      primaryTag.positionX,
      primaryTag.positionY,
      index,
      siblings.length
    );

    const project = await prisma.project.create({
      data: {
        title: projectSeed.title,
        description: projectSeed.description,
        githubUrl: projectSeed.githubUrl,
        liveUrl: projectSeed.liveUrl,
        positionX: position.x,
        positionY: position.y,
      },
    });

    for (const tagSlug of projectSeed.tags) {
      const tag = tagBySlug[tagSlug];
      if (tag) {
        await prisma.projectTag.create({
          data: { projectId: project.id, tagId: tag.id },
        });
      }
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });

export function computeTagPosition(index: number, total: number, radius = 320) {
  const angle = (2 * Math.PI * index) / total - Math.PI / 2;
  return {
    x: radius * Math.cos(angle),
    y: radius * Math.sin(angle),
  };
}

export function computeProjectPosition(
  tagX: number,
  tagY: number,
  index: number,
  total: number,
  radius = 200
) {
  const angle = (2 * Math.PI * index) / Math.max(total, 1) - Math.PI / 2;
  return {
    x: tagX + radius * Math.cos(angle),
    y: tagY + radius * Math.sin(angle),
  };
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

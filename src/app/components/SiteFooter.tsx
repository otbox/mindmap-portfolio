export default function SiteFooter({
  withCaffeine = false,
}: {
  withCaffeine?: boolean;
}) {
  return (
    <footer>
      <span>&lt;/dev&gt;</span> Otávio Cruz — 2026
      {withCaffeine ? " — Feito com neon e caffeine ☕" : ""}
    </footer>
  );
}

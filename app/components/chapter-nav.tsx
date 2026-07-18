type Chapter = readonly [id: string, label: string];

export function ChapterNav({ chapters }: { chapters: readonly Chapter[] }) {
  return (
    <nav className="chapter-nav" aria-label="Essay chapters">
      <ol>
        {chapters.map(([id, label], index) => (
          <li key={id}>
            <a href={`#${id}`}><span>{String(index + 1).padStart(2, "0")}</span>{label}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

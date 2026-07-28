function renderBold(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <b key={i} className="font-semibold text-text">
        {part}
      </b>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="flex list-disc flex-col gap-[11px] pl-[19px]">
      {items.map((item) => (
        <li key={item} className="text-[15.5px] leading-[1.6] text-accent-800">
          {renderBold(item)}
        </li>
      ))}
    </ul>
  );
}

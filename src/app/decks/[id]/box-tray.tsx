import { countByBox } from "@/domain/box";

/** The five Leitner boxes side by side, like compartments in one tray. */
export function BoxTray({ cards }: { cards: { box: number }[] }) {
  return (
    <ul
      aria-label="Cards in each box"
      className="mt-4 grid grid-cols-5 divide-x divide-line rounded-lg border border-line bg-card"
    >
      {countByBox(cards).map(({ box, count }) => (
        <li key={box} className="py-3 text-center">
          <p className="text-sm text-muted">Box {box}</p>
          <p className={`text-2xl font-bold ${count === 0 ? "text-muted" : ""}`}>
            {count}
          </p>
        </li>
      ))}
    </ul>
  );
}

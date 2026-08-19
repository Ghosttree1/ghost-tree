/**
 * Ingredients — the manufacturer's ingredient statement is usually a single
 * comma-separated block. We render it as readable wrapped text, and if it
 * parses into a clean list we show chips for easy phone scanning.
 */
export default function IngredientTable({
  ingredients,
}: {
  ingredients?: string;
}) {
  if (!ingredients || ingredients.trim() === "") {
    return (
      <p className="text-sm text-charcoal-600">
        Ingredient statement will be listed here. (Add it in{" "}
        <code>data/products.ts</code>, using the manufacturer&apos;s exact
        wording.)
      </p>
    );
  }

  // Split on commas into individual ingredients for chip display.
  const items = ingredients
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  // If it doesn't look like a clean list (few/long items), show as a paragraph.
  const looksLikeList = items.length >= 3 && items.every((s) => s.length <= 60);

  if (!looksLikeList) {
    return (
      <p className="text-sm leading-relaxed text-charcoal-700">{ingredients}</p>
    );
  }

  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item, i) => (
        <li
          key={i}
          className="rounded-full border border-charcoal/10 bg-cream px-3 py-1 text-sm text-charcoal-700"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

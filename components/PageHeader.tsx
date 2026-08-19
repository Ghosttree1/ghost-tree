/** Consistent page intro block: eyebrow + H1 + optional lead paragraph. */
export default function PageHeader({
  eyebrow,
  title,
  lead,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
}) {
  const alignment = align === "center" ? "text-center mx-auto" : "";
  return (
    <div className={`max-w-3xl ${alignment}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="heading mt-2 text-3xl sm:text-4xl lg:text-5xl text-charcoal">
        {title}
      </h1>
      {lead && (
        <p className="mt-4 text-lg text-charcoal-600 leading-relaxed">{lead}</p>
      )}
    </div>
  );
}

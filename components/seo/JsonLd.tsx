// Renders one or more JSON-LD blocks. Server component — emitted into the HTML
// so search/answer/generative engines can parse structured data without JS.

export function JsonLd({ data }: { data: object | object[] }) {
  const blocks = Array.isArray(data) ? data : [data];
  return (
    <>
      {blocks.map((block, i) => (
        <script
          key={i}
          type="application/ld+json"
          // Schema content is trusted (built server-side from our own data).
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}
    </>
  );
}

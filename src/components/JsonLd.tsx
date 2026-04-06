type JsonLdProps = {
  data: object;
};

/**
 * Injects JSON-LD for search engines. Prefer over raw script tags for escaping safety.
 */
export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify is safe here: we control the object shape (no user input).
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

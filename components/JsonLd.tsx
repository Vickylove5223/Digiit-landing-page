/**
 * Renders schema.org structured data. Characters that could end the <script> tag or
 * break JavaScript parsing are written as \uXXXX escapes, so content can never
 * close the tag or inject markup. (JSON parsers read the escapes back as the
 * original characters, so the data itself is unchanged.)
 */
function safeJson(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029')
}

export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(data) }} />
}

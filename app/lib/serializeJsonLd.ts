// Cegah nilai dari API/URL menutup tag <script> di dalam JSON-LD.
export const serializeJsonLd = (data: unknown): string =>
  JSON.stringify(data).replace(/</g, "\\u003c");

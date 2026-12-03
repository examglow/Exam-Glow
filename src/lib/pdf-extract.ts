/**
 * Lightweight browser-native PDF text extractor (zero external dependencies).
 * Extracts readable text from uncompressed and FlateDecode PDF streams using DecompressionStream.
 */

function extractTextOperators(streamText: string): string {
  const parts: string[] = [];
  const btBlocks = streamText.match(/BT[\s\S]*?ET/g) || [streamText];

  for (const block of btBlocks) {
    // Match (...) Tj or [...] TJ
    const tjMatches = block.matchAll(/\(([^()\\]*(?:\\.[^()\\]*)*)\)\s*(?:Tj|'|")/g);
    for (const m of tjMatches) {
      if (m[1]) parts.push(decodePdfEscapes(m[1]));
    }

    const arrayMatches = block.matchAll(/\[([\s\S]*?)\]\s*TJ/g);
    for (const arr of arrayMatches) {
      const inner = arr[1] || "";
      const strMatches = inner.matchAll(/\(([^()\\]*(?:\\.[^()\\]*)*)\)/g);
      let line = "";
      for (const s of strMatches) {
        if (s[1]) line += decodePdfEscapes(s[1]);
      }
      if (line.trim()) parts.push(line);
    }
  }

  return parts.join(" ").replace(/\s+/g, " ").trim();
}

function decodePdfEscapes(s: string): string {
  return s
    .replace(/\\n/g, "\n")
    .replace(/\\r/g, " ")
    .replace(/\\t/g, " ")
    .replace(/\\\(/g, "(")
    .replace(/\\\)/g, ")")
    .replace(/\\\\/g, "\\");
}

async function inflateBytes(bytes: Uint8Array): Promise<string | null> {
  if (typeof DecompressionStream === "undefined") return null;
  for (const format of ["deflate", "deflate-raw"] as const) {
    try {
      const ds = new DecompressionStream(format);
      const writer = ds.writable.getWriter();
      void writer.write(bytes as unknown as BufferSource);
      void writer.close();
      const buf = await new Response(ds.readable).arrayBuffer();
      return new TextDecoder("latin1").decode(buf);
    } catch {
      // Try next format
    }
  }
  return null;
}

export async function extractPdfText(file: File, maxChars = 12000): Promise<string> {
  try {
    const buffer = await file.arrayBuffer();
    const raw = new TextDecoder("latin1").decode(buffer);
    const extracted: string[] = [];

    // Locate stream ... endstream blocks
    let idx = 0;
    while (idx < raw.length && extracted.join("\n").length < maxChars) {
      const streamStart = raw.indexOf("stream", idx);
      if (streamStart === -1) break;
      let dataStart = streamStart + 6;
      if (raw[dataStart] === "\r" && raw[dataStart + 1] === "\n") dataStart += 2;
      else if (raw[dataStart] === "\n" || raw[dataStart] === "\r") dataStart += 1;

      const streamEnd = raw.indexOf("endstream", dataStart);
      if (streamEnd === -1) break;

      const headerSlice = raw.slice(Math.max(0, streamStart - 300), streamStart);
      const isFlate = /\/FlateDecode/.test(headerSlice);
      const chunkBytes = new Uint8Array(buffer, dataStart, Math.max(0, streamEnd - dataStart));

      let textChunk = "";
      if (isFlate) {
        const inflated = await inflateBytes(chunkBytes);
        if (inflated) textChunk = extractTextOperators(inflated);
      } else {
        const plain = raw.slice(dataStart, streamEnd);
        if (plain.includes("Tj") || plain.includes("TJ")) {
          textChunk = extractTextOperators(plain);
        }
      }

      if (textChunk.length > 2) {
        extracted.push(textChunk);
      }

      idx = streamEnd + 9;
    }

    const joined = extracted.join("\n").trim();
    return joined.slice(0, maxChars);
  } catch {
    return "";
  }
}

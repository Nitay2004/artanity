import { readFile } from "node:fs/promises";
import path from "node:path";

const CONTENT_TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  avif: "image/avif",
};

const SAFE_FILENAME_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|png|webp|avif)$/;

type RouteProps = {
  params: Promise<{ filename: string }>;
};

export async function GET(_request: Request, { params }: RouteProps) {
  const { filename } = await params;

  if (!SAFE_FILENAME_RE.test(filename) || path.basename(filename) !== filename) {
    return new Response("Not found", { status: 404 });
  }

  const ext = filename.split(".").pop() ?? "";
  const contentType = CONTENT_TYPES[ext];
  if (!contentType) {
    return new Response("Not found", { status: 404 });
  }

  const filePath = path.join(process.cwd(), "public", "uploads", filename);

  try {
    const buffer = await readFile(filePath);
    return new Response(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Length": String(buffer.byteLength),
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}

export async function HEAD(_request: Request, { params }: RouteProps) {
  const response = await GET(_request, { params });
  return new Response(null, { status: response.status, headers: response.headers });
}

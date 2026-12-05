import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { requireApiSession } from "@/lib/auth/server";
import {
  PRIVATE_RESUME_BASE64,
  PRIVATE_RESUME_FILENAME,
} from "@/lib/server/resume-data";

async function loadPrivateResumeBuffer(): Promise<Uint8Array<ArrayBuffer>> {
  try {
    const filePath = path.join(process.cwd(), "private", PRIVATE_RESUME_FILENAME);
    const fileBuffer = await fs.readFile(filePath);
    const bytes = new Uint8Array(new ArrayBuffer(fileBuffer.byteLength));
    bytes.set(fileBuffer);
    return bytes;
  } catch {
    const binary = atob(PRIVATE_RESUME_BASE64);
    const bytes = new Uint8Array(new ArrayBuffer(binary.length));
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }
}

export async function GET(req: NextRequest) {
  const unauthorized = await requireApiSession();
  if (unauthorized) return unauthorized;

  const pdfBytes = await loadPrivateResumeBuffer();
  const isDownload = req.nextUrl.searchParams.get("download") === "1";

  return new NextResponse(pdfBytes, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${isDownload ? "attachment" : "inline"}; filename="${PRIVATE_RESUME_FILENAME}"`,
      "Cache-Control": "private, no-store, no-cache, must-revalidate",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

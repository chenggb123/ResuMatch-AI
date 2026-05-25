import { readFile } from 'fs/promises';
import path from 'path';
import { pathToFileURL } from 'url';
import { GlobalWorkerOptions } from 'pdfjs-dist/legacy/build/pdf.mjs';

// In Turbopack/Next.js, the default relative worker path resolves to the wrong
// location inside .next/ chunks. Set an absolute file:// URL so pdfjs can find
// its worker via dynamic import().
const pdfWorkerPath = pathToFileURL(
  path.join(process.cwd(), 'node_modules', 'pdfjs-dist', 'legacy', 'build', 'pdf.worker.mjs'),
).href;
GlobalWorkerOptions.workerSrc = pdfWorkerPath;

export async function extractText(filePath: string): Promise<string> {
  const absolutePath = path.join(process.cwd(), 'public', filePath);
  const ext = path.extname(filePath).toLowerCase();
  const buffer = await readFile(absolutePath);

  if (ext === '.pdf') {
    return extractPdfText(buffer);
  }
  if (ext === '.docx') {
    return extractDocxText(buffer);
  }
  throw new Error(`不支持的文件格式: ${ext}`);
}

async function extractPdfText(buffer: Buffer): Promise<string> {
  // pdf-parse v3 uses dynamic require since TS types don't expose public API
  const { PDFParse } = await import('pdf-parse');
  const doc = new PDFParse(new Uint8Array(buffer));
  const pdf = doc as any;
  await pdf.load();
  const result = await pdf.getText();
  // getText() returns a TextResult object, the extracted text lives in .text
  return result.text;
}

async function extractDocxText(buffer: Buffer): Promise<string> {
  const mammoth = await import('mammoth');
  const result = await mammoth.extractRawText({ buffer });
  return result.value;
}

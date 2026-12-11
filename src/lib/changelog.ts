import { remoteMarkdown } from './remote-md';

export interface Release { version: string; title: string; date: string }

// Every release in the public CHANGELOG.md, newest first. Headings look like
// "## v2.0.0 — Wardlume Pro · 2026-12-11".
export async function releases(): Promise<Release[]> {
  const { html } = await remoteMarkdown('CHANGELOG.md');
  const out: Release[] = [];
  for (const m of html.matchAll(/<h2[^>]*>(v[\d.]+)\s+—\s+([\s\S]*?)\s+·\s+(\d{4}-\d{2}-\d{2})<\/h2>/g)) {
    out.push({ version: m[1], title: m[2].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&'), date: m[3] });
  }
  return out;
}

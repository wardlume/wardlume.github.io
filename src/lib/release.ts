import { site } from '../site.config';
import { ghFetch } from './github';

export type Asset = { name: string; url: string; size: number; sha256: string };
export type Release = {
  version: string;
  tag: string;
  date: string; // ISO
  notesUrl: string;
  pkg?: Asset;
  dmg?: Asset;
  /** From the release notes' "**Security:**" line, written by the release's
   *  VirusTotal step only when no engine flags any file. */
  virusTotal?: VirusTotal;
};
export type VirusTotal = { flagged: number; engines: number; reports: { label: string; url: string }[] };

function virusTotal(body: string): VirusTotal | undefined {
  const line = body.split('\n').find((l) => l.startsWith('**Security:**'));
  const m = line?.match(/(\d+)\/(\d+) engines flagged/);
  if (!line || !m) return undefined;
  const reports = [...line.matchAll(/\[(\.\w+)\]\((https:\/\/www\.virustotal\.com\/[^)\s]+)\)/g)]
    .map(([, label, url]) => ({ label, url }));
  return reports.length ? { flagged: Number(m[1]), engines: Number(m[2]), reports } : undefined;
}

let pending: Promise<Release> | undefined;

/** Latest public release, read once per build from the storefront repo. */
export function latestRelease(): Promise<Release> {
  pending ??= load();
  return pending;
}

async function load(): Promise<Release> {
  const res = await ghFetch(`https://api.github.com/repos/${site.repo}/releases/latest`);
  if (!res.ok) {
    // Never ship a site with a dead download button: fall back to the releases page.
    console.warn(`[release] GitHub API ${res.status}; using the releases page as fallback`);
    return { version: 'latest', tag: 'latest', date: '', notesUrl: site.links.releases };
  }
  const r = await res.json();
  const asset = (ext: string): Asset | undefined => {
    const a = r.assets.find((x: any) => x.name.endsWith(ext));
    return a && {
      name: a.name,
      url: a.browser_download_url,
      size: a.size,
      sha256: (a.digest ?? '').replace(/^sha256:/, ''),
    };
  };
  return {
    version: r.tag_name.replace(/^v/, ''),
    tag: r.tag_name,
    date: r.published_at,
    notesUrl: r.html_url,
    pkg: asset('.pkg'),
    dmg: asset('.dmg'),
    virusTotal: virusTotal(r.body ?? ''),
  };
}

export const formatDate = (iso: string) =>
  iso ? new Date(iso).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }) : '';

export const formatSize = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(1)} MB`;

let pendingTotal: Promise<number> | undefined;

/** Every download of every release asset (.pkg, .dmg, and in-app update .zip),
 *  across all releases. */
export function totalDownloads(): Promise<number> {
  pendingTotal ??= (async () => {
    let total = 0;
    for (let page = 1; page < 20; page++) {
      const res = await ghFetch(`https://api.github.com/repos/${site.repo}/releases?per_page=100&page=${page}`);
      if (!res.ok) { console.warn(`[release] downloads: GitHub API ${res.status}`); break; }
      const rels: any[] = await res.json();
      for (const r of rels) for (const a of r.assets) total += a.download_count ?? 0;
      if (rels.length < 100) break;
    }
    return total;
  })();
  return pendingTotal;
}

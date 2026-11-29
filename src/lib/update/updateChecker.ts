export interface ReleaseInfo {
  version: string;
  notes: string;
  pageUrl: string;
  /** Direct APK download link when the release has one. */
  apkUrl: string | null;
}

/** Turns "v1.2.3-beta" into [1, 2, 3]. */
function parts(version: string): number[] {
  return version
    .trim()
    .replace(/^v/i, "")
    .split(/[-+]/)[0]
    .split(".")
    .map((p) => parseInt(p, 10) || 0);
}

/** > 0 when a is newer than b. */
export function compareVersions(a: string, b: string): number {
  const pa = parts(a);
  const pb = parts(b);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const diff = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

export function isValidRepo(repo: string): boolean {
  return /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repo.trim());
}

export async function fetchLatestRelease(repo: string, signal?: AbortSignal): Promise<ReleaseInfo> {
  const res = await fetch(`https://api.github.com/repos/${repo.trim()}/releases/latest`, {
    headers: { Accept: "application/vnd.github+json" },
    signal,
  });
  if (res.status === 404) throw new Error("not_found");
  if (!res.ok) throw new Error(`server:${res.status}`);
  const data = (await res.json()) as {
    tag_name?: string;
    name?: string;
    body?: string;
    html_url?: string;
    assets?: Array<{ name: string; browser_download_url: string }>;
  };
  const version = (data.tag_name || data.name || "").trim();
  if (!version) throw new Error("no_tag");
  const apk = data.assets?.find((a) => a.name.toLowerCase().endsWith(".apk"));
  return {
    version: version.replace(/^v/i, ""),
    notes: (data.body || "").trim(),
    pageUrl: data.html_url || `https://github.com/${repo.trim()}/releases/latest`,
    apkUrl: apk?.browser_download_url ?? null,
  };
}

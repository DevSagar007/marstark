/**
 * Server-side client for the Huurbaken API. Never imported by client components.
 *
 * On Vercel, API_URL is injected by the service binding in vercel.json (web -> api);
 * it is only available at runtime in functions, not during the build.
 * Locally it comes from .env.local (http://localhost:4000).
 */
function apiBase() {
  const base = process.env.API_URL || "http://localhost:4000";
  return base.endsWith("/") ? base : `${base}/`;
}

export type Acquisition = {
  id: string;
  city: string;
  region: "NL" | "DE";
  propertyType: string;
  units: number;
  tenancyStatus: string;
  daysToClose: number;
  closedAt: string;
  image: string;
};

export async function apiFetch(path: string, init?: RequestInit) {
  return fetch(new URL(`api/v1${path}`, apiBase()), {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
    signal: AbortSignal.timeout(8000),
  });
}

/**
 * Recent purchases for the home page. Returns [] if the API is unreachable
 * (for example during the build, before the binding exists), so the page still renders;
 * the page revalidates every minute and fills the section in at runtime.
 */
export async function getRecentAcquisitions(limit = 6): Promise<Acquisition[]> {
  try {
    const res = await apiFetch(`/acquisitions?limit=${limit}`, { next: { revalidate: 60 } });
    if (!res.ok) return [];
    return (await res.json()).data as Acquisition[];
  } catch {
    return [];
  }
}

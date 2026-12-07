/** Server-side client for the Huurbaken API. Never imported by client components. */
const API_URL = (process.env.API_URL || "http://localhost:4000").replace(/\/$/, "");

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
  return fetch(`${API_URL}/api/v1${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
    signal: AbortSignal.timeout(8000),
  });
}

/** Recent purchases for the home page. Returns [] if the API is unreachable, so the page still renders. */
export async function getRecentAcquisitions(limit = 6): Promise<Acquisition[]> {
  try {
    const res = await apiFetch(`/acquisitions?limit=${limit}`, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    return (await res.json()).data as Acquisition[];
  } catch {
    return [];
  }
}

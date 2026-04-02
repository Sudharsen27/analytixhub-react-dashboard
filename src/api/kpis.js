const API_BASE = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8787'

export async function fetchKpis() {
  const res = await fetch(`${API_BASE}/api/kpis`)
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || `Failed to fetch KPIs (${res.status})`)
  }
  return await res.json()
}


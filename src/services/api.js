const API_BASE = import.meta.env.VITE_API_BASE ?? "http://localhost:8000";

export async function getSummary() {
  const res = await fetch(`${API_BASE}/summary`);
  if (!res.ok) throw new Error("Failed to fetch summary");
  return res.json();
}

export async function getAssets() {
  const res = await fetch(`${API_BASE}/assets`);
  if (!res.ok) throw new Error("Failed to fetch assets");
  return res.json();
}

export async function getRisks(scanId = 2) {
  const res = await fetch(`${API_BASE}/risks?scan_id=${scanId}`);
  if (!res.ok) throw new Error("Failed to fetch risks");
  return res.json();
}

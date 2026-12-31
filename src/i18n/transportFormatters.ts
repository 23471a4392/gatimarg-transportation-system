export function formatInr(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(safe);
}

export function formatDistanceKm(km: number): string {
  const safe = Number.isFinite(km) ? Math.max(0, km) : 0;
  return `${(Math.round(safe * 10) / 10).toFixed(1)} km`;
}

export function formatEtaMinutes(minutes: number): string {
  const safe = Math.max(0, Math.round(Number.isFinite(minutes) ? minutes : 0));
  if (safe < 60) return `${safe} min`;
  const hrs = Math.floor(safe / 60);
  const rem = safe % 60;
  return rem === 0 ? `${hrs} hr` : `${hrs} hr ${rem} min`;
}

export function formatActualDateTime(input?: Date | string): string {
  const d = input ? (typeof input === 'string' ? new Date(input) : input) : new Date();
  const day = String(d.getDate()).padStart(2, '0');
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = monthNames[d.getMonth()];
  const year = d.getFullYear();
  
  let hours = d.getHours();
  const minutes = String(d.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12; // 0 becomes 12
  const hoursStr = String(hours).padStart(2, '0');

  return `${day} ${month} ${year} - ${hoursStr}:${minutes} ${ampm}`;
}

export function formatActualTime(input?: Date | string): string {
  const d = input ? (typeof input === 'string' ? new Date(input) : input) : new Date();
  let hours = d.getHours();
  const minutes = String(d.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12;
  const hoursStr = String(hours).padStart(2, '0');
  return `${hoursStr}:${minutes} ${ampm}`;
}

export function formatActualDate(input?: Date | string): string {
  const d = input ? (typeof input === 'string' ? new Date(input) : input) : new Date();
  const day = String(d.getDate()).padStart(2, '0');
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = monthNames[d.getMonth()];
  const year = d.getFullYear();
  return `${day} ${month} ${year}`;
}

export function getTodayDateString(): string {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Calculates delay in minutes by comparing scheduled string (e.g. "01:30 AM" or "10:30 PM")
 * with actual system date/time.
 */
export function calculateMinutesDelay(scheduledTimeStr: string, actualTime: Date = new Date()): number {
  // Parse e.g. "01:30 AM" or "10:30 PM"
  const match = scheduledTimeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!match) return 0;

  let schedHours = parseInt(match[1], 10);
  const schedMinutes = parseInt(match[2], 10);
  const meridian = match[3].toUpperCase();

  if (meridian === 'PM' && schedHours < 12) schedHours += 12;
  if (meridian === 'AM' && schedHours === 12) schedHours = 0;

  const schedTotalMinutes = schedHours * 60 + schedMinutes;
  const actualTotalMinutes = actualTime.getHours() * 60 + actualTime.getMinutes();

  let diff = actualTotalMinutes - schedTotalMinutes;
  // Account for overnight trips if actual passed midnight
  if (diff < -720) {
    diff += 1440;
  }
  return diff > 0 ? diff : 0;
}

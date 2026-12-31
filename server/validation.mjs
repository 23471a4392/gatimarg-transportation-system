export function isValidBusNumber(value) {
  if (typeof value !== 'string') return false;
  return /^[A-Z]{2}\s\d{2}\s[A-Z]{1,2}\s\d{4}$/.test(value.trim().toUpperCase().replace(/\s+/g, ' '));
}

export function isValidPnr(value) {
  if (typeof value !== 'string') return false;
  return /^PNR-[0-9]{4}-[0-9]{4,6}$/.test(value.trim().toUpperCase());
}

export function isValidGstin(value) {
  if (typeof value !== 'string') return false;
  return /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(value.trim().toUpperCase());
}

export function sanitizeString(value, maxLen = 160) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/<[^>]*>/g, '').trim().slice(0, maxLen);
}

export function validateBookingPayload(body) {
  const passengerName = sanitizeString(body?.passengerName, 80);
  const tripCode = sanitizeString(body?.tripCode, 32).toUpperCase();
  const seatNumber = sanitizeString(body?.seatNumber, 12).toUpperCase();
  const fareInr = Number(body?.fareInr);

  if (passengerName.length < 2) return { ok: false, error: 'passengerName must be at least 2 characters' };
  if (tripCode.length < 4) return { ok: false, error: 'tripCode is required' };
  if (!seatNumber) return { ok: false, error: 'seatNumber is required' };
  if (!Number.isFinite(fareInr) || fareInr <= 0 || fareInr > 25000) {
    return { ok: false, error: 'fareInr must be a positive number <= 25000' };
  }
  return {
    ok: true,
    value: { passengerName, tripCode, seatNumber, fareInr: Math.round(fareInr * 100) / 100 },
  };
}

export function validateRemittancePayload(body) {
  const tripCode = sanitizeString(body?.tripCode, 32).toUpperCase();
  const conductorBadge = sanitizeString(body?.conductorBadge, 24).toUpperCase();
  const etmExpectedInr = Number(body?.etmExpectedInr);
  const physicalCashInr = Number(body?.physicalCashInr);

  if (!tripCode || !conductorBadge) {
    return { ok: false, error: 'tripCode and conductorBadge are required' };
  }
  if (!Number.isFinite(etmExpectedInr) || etmExpectedInr < 0 || !Number.isFinite(physicalCashInr) || physicalCashInr < 0) {
    return { ok: false, error: 'Remittance amounts must be non-negative finite numbers' };
  }
  if (Math.abs(physicalCashInr - etmExpectedInr) > 50000) {
    return { ok: false, error: 'Suspicious remittance variance exceeds anti-fraud ceiling (50,000 INR)' };
  }
  return {
    ok: true,
    value: {
      tripCode,
      conductorBadge,
      etmExpectedInr: Math.round(etmExpectedInr * 100) / 100,
      physicalCashInr: Math.round(physicalCashInr * 100) / 100,
      varianceInr: Math.round((physicalCashInr - etmExpectedInr) * 100) / 100,
    },
  };
}

export function validateIncidentPayload(body) {
  const busNumber = sanitizeString(body?.busNumber, 20).toUpperCase().replace(/\s+/g, ' ');
  const severity = sanitizeString(body?.severity, 20).toUpperCase();
  const description = sanitizeString(body?.description, 320);

  if (!isValidBusNumber(busNumber)) return { ok: false, error: 'Invalid Indian bus registration format' };
  if (!['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'].includes(severity)) {
    return { ok: false, error: 'severity must be LOW, MEDIUM, HIGH, or CRITICAL' };
  }
  if (description.length < 5) return { ok: false, error: 'description must be at least 5 characters' };
  return { ok: true, value: { busNumber, severity, description } };
}

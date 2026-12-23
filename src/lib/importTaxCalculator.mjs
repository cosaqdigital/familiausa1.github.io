export const IMPORT_QUOTAS = Object.freeze({
  "air-sea": 1000,
  "land-river-lake": 500
});

function parseCents(value) {
  const text = String(value).trim();
  if (!text) return 0;
  if (!/^(?:\d+(?:[.,]\d{1,2})?|[.,]\d{1,2})$/.test(text)) return null;
  const [whole, fraction = ""] = text.split(/[.,]/);
  const cents = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
  return Number.isSafeInteger(cents) ? cents : null;
}

/**
 * Estimates the special baggage tax for accompanied baggage.
 * The e-DBV remains the official calculation for a real trip.
 */
export function calculateImportTax({
  iphoneValue = 0,
  otherTaxablePurchases = 0,
  arrivalMode = "air-sea",
  quotaAvailable = true,
  personalUseExemption = false,
  withinBaggageLimits = false
} = {}) {
  if (!withinBaggageLimits || !Object.hasOwn(IMPORT_QUOTAS, arrivalMode)) return null;

  const iphoneCents = parseCents(iphoneValue);
  const otherCents = parseCents(otherTaxablePurchases);
  if (iphoneCents === null || otherCents === null) return null;

  // Calculate in cents so a tax of half a cent rounds consistently.
  const purchaseTotal = iphoneCents + otherCents;
  const iphoneTaxableValue = personalUseExemption ? 0 : iphoneCents;
  const taxableTotal = iphoneTaxableValue + otherCents;
  const applicableQuota = quotaAvailable ? IMPORT_QUOTAS[arrivalMode] * 100 : 0;
  const excess = Math.max(0, taxableTotal - applicableQuota);
  const estimatedTax = Math.round(excess / 2);
  const totalWithTax = purchaseTotal + estimatedTax;
  if (!Number.isSafeInteger(totalWithTax)) return null;

  return {
    iphoneTaxableValue: iphoneTaxableValue / 100,
    purchaseTotal: purchaseTotal / 100,
    taxableTotal: taxableTotal / 100,
    applicableQuota: applicableQuota / 100,
    excess: excess / 100,
    estimatedTax: estimatedTax / 100,
    totalWithTax: totalWithTax / 100
  };
}

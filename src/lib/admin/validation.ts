export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
}

export function isValidSlug(slug: string): boolean {
  return slug.length > 0 && slug.length <= 80 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
}

export function isSafeImageUrl(url: string): boolean {
  if (!url) return false;
  if (url.startsWith("/") && !url.startsWith("//")) return true;
  return /^https?:\/\//i.test(url);
}

export function parsePricePaise(
  raw: string,
  label: string,
  opts?: { optional?: boolean; allowZero?: boolean }
): { paise: number | null; error?: string } {
  const cleaned = (raw ?? "").trim().replace(/,/g, "");
  if (!cleaned) {
    if (opts?.optional) return { paise: null };
    return { paise: null, error: `${label} is required.` };
  }

  if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) {
    return {
      paise: null,
      error: `${label} must be a number in ₹ (up to 2 decimal places), e.g. 2850 or 2850.50.`,
    };
  }

  const rupees = Number(cleaned);
  if (!Number.isFinite(rupees) || rupees < 0) {
    return { paise: null, error: `${label} cannot be negative.` };
  }
  if (!opts?.allowZero && rupees === 0) {
    return { paise: null, error: `${label} must be greater than ₹0.` };
  }

  const paise = Math.round(rupees * 100);
  return { paise };
}

export function parseIntValue(
  raw: string,
  label: string,
  opts: { min: number; optional?: boolean; fallback?: number | null }
): { value: number | null; error?: string } {
  const cleaned = (raw ?? "").trim();
  if (!cleaned) {
    if (opts.optional) {
      return { value: opts.fallback !== undefined ? opts.fallback : null };
    }
    return { value: null, error: `${label} is required.` };
  }

  if (!/^-?\d+$/.test(cleaned)) {
    return { value: null, error: `${label} must be a whole number.` };
  }

  const value = Number(cleaned);
  if (!Number.isSafeInteger(value) || value < opts.min) {
    return { value: null, error: `${label} must be a whole number of at least ${opts.min}.` };
  }

  return { value };
}

export function parseMaterials(raw: string): string[] {
  const items = raw
    .split(/[\n,]+/)
    .map((item) => item.trim())
    .filter(Boolean);

  return Array.from(new Set(items)).slice(0, 25);
}

export function paiseToRupeesInput(paise: number | null | undefined): string {
  if (paise === null || paise === undefined) return "";
  return String(Number((paise / 100).toFixed(2)));
}

export function isValidHexColor(hex: string): boolean {
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(hex);
}

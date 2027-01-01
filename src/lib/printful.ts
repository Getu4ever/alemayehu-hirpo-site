const PRINTFUL_API = "https://api.printful.com";

export type PrintfulShopProduct = {
  id: string;
  title: string;
  description: string;
  image: string;
  priceCents: number;
  priceMaxCents: number;
  currency: string;
  colors: string[];
  sizes: string[];
  productUrl?: string;
};

type PrintfulResponse<T> = {
  result: T;
  paging?: { total: number; offset: number; limit: number };
};

type ProductSummary = {
  id: number;
  name: string;
  description?: string;
  thumbnail_url?: string | null;
  is_ignored?: boolean;
  url?: string;
  external_url?: string;
};

type SyncVariant = {
  id: number;
  name?: string;
  retail_price?: string | number;
  currency?: string;
  is_ignored?: boolean;
  product?: { name?: string; image?: string };
  files?: Array<{
    preview_url?: string;
    thumbnail_url?: string;
    url?: string;
  }>;
};

type ProductDetails = {
  sync_product: ProductSummary;
  sync_variants: SyncVariant[];
};

function getApiKey() {
  return (
    process.env.PRINTFUL_API_KEY?.trim() ||
    process.env.PRINTFUL_PRIVATE_TOKEN?.trim() ||
    process.env.PRINTFUL_ACCESS_TOKEN?.trim() ||
    ""
  );
}

export function isPrintfulConfigured() {
  return Boolean(getApiKey());
}

async function printfulFetch<T>(path: string): Promise<T> {
  const key = getApiKey();
  if (!key) throw new Error("PRINTFUL_API_KEY is not configured.");

  const headers: Record<string, string> = {
    Authorization: `Bearer ${key}`,
    Accept: "application/json",
  };
  const storeId = process.env.PRINTFUL_STORE_ID?.trim();
  if (storeId) headers["X-PF-Store-Id"] = storeId;

  const response = await fetch(`${PRINTFUL_API}${path}`, {
    headers,
    next: { revalidate: 300 },
  });
  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new Error(
      `Printful API ${response.status} for ${path}: ${body.slice(0, 200)}`,
    );
  }
  return response.json() as Promise<T>;
}

async function getProductSummaries() {
  const products: ProductSummary[] = [];
  let offset = 0;
  let total = 0;
  const limit = 100;

  do {
    const page = await printfulFetch<PrintfulResponse<ProductSummary[]>>(
      `/store/products?limit=${limit}&offset=${offset}`,
    );
    products.push(...(page.result ?? []));
    total = page.paging?.total ?? products.length;
    offset += page.paging?.limit || limit;
  } while (offset < total);

  return products.filter((product) => !product.is_ignored);
}

function parseOptions(variant: SyncVariant) {
  const label = variant.product?.name || variant.name || "";
  const options = label.match(/\(([^()]*)\)\s*$/)?.[1] ?? label;
  return options.split(/\s*[|/]\s*/).map((part) => part.trim());
}

function publicProductUrl(product: ProductSummary) {
  const value =
    product.external_url ||
    product.url ||
    process.env.PRINTFUL_STOREFRONT_URL?.trim() ||
    process.env.PRINTFUL_STORE_URL?.trim();
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:"
      ? url.toString()
      : undefined;
  } catch {
    return undefined;
  }
}

function mapProduct(details: ProductDetails): PrintfulShopProduct | null {
  const product = details.sync_product;
  const variants = (details.sync_variants ?? []).filter(
    (variant) => !variant.is_ignored,
  );
  const prices = variants
    .map((variant) => Number.parseFloat(String(variant.retail_price ?? "")))
    .filter((price) => Number.isFinite(price) && price >= 0);
  if (!product?.id || !product.name || !variants.length || !prices.length) {
    return null;
  }

  const colors = new Set<string>();
  const sizes = new Set<string>();
  for (const variant of variants) {
    const options = parseOptions(variant);
    if (options.length > 1) {
      colors.add(options[0]);
      sizes.add(options.slice(1).join(" / "));
    }
  }

  const firstVariant = variants[0];
  return {
    id: String(product.id),
    title: product.name,
    description: product.description?.trim() ?? "",
    image:
      product.thumbnail_url ||
      firstVariant.product?.image ||
      firstVariant.files?.find((file) => file.preview_url)?.preview_url ||
      firstVariant.files?.find((file) => file.thumbnail_url)?.thumbnail_url ||
      firstVariant.files?.[0]?.url ||
      "/images/placeholders/album-cover.svg",
    priceCents: Math.round(Math.min(...prices) * 100),
    priceMaxCents: Math.round(Math.max(...prices) * 100),
    currency: variants.find((variant) => variant.currency)?.currency || "USD",
    colors: [...colors].filter(Boolean),
    sizes: [...sizes].filter(Boolean),
    productUrl: publicProductUrl(product),
  };
}

export async function getPrintfulProducts(): Promise<PrintfulShopProduct[]> {
  if (!isPrintfulConfigured()) return [];
  const summaries = await getProductSummaries();
  const products: PrintfulShopProduct[] = [];

  for (let index = 0; index < summaries.length; index += 5) {
    const batch = summaries.slice(index, index + 5);
    const details = await Promise.all(
      batch.map((product) =>
        printfulFetch<PrintfulResponse<ProductDetails>>(
          `/store/products/${product.id}`,
        ),
      ),
    );
    for (const response of details) {
      const product = mapProduct(response.result);
      if (product) products.push(product);
    }
  }

  return products;
}

export function formatPrintfulPriceRange(product: PrintfulShopProduct) {
  const format = (cents: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: product.currency || "USD",
    }).format(cents / 100);

  return product.priceMaxCents > product.priceCents
    ? `${format(product.priceCents)} – ${format(product.priceMaxCents)}`
    : format(product.priceCents);
}

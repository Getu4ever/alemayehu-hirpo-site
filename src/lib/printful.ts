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
  variants: PrintfulShopVariant[];
};

export type PrintfulShopVariant = {
  id: number;
  catalogVariantId: number;
  name: string;
  size?: string;
  color?: string;
  image: string;
  mockups: string[];
  priceCents: number;
  currency: string;
};

export type PrintfulCountry = {
  code: string;
  name: string;
  states: Array<{ code: string; name: string }>;
};

export type PrintfulRecipient = {
  name: string;
  email: string;
  phone?: string;
  address1: string;
  address2?: string;
  city: string;
  state_code?: string;
  country_code: string;
  zip?: string;
};

export type PrintfulShippingRate = {
  id: string;
  name: string;
  rate: string;
  currency: string;
  minDeliveryDays?: number;
  maxDeliveryDays?: number;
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
  product?: {
    name?: string;
    image?: string;
    variant_id?: number;
    product_id?: number;
  };
  files?: Array<{
    type?: string;
    preview_url?: string;
    thumbnail_url?: string;
    url?: string;
    visible?: boolean;
  }>;
};

type ProductDetails = {
  sync_product: ProductSummary;
  sync_variants: SyncVariant[];
};

type CountriesResponse = PrintfulResponse<Array<{
  code: string;
  name: string;
  states?: Array<{ code: string; name: string }>;
}>>;

function getApiKey() {
  return (
    process.env.PRINTFUL_API_TOKEN?.trim() ||
    process.env.PRINTFUL_API_KEY?.trim() ||
    process.env.PRINTFUL_PRIVATE_TOKEN?.trim() ||
    process.env.PRINTFUL_ACCESS_TOKEN?.trim() ||
    ""
  );
}

export function isPrintfulConfigured() {
  return Boolean(getApiKey());
}

async function printfulFetch<T>(path: string, useCache = true): Promise<T> {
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
    ...(useCache ? { next: { revalidate: 300 } } : { cache: "no-store" as const }),
  });
  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new Error(
      `Printful API ${response.status} for ${path}: ${body.slice(0, 200)}`,
    );
  }
  return response.json() as Promise<T>;
}

async function printfulMutation<T>(path: string, body: unknown): Promise<T> {
  const key = getApiKey();
  if (!key) throw new Error("PRINTFUL_API_KEY is not configured.");
  const headers: Record<string, string> = {
    Authorization: `Bearer ${key}`,
    Accept: "application/json",
    "Content-Type": "application/json",
  };
  const storeId = process.env.PRINTFUL_STORE_ID?.trim();
  if (storeId) headers["X-PF-Store-Id"] = storeId;

  const response = await fetch(`${PRINTFUL_API}${path}`, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
    cache: "no-store",
  });
  if (!response.ok) {
    const responseText = await response.text().catch(() => "");
    throw new Error(`Printful API ${response.status} for ${path}: ${responseText.slice(0, 200)}`);
  }
  return response.json() as Promise<T>;
}

async function getProductSummaries(useCache = true) {
  const products: ProductSummary[] = [];
  let offset = 0;
  let total = 0;
  const limit = 100;

  do {
    const page = await printfulFetch<PrintfulResponse<ProductSummary[]>>(
      `/store/products?limit=${limit}&offset=${offset}`,
      useCache,
    );
    products.push(...(page.result ?? []));
    total = page.paging?.total ?? products.length;
    offset += page.paging?.limit || limit;
  } while (offset < total);

  return products.filter((product) => !product.is_ignored);
}

function parseOptions(variant: SyncVariant, productName: string) {
  const productPrefix = new RegExp(`^${productName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*`, "i");
  const getParts = (label: string) => {
    const suffix = label.match(/\(([^()]*)\)\s*$/)?.[1] ?? label;
    return suffix.replace(productPrefix, "").split(/\s*[|/]\s*/).map((part) => part.trim()).filter(Boolean);
  };
  const nameParts = getParts(variant.name || "");
  const productParts = getParts(variant.product?.name || "");
  const parts = [...new Set([...nameParts, ...productParts])];
  const sizePattern = /^(?:XXS|2XS|XS|S|M|L|XL|2XL|XXL|3XL|4XL|5XL|6XL|OS|ONE SIZE|S\/M|M\/L|L\/XL|\d+(?:\.\d+)?\s?(?:CM|MM|IN|OZ|ML|L))$/i;
  const size = [...parts].reverse().find((part) => sizePattern.test(part));
  const color = [...productParts, ...nameParts].find((part) => part !== size && !/^custom$/i.test(part));
  return { size, color };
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

function mapProduct(details: ProductDetails, includeVariants = true): PrintfulShopProduct | null {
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
  const mappedVariants: PrintfulShopVariant[] = [];
  for (const variant of variants) {
    const options = parseOptions(variant, product.name);
    if (options.color) colors.add(options.color);
    if (options.size) sizes.add(options.size);
    const price = Number.parseFloat(String(variant.retail_price ?? ""));
    const mockups = [...new Set((variant.files ?? [])
      .filter((file) => file.visible && (file.preview_url || file.thumbnail_url || file.url))
      .map((file) => file.preview_url || file.thumbnail_url || file.url || ""))]
      .filter(Boolean);
    if (includeVariants) {
      mappedVariants.push({
        id: variant.id,
        catalogVariantId: variant.product?.variant_id ?? 0,
        name: variant.name?.trim() || variant.product?.name?.trim() || product.name,
        size: options.size,
        color: options.color,
        image: variant.product?.image || product.thumbnail_url || "/images/placeholders/album-cover.svg",
        mockups,
        priceCents: Number.isFinite(price) ? Math.round(price * 100) : 0,
        currency: variant.currency || "USD",
      });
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
    variants: mappedVariants,
  };
}

export async function getPrintfulProduct(id: string, useCache = true): Promise<PrintfulShopProduct | null> {
  if (!/^\d+$/.test(id) || !isPrintfulConfigured()) return null;
  const response = await printfulFetch<PrintfulResponse<ProductDetails>>(
    `/store/products/${encodeURIComponent(id)}`,
    useCache,
  );
  return mapProduct(response.result);
}

export async function getPrintfulCountries(): Promise<PrintfulCountry[]> {
  if (!isPrintfulConfigured()) return [];
  const response = await printfulFetch<CountriesResponse>("/countries");
  return (response.result ?? []).map((country) => ({
    code: country.code,
    name: country.name,
    states: country.states ?? [],
  }));
}

export async function getPrintfulShippingRates(
  recipient: PrintfulRecipient,
  variant: PrintfulShopVariant,
  quantity: number,
): Promise<PrintfulShippingRate[]> {
  if (!variant.catalogVariantId) throw new Error("This product variant cannot be shipped yet.");
  const response = await printfulMutation<PrintfulResponse<PrintfulShippingRate[]>>(
    "/shipping/rates",
    {
      recipient,
      items: [{ variant_id: variant.catalogVariantId, quantity }],
      currency: variant.currency,
      locale: "en_US",
    },
  );
  return (response.result ?? []).filter((rate) => rate.id && Number.isFinite(Number(rate.rate)));
}

export async function createPrintfulOrderFromPaidCheckout(input: {
  externalId: string;
  recipient: PrintfulRecipient;
  variant: PrintfulShopVariant;
  quantity: number;
  shipping: PrintfulShippingRate;
  confirm?: boolean;
}) {
  const externalId = `ah_${input.externalId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  try {
    const existing = await printfulFetch<PrintfulResponse<{ id: number; status: string }>>(
      `/orders/@${encodeURIComponent(externalId)}`,
      false,
    );
    if (existing.result?.id) return existing.result;
  } catch (error) {
    if (!(error instanceof Error) || !error.message.includes("Printful API 404")) throw error;
  }

  const retailSubtotal = (input.variant.priceCents * input.quantity / 100).toFixed(2);
  const shipping = Number(input.shipping.rate).toFixed(2);
  const order = await printfulMutation<PrintfulResponse<{ id: number; status: string }>>(
    `/orders?confirm=${input.confirm === false ? "false" : "true"}`,
    {
      external_id: externalId,
      shipping: input.shipping.id,
      recipient: input.recipient,
      items: [{
        sync_variant_id: input.variant.id,
        quantity: input.quantity,
        retail_price: (input.variant.priceCents / 100).toFixed(2),
      }],
      retail_costs: {
        currency: input.variant.currency,
        subtotal: retailSubtotal,
        shipping,
        tax: "0.00",
        total: (Number(retailSubtotal) + Number(shipping)).toFixed(2),
      },
    },
  );
  return order.result;
}

export async function getPrintfulProducts(useCache = true): Promise<PrintfulShopProduct[]> {
  if (!isPrintfulConfigured()) return [];
  const summaries = await getProductSummaries(useCache);
  const products: PrintfulShopProduct[] = [];

  for (let index = 0; index < summaries.length; index += 5) {
    const batch = summaries.slice(index, index + 5);
    const details = await Promise.all(
      batch.map((product) =>
        printfulFetch<PrintfulResponse<ProductDetails>>(
          `/store/products/${product.id}`,
          useCache,
        ),
      ),
    );
    for (const response of details) {
      const product = mapProduct(response.result, false);
      if (product) products.push(product);
    }
  }

  return products;
}

export function formatPrintfulPriceRange(product: PrintfulShopProduct) {
  const format = (cents: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "EUR",
    }).format(cents / 100);

  return product.priceMaxCents > product.priceCents
    ? `${format(product.priceCents)} – ${format(product.priceMaxCents)}`
    : format(product.priceCents);
}

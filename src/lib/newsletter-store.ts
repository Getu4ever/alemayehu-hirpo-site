import { createCipheriv, createDecipheriv, createHmac, randomBytes, scryptSync } from "crypto";
import fs from "fs";
import path from "path";
import { del, list, put } from "@vercel/blob";

const BLOB_PREFIX = "newsletter/subscribers/";
const LOCAL_STORE_FILE = path.join(process.cwd(), "data", "newsletter-subscribers.json");
const ENVELOPE_VERSION = 1;

export type NewsletterSubscriber = {
  email: string;
  subscribedAt: string;
  updatedAt: string;
};

type EncryptedRecord = {
  version: 1;
  iv: string;
  tag: string;
  data: string;
};

type LocalStore = Record<string, EncryptedRecord>;

function remoteStoreEnabled() {
  const hasBlobCredentials = Boolean(
    process.env.BLOB_READ_WRITE_TOKEN?.trim() || process.env.BLOB_STORE_ID?.trim(),
  );
  const remoteRequested = process.env.VERCEL === "1" || process.env.NEWSLETTER_STORE_MODE === "remote";
  if (remoteRequested && !hasBlobCredentials) {
    throw new Error("Vercel Blob is not configured for durable newsletter subscriber storage.");
  }
  return hasBlobCredentials && remoteRequested;
}

function storageKey() {
  const secret = process.env.NEWSLETTER_STORAGE_KEY?.trim() || process.env.ADMIN_SECRET?.trim();
  if (!secret) throw new Error("Set ADMIN_SECRET or NEWSLETTER_STORAGE_KEY to protect newsletter subscriber storage.");
  return scryptSync(secret, "alemayehu-hirpo-newsletter-subscribers-v1", 32);
}

function subscriberPath(email: string) {
  const digest = createHmac("sha256", storageKey()).update(email.toLowerCase()).digest("hex");
  return `${BLOB_PREFIX}${digest}.json`;
}

function encryptRecord(subscriber: NewsletterSubscriber): EncryptedRecord {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", storageKey(), iv);
  const data = Buffer.concat([
    cipher.update(JSON.stringify(subscriber), "utf8"),
    cipher.final(),
  ]);
  return {
    version: ENVELOPE_VERSION,
    iv: iv.toString("base64"),
    tag: cipher.getAuthTag().toString("base64"),
    data: data.toString("base64"),
  };
}

function decryptRecord(envelope: EncryptedRecord): NewsletterSubscriber {
  if (envelope.version !== ENVELOPE_VERSION) throw new Error("Unsupported subscriber record version.");
  const decipher = createDecipheriv(
    "aes-256-gcm",
    storageKey(),
    Buffer.from(envelope.iv, "base64"),
  );
  decipher.setAuthTag(Buffer.from(envelope.tag, "base64"));
  const plaintext = Buffer.concat([
    decipher.update(Buffer.from(envelope.data, "base64")),
    decipher.final(),
  ]).toString("utf8");
  return JSON.parse(plaintext) as NewsletterSubscriber;
}

function readLocalStore(): LocalStore {
  try {
    if (!fs.existsSync(LOCAL_STORE_FILE)) return {};
    return JSON.parse(fs.readFileSync(LOCAL_STORE_FILE, "utf8")) as LocalStore;
  } catch (error) {
    console.error("Could not read local newsletter subscriber storage:", error);
    throw new Error("Could not read newsletter subscriber storage.");
  }
}

function writeLocalStore(store: LocalStore) {
  const directory = path.dirname(LOCAL_STORE_FILE);
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(LOCAL_STORE_FILE, JSON.stringify(store, null, 2), "utf8");
}

async function getBlobRecord(pathname: string): Promise<EncryptedRecord | null> {
  const { blobs } = await list({ prefix: pathname, limit: 1 });
  const blob = blobs.find((item) => item.pathname === pathname);
  if (!blob) return null;
  const response = await fetch(blob.url, { cache: "no-store" });
  if (!response.ok) throw new Error("Could not read newsletter subscriber storage.");
  return (await response.json()) as EncryptedRecord;
}

export async function saveNewsletterSubscriber(email: string) {
  const normalizedEmail = email.trim().toLowerCase();
  const pathname = subscriberPath(normalizedEmail);
  const now = new Date().toISOString();
  const previous = remoteStoreEnabled()
    ? await getBlobRecord(pathname)
    : readLocalStore()[pathname] ?? null;
  const priorSubscriber = previous ? decryptRecord(previous) : null;
  const subscriber: NewsletterSubscriber = {
    email: normalizedEmail,
    subscribedAt: priorSubscriber?.subscribedAt ?? now,
    updatedAt: now,
  };
  const encrypted = encryptRecord(subscriber);

  if (remoteStoreEnabled()) {
    await put(pathname, JSON.stringify(encrypted), {
      access: "public",
      contentType: "application/json",
      addRandomSuffix: false,
      allowOverwrite: true,
    });
  } else {
    const store = readLocalStore();
    store[pathname] = encrypted;
    writeLocalStore(store);
  }

  return subscriber;
}

export async function deleteNewsletterSubscriber(email: string) {
  const pathname = subscriberPath(email.trim().toLowerCase());
  if (remoteStoreEnabled()) {
    const record = await getBlobRecord(pathname);
    if (!record) return false;
    await del(pathname);
    return true;
  }

  const store = readLocalStore();
  if (!store[pathname]) return false;
  delete store[pathname];
  writeLocalStore(store);
  return true;
}

async function readBlobSubscribers(): Promise<NewsletterSubscriber[]> {
  const records: NewsletterSubscriber[] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix: BLOB_PREFIX, limit: 1000, ...(cursor ? { cursor } : {}) });
    for (const blob of page.blobs) {
      const response = await fetch(blob.url, { cache: "no-store" });
      if (!response.ok) throw new Error("Could not read newsletter subscriber storage.");
      records.push(decryptRecord((await response.json()) as EncryptedRecord));
    }
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return records;
}

export async function listNewsletterSubscribers(): Promise<NewsletterSubscriber[]> {
  const subscribers = remoteStoreEnabled()
    ? await readBlobSubscribers()
    : Object.values(readLocalStore()).map(decryptRecord);
  return subscribers.sort((a, b) => b.subscribedAt.localeCompare(a.subscribedAt));
}

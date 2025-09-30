// Minimal local Payload type shims to keep Next.js TS build happy without installing payload
export interface CollectionConfig {
  slug: string;
  // Allow arbitrary additional configuration fields
  [key: string]: unknown;
}

export interface GlobalConfig {
  slug: string;
  [key: string]: unknown;
}

export interface PayloadInit {
  serverURL?: string;
  db: { url: string; connectOptions?: Record<string, unknown> };
  collections: Array<CollectionConfig>;
  globals?: Array<GlobalConfig>;
}

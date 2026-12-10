import { defineConfig } from "@neon/config/v1";

export default defineConfig({
  auth: false,
  // Backend of the PWA: cloud sync of progress (Postgres) + Speaking recordings (Object Storage)
  functions: {
    api: { name: "ielts api", source: "api/index.ts" },
  },
  buckets: {
    // Speaking recordings. Private: only served through short-lived presigned URLs
    uploads: { access: "private" },
  },
  // Branch policy: per-branch tuning
  branch: (branch) => {
    if (branch.isDefault) return {};
    // New non-default branches auto-expire (`neon checkout <name> --create`)
    if (!branch.exists) return { ttl: "7d" };
    return {};
  },
});

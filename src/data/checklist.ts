import type { ChecklistItem } from "@/types/video";

export const CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: "db-indexes",
    category: "Database",
    label: "Check missing indexes on WHERE / JOIN / ORDER BY columns",
    hint: "Run EXPLAIN ANALYZE on your slowest query.",
  },
  {
    id: "n-plus-one",
    category: "Database",
    label: "Eliminate N+1 queries",
    hint: "Batch load relations instead of querying inside loops.",
  },
  {
    id: "select-columns",
    category: "Database",
    label: "Select only needed columns (no SELECT *)",
    hint: "Reduce payload and memory overhead.",
  },
  {
    id: "connection-pool",
    category: "Database",
    label: "Verify DB connection pool size & timeouts",
    hint: "Avoid exhausting connections under load.",
  },
  {
    id: "pagination",
    category: "API",
    label: "Paginate list endpoints",
    hint: "Never return unbounded arrays.",
  },
  {
    id: "caching",
    category: "Caching",
    label: "Cache hot reads (Redis / HTTP Cache-Control)",
    hint: "Add TTLs and cache invalidation.",
  },
  {
    id: "compression",
    category: "Network",
    label: "Enable gzip / brotli compression",
    hint: "Shrink JSON response size.",
  },
  {
    id: "async-jobs",
    category: "Architecture",
    label: "Move heavy work to background queues",
    hint: "Emails, PDFs, webhooks shouldn't block requests.",
  },
];

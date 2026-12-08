/* Minimal in-memory stand-in for the slice of the Mongo Db API apply.ts uses. */
type Doc = Record<string, any>;

function matches(doc: Doc, filter: Doc): boolean {
  return Object.entries(filter).every(([k, v]) => {
    if (v && typeof v === "object" && !(v instanceof Date)) {
      if ("$in" in v) return v.$in.includes(doc[k]);
      if ("$gte" in v || "$lt" in v) {
        const val = String(doc[k] ?? "");
        return (!("$gte" in v) || val >= v.$gte) && (!("$lt" in v) || val < v.$lt);
      }
    }
    return doc[k] === v;
  });
}

export class FakeCollection {
  docs: Doc[] = [];
  writes: Array<{ filter: Doc; update: Doc }> = [];
  failOnWriteNumber?: number;
  constructor(public name: string) {}

  find(filter: Doc = {}) {
    const result = this.docs.filter((d) => matches(d, filter)).map((d) => structuredClone(d));
    return { toArray: async () => result };
  }
  async findOne(filter: Doc) {
    const d = this.docs.find((x) => matches(x, filter));
    return d ? structuredClone(d) : null;
  }
  async updateOne(filter: Doc, update: Doc, opts?: { upsert?: boolean }) {
    this.writes.push({ filter, update });
    if (this.failOnWriteNumber !== undefined && this.writes.length === this.failOnWriteNumber) {
      throw new Error("simulated write failure");
    }
    const existing = this.docs.find((x) => matches(x, filter));
    if (existing) {
      Object.assign(existing, structuredClone(update.$set ?? {}));
      for (const k of Object.keys(update.$unset ?? {})) delete existing[k];
      return { acknowledged: true, matchedCount: 1, upsertedCount: 0 };
    }
    if (!opts?.upsert) return { acknowledged: true, matchedCount: 0, upsertedCount: 0 };
    const equality = Object.fromEntries(
      Object.entries(filter).filter(([, v]) => !(v && typeof v === "object")),
    );
    this.docs.push({ ...equality, ...structuredClone(update.$set ?? {}), ...structuredClone(update.$setOnInsert ?? {}) });
    return { acknowledged: true, matchedCount: 0, upsertedCount: 1 };
  }
}

export class FakeDb {
  cols = new Map<string, FakeCollection>();
  collection(name: string) {
    if (!this.cols.has(name)) this.cols.set(name, new FakeCollection(name));
    return this.cols.get(name)!;
  }
  get totalWrites() {
    return [...this.cols.values()].reduce((n, c) => n + c.writes.length, 0);
  }
}

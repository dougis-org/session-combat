import nodeDns from "node:dns";
import { isIP } from "node:net";

/** A user-facing CLI mistake (bad flag, missing env). Message is safe to print. */
export class UsageError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "UsageError";
  }
}

export interface CliIo {
  out: (message: string) => void;
  err: (message: string) => void;
}

export const defaultIo: CliIo = {
  out: (message) => console.log(message),
  err: (message) => console.error(message),
};

const UNPARSEABLE = "<unparseable uri>";

/**
 * Reduce a Mongo connection string to its host(s) only. Credentials, path and
 * query are never returned.
 */
export function redactMongoUri(uri: string): string {
  const match = /^mongodb(?:\+srv)?:\/\/([\s\S]*)$/.exec(uri ?? "");
  if (!match) return UNPARSEABLE;
  // The authority ends at the first "/", "?" or "#" (RFC 3986), so "@" in a path or
  // query value can never be mistaken for the credentials delimiter. Credentials with
  // unescaped delimiters fail host validation below instead of leaking.
  const authority = match[1].split(/[/?#]/)[0];
  // No "@" in the authority but one later on means the credentials were split by an
  // unescaped delimiter (e.g. "user:123/x@host"): ambiguous, so reject rather than guess.
  if (!authority.includes("@") && match[1].includes("@")) return UNPARSEABLE;
  const hosts = authority.slice(authority.lastIndexOf("@") + 1);
  const valid = hosts.split(",").every((h) => /^(?:[A-Za-z0-9._-]+|\[[0-9A-Fa-f:.]+\])(?::\d{1,5})?$/.test(h));
  return valid ? hosts : UNPARSEABLE;
}

export function requireMongoEnv(env: Record<string, string | undefined>): {
  uri: string;
  db: string;
} {
  const uri = env.MONGODB_URI?.trim();
  const db = env.MONGODB_DB?.trim();
  const missing = [
    ...(uri ? [] : ["MONGODB_URI"]),
    ...(db ? [] : ["MONGODB_DB"]),
  ];
  if (missing.length > 0) {
    throw new UsageError(
      `Missing required environment variable(s): ${missing.join(", ")}. Set them explicitly; this tool never falls back to defaults.`,
    );
  }
  return { uri: uri!, db: db! };
}

export function applyDnsServers(
  env: Record<string, string | undefined>,
  dns: { setServers: (servers: string[]) => void } = nodeDns,
): void {
  const raw = env.DNS_SERVERS?.trim();
  if (!raw) return;
  const servers = raw.split(",").map((s) => s.trim()).filter(Boolean);
  const invalid = servers.filter((s) => isIP(s) === 0);
  if (servers.length === 0 || invalid.length > 0) {
    throw new UsageError(
      `DNS_SERVERS contains invalid entr${invalid.length === 1 ? "y" : "ies"}: ${invalid.join(", ") || "(empty)"}`,
    );
  }
  dns.setServers(servers);
}

export function printTarget(io: CliIo, uri: string, db: string): void {
  io.out(`Target: ${redactMongoUri(uri)}, database ${db}`);
}

/** Run a CLI main, mapping any throw to message-only output and exit code 1. */
export async function runMain(
  main: () => Promise<number>,
  io: CliIo = defaultIo,
): Promise<number> {
  try {
    return await main();
  } catch (error) {
    io.err(error instanceof Error ? error.message : String(error));
    return 1;
  }
}

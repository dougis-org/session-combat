/**
 * @jest-environment node
 */
import {
  UsageError,
  redactMongoUri,
  requireMongoEnv,
  applyDnsServers,
  printTarget,
  runMain,
  type CliIo,
} from "@/lib/scripts/cliCommon";

function makeIo() {
  const out: string[] = [];
  const err: string[] = [];
  const io: CliIo = { out: (m) => out.push(m), err: (m) => err.push(m) };
  return { io, out, err };
}

describe("cliCommon", () => {
  describe("requireMongoEnv (CLI-1)", () => {
    it("returns uri and db when both are set", () => {
      expect(requireMongoEnv({ MONGODB_URI: "mongodb://h", MONGODB_DB: "d" })).toEqual({
        uri: "mongodb://h",
        db: "d",
      });
    });

    it("names every missing or blank variable and never prints values", () => {
      let caught: unknown;
      try {
        requireMongoEnv({ MONGODB_URI: "   ", MONGODB_DB: undefined });
      } catch (e) {
        caught = e;
      }
      expect(caught).toBeInstanceOf(UsageError);
      const msg = (caught as Error).message;
      expect(msg).toContain("MONGODB_URI");
      expect(msg).toContain("MONGODB_DB");
    });

    it("does not leak a set value when the other is missing", () => {
      expect(() =>
        requireMongoEnv({ MONGODB_URI: "mongodb://user:secret@h/x" }),
      ).toThrow(/MONGODB_DB/);
      try {
        requireMongoEnv({ MONGODB_URI: "mongodb://user:secret@h/x" });
      } catch (e) {
        expect((e as Error).message).not.toContain("secret");
      }
    });
  });

  describe("redactMongoUri (CLI-2, CLI-3)", () => {
    it("returns host only for mongodb://", () => {
      expect(redactMongoUri("mongodb://user:pw@db.example.com:27017/app?x=1")).toBe(
        "db.example.com:27017",
      );
    });

    it("returns host only for mongodb+srv://", () => {
      expect(redactMongoUri("mongodb+srv://user:pw@cluster0.example.net/app?retryWrites=true")).toBe(
        "cluster0.example.net",
      );
    });

    it("returns all hosts for a replica-set uri without credentials", () => {
      expect(redactMongoUri("mongodb://u:p@a:1,b:2/db")).toBe("a:1,b:2");
    });

    it("never leaks credential fragments or query/path values", () => {
      expect(redactMongoUri("mongodb://user:pa@ss@db.example.com/app")).toBe("db.example.com");
      expect(redactMongoUri("mongodb://u:p@db.example.com/app?x=abc@secret#frag@more")).toBe("db.example.com");
      // Unescaped delimiters in the password are invalid; they must not leak either.
      for (const uri of [
        "mongodb://user:pa/ss@db.example.com/app",
        "mongodb://user:pa?ss@db.example.com/app",
        "mongodb://user:pa#ss@db.example.com/app",
        "mongodb://user:123/x@db.example.com/app",
        "mongodb://user:123?x@db.example.com/app",
        "mongodb://db.example.com/app?x=abc@secret",
        "mongodb://user:secret",
        "mongodb://user:se/cret",
      ]) {
        expect(redactMongoUri(uri)).toBe("<unparseable uri>");
      }
    });

    it("returns a placeholder for garbage", () => {
      expect(redactMongoUri("not a uri")).toBe("<unparseable uri>");
      expect(redactMongoUri("")).toBe("<unparseable uri>");
      expect(redactMongoUri("http://x")).toBe("<unparseable uri>");
    });
  });

  describe("applyDnsServers (CLI-4)", () => {
    it("is a no-op when unset or blank", () => {
      const setServers = jest.fn();
      applyDnsServers({}, { setServers });
      applyDnsServers({ DNS_SERVERS: "  " }, { setServers });
      expect(setServers).not.toHaveBeenCalled();
    });

    it("parses a comma-separated list", () => {
      const setServers = jest.fn();
      applyDnsServers({ DNS_SERVERS: "1.1.1.1, 8.8.8.8" }, { setServers });
      expect(setServers).toHaveBeenCalledWith(["1.1.1.1", "8.8.8.8"]);
    });

    it("throws UsageError on an invalid entry", () => {
      const setServers = jest.fn();
      expect(() => applyDnsServers({ DNS_SERVERS: "1.1.1.1,nope" }, { setServers })).toThrow(
        UsageError,
      );
      expect(setServers).not.toHaveBeenCalled();
    });
  });

  describe("printTarget (CLI-5)", () => {
    it("prints host and database only", () => {
      const { io, out } = makeIo();
      printTarget(io, "mongodb://user:pw@h.example:27017/x?a=b", "mydb");
      expect(out).toEqual(["Target: h.example:27017, database mydb"]);
    });
  });

  describe("runMain (CLI-6)", () => {
    it("returns the exit code of a successful main", async () => {
      const { io } = makeIo();
      await expect(runMain(async () => 0, io)).resolves.toBe(0);
      await expect(runMain(async () => 2, io)).resolves.toBe(2);
    });

    it("maps an unexpected throw to message-only output and exit 1", async () => {
      const { io, err } = makeIo();
      const code = await runMain(async () => {
        throw new Error("boom");
      }, io);
      expect(code).toBe(1);
      expect(err.join("\n")).toContain("boom");
      expect(err.join("\n")).not.toMatch(/\bat .*\(/);
    });

    it("maps UsageError to its message and exit 1", async () => {
      const { io, err } = makeIo();
      const code = await runMain(async () => {
        throw new UsageError("bad flag");
      }, io);
      expect(code).toBe(1);
      expect(err).toEqual(["bad flag"]);
    });
  });
});

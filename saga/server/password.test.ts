import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "./password.ts";

describe("passwords", () => {
  it("match only the password they were made from, salted so two hashes differ", async () => {
    const [one, two] = await Promise.all([hashPassword("correct horse"), hashPassword("correct horse")]);
    expect(one).toMatch(/^scrypt\$[0-9a-f]{32}\$[0-9a-f]{128}$/);
    expect(one).not.toBe(two);
    expect(await verifyPassword("correct horse", one)).toBe(true);
    expect(await verifyPassword("wrong horse", one)).toBe(false);
  });

  it("refuse a stored value that isn't one of theirs", async () => {
    expect(await verifyPassword("correct horse", "")).toBe(false);
    expect(await verifyPassword("correct horse", "bcrypt$aa$bb")).toBe(false);
    expect(await verifyPassword("correct horse", "test$correct horse")).toBe(false);
  });
});

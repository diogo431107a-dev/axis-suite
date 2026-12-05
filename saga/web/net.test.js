import { afterEach, describe, expect, it, vi } from "vitest";

// The screens aren't needed here; signing out only asks for a redraw.
vi.mock("./views.js", () => ({ render: () => {} }));
const { account, signOut } = await import("./net.js");

afterEach(() => vi.unstubAllGlobals());

describe("signing out", () => {
  it("asks the server to end the session in JSON, the only way the API takes a write", async () => {
    const fetch = vi.fn(async () => new Response(null, { status: 204 }));
    vi.stubGlobal("fetch", fetch);
    account.player = { username: "ana", heroName: "Ana", avatar: "sage", mustChangePassword: false };
    await signOut();
    const logout = fetch.mock.calls.find(([url]) => url === "/api/logout");
    expect(logout[1]).toMatchObject({ method: "POST", headers: { "Content-Type": "application/json" } });
    expect(account.player).toBe(null);
  });
});

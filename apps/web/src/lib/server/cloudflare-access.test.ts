import { generateKeyPair, SignJWT } from "jose";
import { describe, expect, it } from "vitest";
import { audience, issuer, verifyAccess } from "./cloudflare-access";

describe("Cloudflare Access", () => {
  const keys = generateKeyPair("RS256");
  const getKey = async () => (await keys).publicKey;
  const valid = { iss: issuer, aud: [audience], exp: Math.floor(Date.now() / 1000) + 600 };

  it("accepts a signed assertion for staging", async () => {
    const token = await new SignJWT(valid)
      .setProtectedHeader({ alg: "RS256" })
      .sign((await keys).privateKey);
    expect(await verifyAccess(token, getKey)).toBe(true);
    const other = await generateKeyPair("RS256");
    expect(await verifyAccess(token, async () => other.publicKey)).toBe(false);
  });

  it.each([
    { iss: "https://other.cloudflareaccess.com" },
    { aud: ["other"] },
    { exp: 1 },
    { exp: undefined },
  ])("rejects invalid claims: %j", async (claims) => {
    const token = await new SignJWT({ ...valid, ...claims })
      .setProtectedHeader({ alg: "RS256" })
      .sign((await keys).privateKey);
    expect(await verifyAccess(token, getKey)).toBe(false);
  });

  it("rejects missing and malformed assertions", async () => {
    expect(await verifyAccess(null, getKey)).toBe(false);
    expect(await verifyAccess("invalid", getKey)).toBe(false);
  });
});

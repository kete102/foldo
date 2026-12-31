import { createRemoteJWKSet, type JWTVerifyGetKey, jwtVerify } from "jose";

// Public identifiers for the Foldo Staging application, independent of the request host.
export const issuer = "https://sparkling-sound-e06d.cloudflareaccess.com";
export const audience = "65e7df9e3c138fbcd5e670f40ed8806b35d4d51ffa3273419c2e835e10871134";
const keys = createRemoteJWKSet(new URL("/cdn-cgi/access/certs", issuer));

export async function verifyAccess(
  assertion: string | null,
  getKey: JWTVerifyGetKey = keys,
): Promise<boolean> {
  if (!assertion) return false;
  try {
    await jwtVerify(assertion, getKey, {
      algorithms: ["RS256"],
      issuer,
      audience,
      requiredClaims: ["exp"],
    });
    return true;
  } catch {
    // Fail closed on invalid assertions and key retrieval failures.
    return false;
  }
}

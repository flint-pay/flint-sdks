import { failed, jwt, signInClient, tokenSource, type Awaitable, type GetJwt, type SignInOptions } from "./tokens.js";

/**
 * An `apiKey` for a CI job or cloud server that has an OIDC token instead of a stored key.
 * `platformToken` returns the platform's current token for Flint's audience.
 */
export function workloadIdentity(id: string | undefined, platformToken: GetJwt, options: SignInOptions = {}): () => Awaitable<string> {
  if (!id || !/^wid_[\w-]+$/.test(id)) throw failed("Pass a workload identity ID that starts with wid_.");
  return tokenSource(signInClient(options), async () => ({
    grant_type: "urn:ietf:params:oauth:grant-type:token-exchange",
    subject_token_type: "urn:ietf:params:oauth:token-type:jwt",
    workload_identity_id: id,
    subject_token: await jwt(platformToken, "The function that gets your platform's token"),
  }));
}

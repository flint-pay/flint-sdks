<?php

declare(strict_types=1);

namespace Flint;

/** Signs in a CI job or cloud server that has an OIDC token instead of a stored key. */
final class WorkloadIdentity
{
    /**
     * @param \Closure(): string $platformToken Returns the platform's current token for Flint's audience.
     * @param object|null $cache A PSR-16 cache that only this app can read or write. Under PHP-FPM, pass one.
     * @return \Closure(): string For the client's `apiKey`.
     */
    public static function token(string $id, #[\SensitiveParameter] \Closure $platformToken, ?object $cache = null,
        string $baseUrl = 'https://api.withflintpay.com', ?\Closure $transport = null): \Closure
    {
        preg_match('/^wid_[\w-]+$/D', $id) || throw Core\TokenSource::failed('Pass a workload identity ID that starts with wid_.');
        $client = Client::withoutKey($baseUrl, $transport)->with(timeoutMs: 10_000, deadlineMs: 10_000);
        $request = static fn () => [
            'grant_type' => 'urn:ietf:params:oauth:grant-type:token-exchange',
            'subject_token_type' => 'urn:ietf:params:oauth:token-type:jwt',
            'workload_identity_id' => $id,
            'subject_token' => Core\TokenSource::jwt($platformToken, "The function that gets your platform's token"),
        ];
        return (new Core\TokenSource($client, $request, $cache, "$baseUrl $id"))->get(...);
    }
}

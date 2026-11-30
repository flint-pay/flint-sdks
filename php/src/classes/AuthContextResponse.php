<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read AuthContextResponseDataApiKey|AuthContextResponseDataAssistantConnection|AuthContextResponseDataCliLogin|AuthContextResponseDataWorkloadIdentity|AuthContextResponseDataPartnerApp|AuthContextResponseDataOnboardingSession|\stdClass $data
 * @property-read ?ResponseMeta $meta
 * @property-read string $request_id
 * Presence-aware response; omitted optional fields return null. */
final class AuthContextResponse extends Model {
    /** @param array{'data': mixed, 'meta'?: mixed, 'request_id': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('AuthContextResponse')); }
    /** Resource, collection, or operation result returned by this request. Non-secret metadata for the calling credential, selected by auth_type.
     * @return AuthContextResponseDataApiKey|AuthContextResponseDataAssistantConnection|AuthContextResponseDataCliLogin|AuthContextResponseDataWorkloadIdentity|AuthContextResponseDataPartnerApp|AuthContextResponseDataOnboardingSession|\stdClass
     */
    public function getData(): AuthContextResponseDataApiKey|AuthContextResponseDataAssistantConnection|AuthContextResponseDataCliLogin|AuthContextResponseDataWorkloadIdentity|AuthContextResponseDataPartnerApp|AuthContextResponseDataOnboardingSession|\stdClass { return $this->get('data'); }
    public function hasData(): bool { return $this->has('data'); }
    /** Additional information about this response. Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     * @return ?ResponseMeta
     */
    public function getMeta(): ?ResponseMeta { return $this->get('meta'); }
    public function hasMeta(): bool { return $this->has('meta'); }
    /** Identifier of this API request, used to correlate logs and support requests. maxLength: 128. pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$.
     * @return string
     */
    public function getRequestId(): string { return $this->get('request_id'); }
    public function hasRequestId(): bool { return $this->has('request_id'); }
}

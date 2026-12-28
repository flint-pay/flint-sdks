<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   checkout_session_id?: string, // List this checkout session's selections. Send this or order_id. Required with a checkout credential, and must be the credential's own checkout session.
 *   order_id?: string, // List this order's selections. Send this or checkout_session_id.
 *   status?: list<'selected'|'locked_for_payment'|'committed'|'superseded'|'expired'|'released'>, // Filter by current lifecycle status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type DeliverySelectionInstructionsInput array{
 *   delivery_window_id?: string, // ID from the option's offered_windows. Required when window_selection is offered; omit it otherwise.
 *   instructions?: string, // Buyer instructions for the selected option, without leading or trailing whitespace or Unicode bidirectional embedding, override, or isolate characters. Send this field only when buyer_instructions.enabled is true. Omitted for a checkout session credential that doesn't act for the customer the buyer verified.
 * }
 * @phpstan-type CreateDeliverySelectionChoiceRequest array{
 *   delivery_choice_group_id: string, // ID of the choice group in the quote to select for.
 *   delivery_option_id: string, // ID of an unexpired option in this choice group's options.
 *   input?: DeliverySelectionInstructionsInput, // Delivery window choice and buyer instructions for this option.
 * }
 * @phpstan-type AddressInput array{
 *   city: string, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   country: string, // A real ISO 3166-1 alpha-2 country code. Lowercase codes and surrounding whitespace are rejected.
 *   line1: string, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   line2?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none.
 *   postal_code?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none. Required for US addresses.
 *   state?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none. Required for US addresses.
 * }
 * @phpstan-type DeliverySelectionRecipientRequest array{
 *   email?: string|null, // Recipient email address. Limited to 254 characters (Unicode code points), counted before surrounding whitespace is trimmed. When the selected delivery option requires it, payment needs it: send it with this selection or a later one. Send null to clear it. The local part before @ must be at most 64 octets (UTF-8 bytes).
 *   name?: string|null, // Recipient name. Limited to 200 characters (Unicode code points), counted before surrounding whitespace is trimmed. When the selected delivery option requires it, payment needs it: send it with this selection or a later one. Send null to clear it. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   phone?: string|null, // Recipient phone number. After surrounding whitespace is trimmed, use + followed by 7 through 15 ASCII digits, with a nonzero first digit. Limited to 16 characters (Unicode code points), counted before trimming. When the selected delivery option requires it, payment needs it: send it with this selection or a later one. Send null to clear it.
 * }
 * @phpstan-type CreateDeliverySelectionRequest array{
 *   choices: list<CreateDeliverySelectionChoiceRequest>, // One chosen option for every required choice group in the quote. Use group and option IDs from this quote, not an earlier quote.
 *   delivery_quote_id: string, // ID of the quote whose options to choose. The selection belongs to that quote's checkout session.
 *   destination_address?: AddressInput, // Destination address for shipment or local delivery. When sent, it must be a complete address. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. When omitted, Flint keeps the quote's address, even when partial; missing members appear in input_requirements and must be supplied before payment.
 *   expected_delivery_selection_id?: string|null, // Optional assertion on CheckoutSession.delivery.delivery_selection_id. Omit to make no assertion, send null to assert that no selection exists, or send an ID to assert that it is current.
 *   inventory_reservation_ids?: list<string>, // Requires a merchant credential with delivery-write scope. Merchant-created cart reservations to adopt atomically into the selection hold at the selected inventory items and locations. Only matching held units are released; unused units stay held, and any remaining demand uses available stock. At most 100 unique IDs. Explicit IDs, including an empty array, replace the session binding for this request. When omitted, both merchant and buyer requests use eligible session-bound holds; ineligible bound holds are silently skipped. First adopter wins when sessions share a hold. Ineligible explicit IDs are refused as not found.
 *   recipient?: DeliverySelectionRecipientRequest, // Recipient details the chosen options ask for. Missing required fields are returned in input_requirements and must be supplied before payment.
 * }
 */
final class DeliverySelections extends \Flint\Core\Service
{
    /**
     * List delivery selections
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\DeliverySelection>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/delivery-selections', [], $params, null);
    }

    /**
     * Create delivery selection
     *
     * @param CreateDeliverySelectionRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\DeliverySelectionResult
    {
        return $this->api->call('POST /v1/delivery-selections', [], $params, $idempotencyKey);
    }

    /**
     * Retrieve delivery selection
     *
     * @throws \Flint\FlintException
     */
    public function get(string $deliverySelectionId): \Flint\Model\DeliverySelection
    {
        return $this->api->call('GET /v1/delivery-selections/{delivery_selection_id}', [$deliverySelectionId], null, null);
    }

    /**
     * Release delivery selection
     *
     * @throws \Flint\FlintException
     */
    public function release(string $deliverySelectionId, ?string $idempotencyKey = null): \Flint\Model\DeliverySelectionResult
    {
        return $this->api->call('POST /v1/delivery-selections/{delivery_selection_id}/release', [$deliverySelectionId], null, $idempotencyKey);
    }
}

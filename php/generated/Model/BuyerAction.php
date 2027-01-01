<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\BuyerCancelActionOptions|null $cancel Present only on an available cancel action.
 * @property-read string|null $due_at When the buyer needs to act by. Omitted when the action has no deadline, or when the resource's state or the store's policy doesn't allow it.
 * @property-read bool $is_available Whether this session can take the action now.
 * @property-read bool $is_required Whether the store needs the buyer to take the action, such as paying a due invoice. It stays true when the only thing in the way is signing in.
 * @property-read 'start_return'|'resend_receipt'|'cancel'|'pause'|'resume'|'reactivate'|'update_payment_method'|'pay'|'withdraw'|'ship_items'|'pay_balance'|'retry_payment'|'update_delivery'|'skip'|'update_billing_interval'|'update_quantity'|'swap_items'|'renew'|'change_plan'|'cancel_plan_change'|'resend'|'release'|'request_changes'|'decline'|'accept'|string $kind What the action is. Each resource lists its own kinds in a fixed order. New kinds may be added. Ignore kinds you don't recognize.
 * @property-read \Flint\Model\BuyerPauseActionOptions|null $pause Present only on an available pause action.
 * @property-read \Flint\Model\BuyerPayBalanceActionOptions|null $pay_balance Present only on an available pay_balance action.
 * @property-read \Flint\Model\BuyerRetryPaymentActionOptions|null $retry_payment How many payment retries the buyer has left this billing period, and the retry that is running. Present while the subscription is past due, including when the action is unavailable.
 * @property-read 'sign_in_required'|'store_policy'|'not_in_state'|'window_closed'|'nothing_to_return'|'collection_unavailable'|'limit_reached'|'delivery_hold'|'in_progress'|'store_unavailable'|'bank_payments_unavailable'|string|null $unavailable_reason Why the action can't be taken now. Present exactly when is_available is false. New reasons may be added; show a general message for a reason you don't recognize.
 */
class BuyerAction extends \Flint\FlintObject
{
    protected const FIELDS = ['cancel', 'due_at', 'is_available', 'is_required', 'kind', 'pause', 'pay_balance', 'retry_payment', 'unavailable_reason'];
    protected const TYPES = [
        'cancel' => \Flint\Model\BuyerCancelActionOptions::class,
        'pause' => \Flint\Model\BuyerPauseActionOptions::class,
        'pay_balance' => \Flint\Model\BuyerPayBalanceActionOptions::class,
        'retry_payment' => \Flint\Model\BuyerRetryPaymentActionOptions::class,
    ] + parent::TYPES;
}

import { d8426 as c0, d8424 as c24, d8425 as c28 } from '../descriptors/data/376.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8546 as c1, d8547 as c7, d8548 as c9, d8553 as c10, d8549 as c11, d8550 as c12, d8545 as c19, d8543 as c25, d8544 as c26, d8555 as c29, d8556 as c30, d8551 as c41, d8552 as c42, d8557 as c43 } from '../descriptors/data/383.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8346 as c2, d8347 as c3, d8348 as c5, d8349 as c6 } from '../descriptors/data/370.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8490 as c4 } from '../descriptors/data/380.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8541 as c8, d8536 as c18, d8537 as c20, d8533 as c21, d8534 as c22, d8535 as c23, d8538 as c31, d8539 as c32, d8540 as c33 } from '../descriptors/data/382.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8355 as c13, d8358 as c15 } from '../descriptors/data/371.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d260 as c14 } from '../descriptors/data/12.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8315 as c16 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c17 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8413 as c27, d8403 as c44 } from '../descriptors/data/375.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8375 as c34, d8376 as c35, d8377 as c36, d8380 as c37, d8381 as c38 } from '../descriptors/data/373.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8389 as c39, d8390 as c40 } from '../descriptors/data/374.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d260 as d260 } from '../descriptors/data/12.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d260;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CheckoutBuyerFieldsRequest"]:c1(),["CheckoutCustomTextWriteConfig"]:c2(),["CheckoutLegalConfigRequest"]:c3(),["CheckoutMarketingOptIn"]:c4(),["CheckoutPaymentConfigRequest"]:c5(),["CheckoutPrefillRequest"]:c6(),["CheckoutPromotionConfigRequest"]:c7(),["CheckoutRedirectsRequest"]:c8(),["CheckoutSubscriptionTermsRequest"]:c9(),["CheckoutTaxCalculationRequest"]:c10(),["CheckoutTaxConfigRequest"]:c11(),["CheckoutTipConfigRequest"]:c12(),["CreateCheckoutSessionDiscount"]:c13(),["CreateCheckoutSessionSubscriptionPlan"]:c14(),["CustomFieldRequest"]:c15(),["MetadataRequest"]:c16(),["MoneyValue"]:c17(),["PlatformFeeMoney"]:c18(),["PlatformFeeRequest"]:c19(),["PlatformFeeRuleRequest"]:c20(),["PromotionRefInputPromotionCode"]:c21(),["PromotionRefInputPromotionID"]:c22(),["PromotionRefRequest"]:c23(),["SharedCodec2"]:c24(),["SharedCodec227"]:c25(),["SharedCodec228"]:c26(),["SharedCodec2471"]:c27(),["SharedCodec3"]:c28(),["SharedCodec317"]:c29(),["SharedCodec318"]:c30(),["SharedCodec354"]:c31(),["SharedCodec355"]:c32(),["SharedCodec356"]:c33(),["SharedCodec357"]:c34(),["SharedCodec358"]:c35(),["SharedCodec359"]:c36(),["SharedCodec362"]:c37(),["SharedCodec363"]:c38(),["SharedCodec371"]:c39(),["SharedCodec372"]:c40(),["SharedCodec802"]:c41(),["SharedCodec803"]:c42(),["SubscriptionPlanChangeLineItemRequest"]:c43(),["ThemeConfigRequest"]:c44()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionSubscriptionPlan(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

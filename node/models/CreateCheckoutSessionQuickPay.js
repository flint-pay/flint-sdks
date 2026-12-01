import { d8426 as c0, d8424 as c25, d8425 as c27 } from '../descriptors/data/376.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8546 as c1, d8547 as c7, d8553 as c10, d8549 as c11, d8550 as c12, d8554 as c18, d8545 as c20, d8551 as c38, d8552 as c39 } from '../descriptors/data/383.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8346 as c2, d8347 as c3, d8348 as c5, d8349 as c6, d8350 as c8 } from '../descriptors/data/370.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8490 as c4 } from '../descriptors/data/380.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8541 as c9, d8536 as c19, d8537 as c21, d8533 as c22, d8534 as c23, d8535 as c24, d8538 as c28, d8539 as c29, d8540 as c30 } from '../descriptors/data/382.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8355 as c13, d8358 as c15 } from '../descriptors/data/371.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d256 as c14 } from '../descriptors/data/12.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8315 as c16 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c17 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8413 as c26, d8403 as c40 } from '../descriptors/data/375.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8375 as c31, d8376 as c32, d8377 as c33, d8380 as c34, d8381 as c35, d8384 as c36, d8385 as c37 } from '../descriptors/data/373.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d256 as d256 } from '../descriptors/data/12.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d256;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CheckoutBuyerFieldsRequest"]:c1(),["CheckoutCustomTextWriteConfig"]:c2(),["CheckoutLegalConfigRequest"]:c3(),["CheckoutMarketingOptIn"]:c4(),["CheckoutPaymentConfigRequest"]:c5(),["CheckoutPrefillRequest"]:c6(),["CheckoutPromotionConfigRequest"]:c7(),["CheckoutQuickPayItemRequest"]:c8(),["CheckoutRedirectsRequest"]:c9(),["CheckoutTaxCalculationRequest"]:c10(),["CheckoutTaxConfigRequest"]:c11(),["CheckoutTipConfigRequest"]:c12(),["CreateCheckoutSessionDiscount"]:c13(),["CreateCheckoutSessionQuickPay"]:c14(),["CustomFieldRequest"]:c15(),["MetadataRequest"]:c16(),["MoneyValue"]:c17(),["OrderLineItemTaxRequest"]:c18(),["PlatformFeeMoney"]:c19(),["PlatformFeeRequest"]:c20(),["PlatformFeeRuleRequest"]:c21(),["PromotionRefInputPromotionCode"]:c22(),["PromotionRefInputPromotionID"]:c23(),["PromotionRefRequest"]:c24(),["SharedCodec2"]:c25(),["SharedCodec2471"]:c26(),["SharedCodec3"]:c27(),["SharedCodec354"]:c28(),["SharedCodec355"]:c29(),["SharedCodec356"]:c30(),["SharedCodec357"]:c31(),["SharedCodec358"]:c32(),["SharedCodec359"]:c33(),["SharedCodec362"]:c34(),["SharedCodec363"]:c35(),["SharedCodec366"]:c36(),["SharedCodec367"]:c37(),["SharedCodec802"]:c38(),["SharedCodec803"]:c39(),["ThemeConfigRequest"]:c40()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionQuickPay(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

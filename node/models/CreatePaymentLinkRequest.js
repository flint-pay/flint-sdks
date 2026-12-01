import { d8546 as c0, d8547 as c2, d8553 as c4, d8549 as c5, d8550 as c6, d8554 as c13, d8551 as c42, d8552 as c43 } from '../descriptors/data/383.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8490 as c1 } from '../descriptors/data/380.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8541 as c3, d8536 as c21, d8537 as c22 } from '../descriptors/data/382.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d369 as c7 } from '../descriptors/data/21.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8326 as c8, d8327 as c9, d8328 as c10 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8994 as c11, d8991 as c39, d8992 as c40, d8993 as c41 } from '../descriptors/data/407.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c12 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10570 as c14, d10571 as c15, d10575 as c16, d10576 as c17 } from '../descriptors/data/497.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10580 as c18, d10581 as c19, d10586 as c20 } from '../descriptors/data/498.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10596 as c23 } from '../descriptors/data/499.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10601 as c24, d10602 as c25, d10605 as c26, d10606 as c27, d10607 as c28, d10608 as c29, d10609 as c30 } from '../descriptors/data/500.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10614 as c31 } from '../descriptors/data/501.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10615 as c32, d10616 as c33, d10617 as c34 } from '../descriptors/data/502.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8413 as c35 } from '../descriptors/data/375.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10630 as c36, d10631 as c37, d10632 as c38 } from '../descriptors/data/503.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d369 as d369 } from '../descriptors/data/21.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d369;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutBuyerFieldsRequest"]:c0(),["CheckoutMarketingOptIn"]:c1(),["CheckoutPromotionConfigRequest"]:c2(),["CheckoutRedirectsRequest"]:c3(),["CheckoutTaxCalculationRequest"]:c4(),["CheckoutTaxConfigRequest"]:c5(),["CheckoutTipConfigRequest"]:c6(),["CreatePaymentLinkRequest"]:c7(),["ImageInputFile"]:c8(),["ImageInputSourceURL"]:c9(),["ImageRequest"]:c10(),["InventoryRoutingSourceRequest"]:c11(),["MoneyValue"]:c12(),["OrderLineItemTaxRequest"]:c13(),["PaymentLinkCustomFieldRequest"]:c14(),["PaymentLinkCustomTextConfig"]:c15(),["PaymentLinkEventConfigRequest"]:c16(),["PaymentLinkLegalConfig"]:c17(),["PaymentLinkLineItemRequest"]:c18(),["PaymentLinkPaymentConfig"]:c19(),["PaymentLinkThemeConfig"]:c20(),["PlatformFeeMoney"]:c21(),["PlatformFeeRuleRequest"]:c22(),["SharedCodec2247"]:c23(),["SharedCodec2252"]:c24(),["SharedCodec2253"]:c25(),["SharedCodec2272"]:c26(),["SharedCodec2273"]:c27(),["SharedCodec2274"]:c28(),["SharedCodec2275"]:c29(),["SharedCodec2276"]:c30(),["SharedCodec2283"]:c31(),["SharedCodec2284"]:c32(),["SharedCodec2285"]:c33(),["SharedCodec2286"]:c34(),["SharedCodec2471"]:c35(),["SharedCodec550"]:c36(),["SharedCodec551"]:c37(),["SharedCodec552"]:c38(),["SharedCodec609"]:c39(),["SharedCodec610"]:c40(),["SharedCodec611"]:c41(),["SharedCodec802"]:c42(),["SharedCodec803"]:c43()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePaymentLinkRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

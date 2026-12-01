import { d8540 as c0, d8541 as c2, d8547 as c4, d8543 as c5, d8544 as c6, d8548 as c13, d8545 as c42, d8546 as c43 } from '../descriptors/data/383.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8485 as c1 } from '../descriptors/data/380.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8535 as c3, d8530 as c21, d8531 as c22 } from '../descriptors/data/382.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d369 as c7 } from '../descriptors/data/21.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8321 as c8, d8322 as c9, d8323 as c10 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8984 as c11, d8981 as c39, d8982 as c40, d8983 as c41 } from '../descriptors/data/406.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c12 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10561 as c14, d10562 as c15, d10566 as c16, d10567 as c17 } from '../descriptors/data/496.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10571 as c18, d10572 as c19, d10577 as c20 } from '../descriptors/data/497.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10587 as c23 } from '../descriptors/data/498.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10592 as c24, d10593 as c25, d10596 as c26, d10597 as c27, d10598 as c28, d10599 as c29, d10600 as c30 } from '../descriptors/data/499.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10605 as c31 } from '../descriptors/data/500.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10606 as c32, d10607 as c33, d10608 as c34 } from '../descriptors/data/501.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8408 as c35 } from '../descriptors/data/375.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10621 as c36, d10622 as c37, d10623 as c38 } from '../descriptors/data/502.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d369 as d369 } from '../descriptors/data/21.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d369;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutBuyerFieldsRequest"]:c0(),["CheckoutMarketingOptIn"]:c1(),["CheckoutPromotionConfigRequest"]:c2(),["CheckoutRedirectsRequest"]:c3(),["CheckoutTaxCalculationRequest"]:c4(),["CheckoutTaxConfigRequest"]:c5(),["CheckoutTipConfigRequest"]:c6(),["CreatePaymentLinkRequest"]:c7(),["ImageInputFile"]:c8(),["ImageInputSourceURL"]:c9(),["ImageRequest"]:c10(),["InventoryRoutingSourceRequest"]:c11(),["MoneyValue"]:c12(),["OrderLineItemTaxRequest"]:c13(),["PaymentLinkCustomFieldRequest"]:c14(),["PaymentLinkCustomTextConfig"]:c15(),["PaymentLinkEventConfigRequest"]:c16(),["PaymentLinkLegalConfig"]:c17(),["PaymentLinkLineItemRequest"]:c18(),["PaymentLinkPaymentConfig"]:c19(),["PaymentLinkThemeConfig"]:c20(),["PlatformFeeMoney"]:c21(),["PlatformFeeRuleRequest"]:c22(),["SharedCodec2244"]:c23(),["SharedCodec2249"]:c24(),["SharedCodec2250"]:c25(),["SharedCodec2269"]:c26(),["SharedCodec2270"]:c27(),["SharedCodec2271"]:c28(),["SharedCodec2272"]:c29(),["SharedCodec2273"]:c30(),["SharedCodec2280"]:c31(),["SharedCodec2281"]:c32(),["SharedCodec2282"]:c33(),["SharedCodec2283"]:c34(),["SharedCodec2469"]:c35(),["SharedCodec549"]:c36(),["SharedCodec550"]:c37(),["SharedCodec551"]:c38(),["SharedCodec608"]:c39(),["SharedCodec609"]:c40(),["SharedCodec610"]:c41(),["SharedCodec799"]:c42(),["SharedCodec800"]:c43()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePaymentLinkRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

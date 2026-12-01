import { d8421 as c0, d8419 as c25, d8420 as c27 } from '../descriptors/data/376.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8540 as c1, d8541 as c7, d8547 as c10, d8543 as c11, d8544 as c12, d8548 as c18, d8539 as c20, d8545 as c38, d8546 as c39 } from '../descriptors/data/383.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8341 as c2, d8342 as c3, d8343 as c5, d8344 as c6, d8345 as c8 } from '../descriptors/data/370.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8485 as c4 } from '../descriptors/data/380.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8535 as c9, d8530 as c19, d8531 as c21, d8527 as c22, d8528 as c23, d8529 as c24, d8532 as c28, d8533 as c29, d8534 as c30 } from '../descriptors/data/382.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8350 as c13, d8353 as c15 } from '../descriptors/data/371.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d256 as c14 } from '../descriptors/data/12.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8310 as c16 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c17 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8408 as c26, d8398 as c40 } from '../descriptors/data/375.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8370 as c31, d8371 as c32, d8372 as c33, d8375 as c34, d8376 as c35, d8379 as c36, d8380 as c37 } from '../descriptors/data/373.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d256 as d256 } from '../descriptors/data/12.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d256;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CheckoutBuyerFieldsRequest"]:c1(),["CheckoutCustomTextWriteConfig"]:c2(),["CheckoutLegalConfigRequest"]:c3(),["CheckoutMarketingOptIn"]:c4(),["CheckoutPaymentConfigRequest"]:c5(),["CheckoutPrefillRequest"]:c6(),["CheckoutPromotionConfigRequest"]:c7(),["CheckoutQuickPayItemRequest"]:c8(),["CheckoutRedirectsRequest"]:c9(),["CheckoutTaxCalculationRequest"]:c10(),["CheckoutTaxConfigRequest"]:c11(),["CheckoutTipConfigRequest"]:c12(),["CreateCheckoutSessionDiscount"]:c13(),["CreateCheckoutSessionQuickPay"]:c14(),["CustomFieldRequest"]:c15(),["MetadataRequest"]:c16(),["MoneyValue"]:c17(),["OrderLineItemTaxRequest"]:c18(),["PlatformFeeMoney"]:c19(),["PlatformFeeRequest"]:c20(),["PlatformFeeRuleRequest"]:c21(),["PromotionRefInputPromotionCode"]:c22(),["PromotionRefInputPromotionID"]:c23(),["PromotionRefRequest"]:c24(),["SharedCodec2"]:c25(),["SharedCodec2469"]:c26(),["SharedCodec3"]:c27(),["SharedCodec353"]:c28(),["SharedCodec354"]:c29(),["SharedCodec355"]:c30(),["SharedCodec356"]:c31(),["SharedCodec357"]:c32(),["SharedCodec358"]:c33(),["SharedCodec361"]:c34(),["SharedCodec362"]:c35(),["SharedCodec365"]:c36(),["SharedCodec366"]:c37(),["SharedCodec799"]:c38(),["SharedCodec800"]:c39(),["ThemeConfigRequest"]:c40()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionQuickPay(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

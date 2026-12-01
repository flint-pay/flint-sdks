import { d8421 as c0, d8419 as c24, d8420 as c28 } from '../descriptors/data/376.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8540 as c1, d8541 as c7, d8542 as c9, d8547 as c10, d8543 as c11, d8544 as c12, d8539 as c19, d8537 as c25, d8538 as c26, d8549 as c29, d8550 as c30, d8545 as c41, d8546 as c42, d8551 as c43 } from '../descriptors/data/383.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8341 as c2, d8342 as c3, d8343 as c5, d8344 as c6 } from '../descriptors/data/370.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8485 as c4 } from '../descriptors/data/380.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8535 as c8, d8530 as c18, d8531 as c20, d8527 as c21, d8528 as c22, d8529 as c23, d8532 as c31, d8533 as c32, d8534 as c33 } from '../descriptors/data/382.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8350 as c13, d8353 as c15 } from '../descriptors/data/371.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d260 as c14 } from '../descriptors/data/12.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8310 as c16 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c17 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8408 as c27, d8398 as c44 } from '../descriptors/data/375.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8370 as c34, d8371 as c35, d8372 as c36, d8375 as c37, d8376 as c38 } from '../descriptors/data/373.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8384 as c39, d8385 as c40 } from '../descriptors/data/374.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d260 as d260 } from '../descriptors/data/12.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d260;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CheckoutBuyerFieldsRequest"]:c1(),["CheckoutCustomTextWriteConfig"]:c2(),["CheckoutLegalConfigRequest"]:c3(),["CheckoutMarketingOptIn"]:c4(),["CheckoutPaymentConfigRequest"]:c5(),["CheckoutPrefillRequest"]:c6(),["CheckoutPromotionConfigRequest"]:c7(),["CheckoutRedirectsRequest"]:c8(),["CheckoutSubscriptionTermsRequest"]:c9(),["CheckoutTaxCalculationRequest"]:c10(),["CheckoutTaxConfigRequest"]:c11(),["CheckoutTipConfigRequest"]:c12(),["CreateCheckoutSessionDiscount"]:c13(),["CreateCheckoutSessionSubscriptionPlan"]:c14(),["CustomFieldRequest"]:c15(),["MetadataRequest"]:c16(),["MoneyValue"]:c17(),["PlatformFeeMoney"]:c18(),["PlatformFeeRequest"]:c19(),["PlatformFeeRuleRequest"]:c20(),["PromotionRefInputPromotionCode"]:c21(),["PromotionRefInputPromotionID"]:c22(),["PromotionRefRequest"]:c23(),["SharedCodec2"]:c24(),["SharedCodec227"]:c25(),["SharedCodec228"]:c26(),["SharedCodec2469"]:c27(),["SharedCodec3"]:c28(),["SharedCodec316"]:c29(),["SharedCodec317"]:c30(),["SharedCodec353"]:c31(),["SharedCodec354"]:c32(),["SharedCodec355"]:c33(),["SharedCodec356"]:c34(),["SharedCodec357"]:c35(),["SharedCodec358"]:c36(),["SharedCodec361"]:c37(),["SharedCodec362"]:c38(),["SharedCodec370"]:c39(),["SharedCodec371"]:c40(),["SharedCodec799"]:c41(),["SharedCodec800"]:c42(),["SubscriptionPlanChangeLineItemRequest"]:c43(),["ThemeConfigRequest"]:c44()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionSubscriptionPlan(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

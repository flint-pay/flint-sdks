import { d8421 as c0, d8419 as c17, d8420 as c19 } from '../descriptors/data/376.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8540 as c1, d8541 as c7, d8544 as c9, d8539 as c15, d8545 as c30, d8546 as c31 } from '../descriptors/data/383.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8341 as c2, d8342 as c3, d8343 as c5, d8344 as c6 } from '../descriptors/data/370.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8485 as c4 } from '../descriptors/data/380.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8535 as c8, d8530 as c14, d8531 as c16, d8532 as c20, d8533 as c21, d8534 as c22 } from '../descriptors/data/382.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d254 as c10 } from '../descriptors/data/11.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8353 as c11 } from '../descriptors/data/371.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8310 as c12 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c13 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8408 as c18, d8398 as c32 } from '../descriptors/data/375.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8370 as c23, d8371 as c24, d8372 as c25, d8375 as c26, d8376 as c27, d8377 as c28, d8378 as c29 } from '../descriptors/data/373.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d254 as d254 } from '../descriptors/data/11.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d254;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CheckoutBuyerFieldsRequest"]:c1(),["CheckoutCustomTextWriteConfig"]:c2(),["CheckoutLegalConfigRequest"]:c3(),["CheckoutMarketingOptIn"]:c4(),["CheckoutPaymentConfigRequest"]:c5(),["CheckoutPrefillRequest"]:c6(),["CheckoutPromotionConfigRequest"]:c7(),["CheckoutRedirectsRequest"]:c8(),["CheckoutTipConfigRequest"]:c9(),["CreateCheckoutSessionOrder"]:c10(),["CustomFieldRequest"]:c11(),["MetadataRequest"]:c12(),["MoneyValue"]:c13(),["PlatformFeeMoney"]:c14(),["PlatformFeeRequest"]:c15(),["PlatformFeeRuleRequest"]:c16(),["SharedCodec2"]:c17(),["SharedCodec2469"]:c18(),["SharedCodec3"]:c19(),["SharedCodec353"]:c20(),["SharedCodec354"]:c21(),["SharedCodec355"]:c22(),["SharedCodec356"]:c23(),["SharedCodec357"]:c24(),["SharedCodec358"]:c25(),["SharedCodec361"]:c26(),["SharedCodec362"]:c27(),["SharedCodec363"]:c28(),["SharedCodec364"]:c29(),["SharedCodec799"]:c30(),["SharedCodec800"]:c31(),["ThemeConfigRequest"]:c32()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionOrder(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

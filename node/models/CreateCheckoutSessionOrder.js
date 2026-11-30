import { d8412 as c0, d8410 as c17, d8411 as c19 } from '../descriptors/data/376.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8531 as c1, d8532 as c7, d8535 as c9, d8530 as c15, d8536 as c30, d8537 as c31 } from '../descriptors/data/383.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8332 as c2, d8333 as c3, d8334 as c5, d8335 as c6 } from '../descriptors/data/370.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8476 as c4 } from '../descriptors/data/380.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8526 as c8, d8521 as c14, d8522 as c16, d8523 as c20, d8524 as c21, d8525 as c22 } from '../descriptors/data/382.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d254 as c10 } from '../descriptors/data/11.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8344 as c11 } from '../descriptors/data/371.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8301 as c12 } from '../descriptors/data/369.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c13 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8399 as c18, d8389 as c32 } from '../descriptors/data/375.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8361 as c23, d8362 as c24, d8363 as c25, d8366 as c26, d8367 as c27, d8368 as c28, d8369 as c29 } from '../descriptors/data/373.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d254 as d254 } from '../descriptors/data/11.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d254;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CheckoutBuyerFieldsRequest"]:c1(),["CheckoutCustomTextWriteConfig"]:c2(),["CheckoutLegalConfigRequest"]:c3(),["CheckoutMarketingOptIn"]:c4(),["CheckoutPaymentConfigRequest"]:c5(),["CheckoutPrefillRequest"]:c6(),["CheckoutPromotionConfigRequest"]:c7(),["CheckoutRedirectsRequest"]:c8(),["CheckoutTipConfigRequest"]:c9(),["CreateCheckoutSessionOrder"]:c10(),["CustomFieldRequest"]:c11(),["MetadataRequest"]:c12(),["MoneyValue"]:c13(),["PlatformFeeMoney"]:c14(),["PlatformFeeRequest"]:c15(),["PlatformFeeRuleRequest"]:c16(),["SharedCodec2"]:c17(),["SharedCodec2469"]:c18(),["SharedCodec3"]:c19(),["SharedCodec353"]:c20(),["SharedCodec354"]:c21(),["SharedCodec355"]:c22(),["SharedCodec356"]:c23(),["SharedCodec357"]:c24(),["SharedCodec358"]:c25(),["SharedCodec361"]:c26(),["SharedCodec362"]:c27(),["SharedCodec363"]:c28(),["SharedCodec364"]:c29(),["SharedCodec799"]:c30(),["SharedCodec800"]:c31(),["ThemeConfigRequest"]:c32()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionOrder(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

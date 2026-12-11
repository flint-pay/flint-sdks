import { d8747 as c0, d8745 as c4, d8746 as c8 } from '../descriptors/data/391.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9495 as c1 } from '../descriptors/data/432.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8505 as c2 } from '../descriptors/data/374.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10535 as c3, d10537 as c32 } from '../descriptors/data/493.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8864 as c5, d8865 as c6, d8876 as c21, d8877 as c22 } from '../descriptors/data/398.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8734 as c7 } from '../descriptors/data/390.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11866 as c9, d11867 as c10 } from '../descriptors/data/574.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10438 as c11, d10439 as c12, d10440 as c31 } from '../descriptors/data/487.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11843 as c13, d11844 as c14, d11847 as c27, d11848 as c28, d11849 as c29 } from '../descriptors/data/573.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8637 as c15, d8638 as c16, d8636 as c17 } from '../descriptors/data/383.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10092 as c18, d10093 as c19, d10094 as c20 } from '../descriptors/data/465.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11872 as c23, d11873 as c24, d11874 as c25, d11875 as c26 } from '../descriptors/data/575.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11901 as c30 } from '../descriptors/data/577.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8379 as c33 } from '../descriptors/data/356.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8379 as d8379 } from '../descriptors/data/356.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8379;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["DeliverySelectionRecipientRequest"]:c1(),["MoneyValue"]:c2(),["SharedCodec182"]:c3(),["SharedCodec2"]:c4(),["SharedCodec245"]:c5(),["SharedCodec246"]:c6(),["SharedCodec2599"]:c7(),["SharedCodec3"]:c8(),["SharedCodec3118"]:c9(),["SharedCodec3119"]:c10(),["SharedCodec3137"]:c11(),["SharedCodec3138"]:c12(),["SharedCodec3224"]:c13(),["SharedCodec3225"]:c14(),["SharedCodec3306"]:c15(),["SharedCodec3307"]:c16(),["SharedCodec3308"]:c17(),["SharedCodec3346"]:c18(),["SharedCodec3347"]:c19(),["SharedCodec3349"]:c20(),["SharedCodec340"]:c21(),["SharedCodec341"]:c22(),["SharedCodec3460"]:c23(),["SharedCodec3461"]:c24(),["SharedCodec3462"]:c25(),["SharedCodec3463"]:c26(),["SharedCodec660"]:c27(),["SharedCodec661"]:c28(),["SharedCodec662"]:c29(),["SubscriptionBillingScheduleUpdateRequest"]:c30(),["SubscriptionDeliveryDestinationRequest"]:c31(),["SubscriptionDeliveryRequest"]:c32(),["UpdateSubscriptionRequest"]:c33()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateSubscriptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

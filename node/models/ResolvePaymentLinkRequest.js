import { d8935 as c0, d8930 as c7, d8931 as c8, d8942 as c12, d8943 as c13, d8944 as c17 } from '../descriptors/data/401.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11169 as c1, d11170 as c3, d11173 as c4, d11165 as c9, d11180 as c10 } from '../descriptors/data/532.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8924 as c2 } from '../descriptors/data/400.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11119 as c5 } from '../descriptors/data/527.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d1930 as c6 } from '../descriptors/data/96.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11181 as c11 } from '../descriptors/data/533.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9402 as c14, d9403 as c15, d9404 as c16 } from '../descriptors/data/426.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d1930 as d1930 } from '../descriptors/data/96.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1930;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutSubscriptionTermsRequest"]:c0(),["PaymentLinkResolvePrefillRequest"]:c1(),["PlatformFeeMoney"]:c2(),["PublicCatalogModifierRequest"]:c3(),["PublicCatalogTextModifierRequest"]:c4(),["ResolvePaymentLinkLineItemModifiers"]:c5(),["ResolvePaymentLinkRequest"]:c6(),["SharedCodec264"]:c7(),["SharedCodec265"]:c8(),["SharedCodec2695"]:c9(),["SharedCodec2770"]:c10(),["SharedCodec2771"]:c11(),["SharedCodec361"]:c12(),["SharedCodec362"]:c13(),["SharedCodec553"]:c14(),["SharedCodec555"]:c15(),["SharedCodec556"]:c16(),["SubscriptionPlanChangeLineItemRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeResolvePaymentLinkRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

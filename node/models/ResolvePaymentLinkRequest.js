import { d8941 as c0, d8936 as c7, d8937 as c8, d8948 as c12, d8949 as c13, d8950 as c17 } from '../descriptors/data/402.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11175 as c1, d11176 as c3, d11179 as c4, d11171 as c9, d11186 as c10 } from '../descriptors/data/533.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8930 as c2 } from '../descriptors/data/401.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11125 as c5 } from '../descriptors/data/528.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1929 as c6 } from '../descriptors/data/96.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11187 as c11 } from '../descriptors/data/534.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9408 as c14, d9409 as c15, d9410 as c16 } from '../descriptors/data/427.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1929 as d1929 } from '../descriptors/data/96.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1929;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutSubscriptionTermsRequest"]:c0(),["PaymentLinkResolvePrefillRequest"]:c1(),["PlatformFeeMoney"]:c2(),["PublicCatalogModifierRequest"]:c3(),["PublicCatalogTextModifierRequest"]:c4(),["ResolvePaymentLinkLineItemModifiers"]:c5(),["ResolvePaymentLinkRequest"]:c6(),["SharedCodec264"]:c7(),["SharedCodec265"]:c8(),["SharedCodec2695"]:c9(),["SharedCodec2770"]:c10(),["SharedCodec2771"]:c11(),["SharedCodec361"]:c12(),["SharedCodec362"]:c13(),["SharedCodec553"]:c14(),["SharedCodec555"]:c15(),["SharedCodec556"]:c16(),["SubscriptionPlanChangeLineItemRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeResolvePaymentLinkRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

import { d8933 as c0, d8928 as c7, d8929 as c8, d8940 as c12, d8941 as c13, d8942 as c17 } from '../descriptors/data/401.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11169 as c1, d11170 as c3, d11173 as c4, d11165 as c9, d11180 as c10 } from '../descriptors/data/532.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8922 as c2 } from '../descriptors/data/400.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11119 as c5 } from '../descriptors/data/527.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1931 as c6 } from '../descriptors/data/96.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11181 as c11 } from '../descriptors/data/533.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9400 as c14, d9401 as c15, d9402 as c16 } from '../descriptors/data/426.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1931 as d1931 } from '../descriptors/data/96.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1931;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutSubscriptionTermsRequest"]:c0(),["PaymentLinkResolvePrefillRequest"]:c1(),["PlatformFeeMoney"]:c2(),["PublicCatalogModifierRequest"]:c3(),["PublicCatalogTextModifierRequest"]:c4(),["ResolvePaymentLinkLineItemModifiers"]:c5(),["ResolvePaymentLinkRequest"]:c6(),["SharedCodec264"]:c7(),["SharedCodec265"]:c8(),["SharedCodec2699"]:c9(),["SharedCodec2774"]:c10(),["SharedCodec2775"]:c11(),["SharedCodec361"]:c12(),["SharedCodec362"]:c13(),["SharedCodec553"]:c14(),["SharedCodec555"]:c15(),["SharedCodec556"]:c16(),["SubscriptionPlanChangeLineItemRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeResolvePaymentLinkRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

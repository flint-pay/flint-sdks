import { d8933 as c0, d8928 as c7, d8929 as c8, d8940 as c12, d8941 as c13, d8942 as c17 } from '../descriptors/data/401.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11167 as c1, d11168 as c3, d11171 as c4, d11163 as c9, d11178 as c10 } from '../descriptors/data/532.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8922 as c2 } from '../descriptors/data/400.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11117 as c5 } from '../descriptors/data/527.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d1931 as c6 } from '../descriptors/data/96.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11179 as c11 } from '../descriptors/data/533.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9400 as c14, d9401 as c15, d9402 as c16 } from '../descriptors/data/426.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d1931 as d1931 } from '../descriptors/data/96.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1931;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutSubscriptionTermsRequest"]:c0(),["PaymentLinkResolvePrefillRequest"]:c1(),["PlatformFeeMoney"]:c2(),["PublicCatalogModifierRequest"]:c3(),["PublicCatalogTextModifierRequest"]:c4(),["ResolvePaymentLinkLineItemModifiers"]:c5(),["ResolvePaymentLinkRequest"]:c6(),["SharedCodec264"]:c7(),["SharedCodec265"]:c8(),["SharedCodec2697"]:c9(),["SharedCodec2772"]:c10(),["SharedCodec2773"]:c11(),["SharedCodec361"]:c12(),["SharedCodec362"]:c13(),["SharedCodec553"]:c14(),["SharedCodec555"]:c15(),["SharedCodec556"]:c16(),["SubscriptionPlanChangeLineItemRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeResolvePaymentLinkRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

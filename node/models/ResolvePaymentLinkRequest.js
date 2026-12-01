import { d8542 as c0, d8537 as c7, d8538 as c8, d8549 as c12, d8550 as c13, d8551 as c17 } from '../descriptors/data/383.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10632 as c1, d10633 as c3, d10636 as c4, d10628 as c9, d10643 as c10, d10644 as c11 } from '../descriptors/data/503.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8530 as c2 } from '../descriptors/data/382.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10582 as c5 } from '../descriptors/data/498.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d1821 as c6 } from '../descriptors/data/90.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9003 as c14, d9004 as c15, d9005 as c16 } from '../descriptors/data/407.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d1821 as d1821 } from '../descriptors/data/90.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1821;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutSubscriptionTermsRequest"]:c0(),["PaymentLinkResolvePrefillRequest"]:c1(),["PlatformFeeMoney"]:c2(),["PublicCatalogModifierRequest"]:c3(),["PublicCatalogTextModifierRequest"]:c4(),["ResolvePaymentLinkLineItemModifiers"]:c5(),["ResolvePaymentLinkRequest"]:c6(),["SharedCodec227"]:c7(),["SharedCodec228"]:c8(),["SharedCodec2522"]:c9(),["SharedCodec2611"]:c10(),["SharedCodec2612"]:c11(),["SharedCodec316"]:c12(),["SharedCodec317"]:c13(),["SharedCodec502"]:c14(),["SharedCodec504"]:c15(),["SharedCodec505"]:c16(),["SubscriptionPlanChangeLineItemRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeResolvePaymentLinkRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

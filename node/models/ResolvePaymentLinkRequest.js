import { d8869 as c0, d8864 as c7, d8865 as c8, d8876 as c12, d8877 as c13, d8878 as c17 } from '../descriptors/data/398.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11089 as c1, d11090 as c3, d11093 as c4, d11085 as c9, d11100 as c10, d11101 as c11 } from '../descriptors/data/527.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8857 as c2 } from '../descriptors/data/397.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11039 as c5 } from '../descriptors/data/522.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d1913 as c6 } from '../descriptors/data/94.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9336 as c14, d9337 as c15, d9338 as c16 } from '../descriptors/data/423.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d1913 as d1913 } from '../descriptors/data/94.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1913;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutSubscriptionTermsRequest"]:c0(),["PaymentLinkResolvePrefillRequest"]:c1(),["PlatformFeeMoney"]:c2(),["PublicCatalogModifierRequest"]:c3(),["PublicCatalogTextModifierRequest"]:c4(),["ResolvePaymentLinkLineItemModifiers"]:c5(),["ResolvePaymentLinkRequest"]:c6(),["SharedCodec245"]:c7(),["SharedCodec246"]:c8(),["SharedCodec2649"]:c9(),["SharedCodec2725"]:c10(),["SharedCodec2726"]:c11(),["SharedCodec340"]:c12(),["SharedCodec341"]:c13(),["SharedCodec526"]:c14(),["SharedCodec528"]:c15(),["SharedCodec529"]:c16(),["SubscriptionPlanChangeLineItemRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeResolvePaymentLinkRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

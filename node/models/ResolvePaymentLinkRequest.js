import { d8904 as c0, d8899 as c7, d8900 as c8, d8911 as c12, d8912 as c13, d8913 as c17 } from '../descriptors/data/400.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11133 as c1, d11134 as c3, d11137 as c4, d11129 as c9, d11144 as c10, d11145 as c11 } from '../descriptors/data/530.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8893 as c2 } from '../descriptors/data/399.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11083 as c5 } from '../descriptors/data/525.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d1917 as c6 } from '../descriptors/data/95.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9371 as c14, d9372 as c15, d9373 as c16 } from '../descriptors/data/425.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d1917 as d1917 } from '../descriptors/data/95.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1917;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutSubscriptionTermsRequest"]:c0(),["PaymentLinkResolvePrefillRequest"]:c1(),["PlatformFeeMoney"]:c2(),["PublicCatalogModifierRequest"]:c3(),["PublicCatalogTextModifierRequest"]:c4(),["ResolvePaymentLinkLineItemModifiers"]:c5(),["ResolvePaymentLinkRequest"]:c6(),["SharedCodec245"]:c7(),["SharedCodec246"]:c8(),["SharedCodec2664"]:c9(),["SharedCodec2740"]:c10(),["SharedCodec2741"]:c11(),["SharedCodec342"]:c12(),["SharedCodec343"]:c13(),["SharedCodec535"]:c14(),["SharedCodec537"]:c15(),["SharedCodec538"]:c16(),["SubscriptionPlanChangeLineItemRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeResolvePaymentLinkRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

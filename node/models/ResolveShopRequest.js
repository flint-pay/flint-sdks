import { d11133 as c0, d11134 as c1, d11137 as c2, d11144 as c5, d11145 as c6 } from '../descriptors/data/530.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11789 as c3 } from '../descriptors/data/569.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d1919 as c4 } from '../descriptors/data/95.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9371 as c7, d9372 as c8, d9373 as c9 } from '../descriptors/data/425.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d1919 as d1919 } from '../descriptors/data/95.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1919;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PaymentLinkResolvePrefillRequest"]:c0(),["PublicCatalogModifierRequest"]:c1(),["PublicCatalogTextModifierRequest"]:c2(),["ResolveShopLineItemRequest"]:c3(),["ResolveShopRequest"]:c4(),["SharedCodec2740"]:c5(),["SharedCodec2741"]:c6(),["SharedCodec535"]:c7(),["SharedCodec537"]:c8(),["SharedCodec538"]:c9()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeResolveShopRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

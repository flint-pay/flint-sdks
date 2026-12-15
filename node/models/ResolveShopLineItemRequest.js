import { d11134 as c0, d11137 as c1, d11144 as c3, d11145 as c4 } from '../descriptors/data/530.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11789 as c2 } from '../descriptors/data/569.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9371 as c5, d9372 as c6, d9373 as c7 } from '../descriptors/data/425.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11789 as d11789 } from '../descriptors/data/569.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11789;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PublicCatalogModifierRequest"]:c0(),["PublicCatalogTextModifierRequest"]:c1(),["ResolveShopLineItemRequest"]:c2(),["SharedCodec2740"]:c3(),["SharedCodec2741"]:c4(),["SharedCodec535"]:c5(),["SharedCodec537"]:c6(),["SharedCodec538"]:c7()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeResolveShopLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

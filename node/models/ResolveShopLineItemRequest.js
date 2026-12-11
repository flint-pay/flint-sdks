import { d11090 as c0, d11093 as c1, d11100 as c3, d11101 as c4 } from '../descriptors/data/527.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11737 as c2 } from '../descriptors/data/566.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9336 as c5, d9337 as c6, d9338 as c7 } from '../descriptors/data/423.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11737 as d11737 } from '../descriptors/data/566.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11737;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PublicCatalogModifierRequest"]:c0(),["PublicCatalogTextModifierRequest"]:c1(),["ResolveShopLineItemRequest"]:c2(),["SharedCodec2725"]:c3(),["SharedCodec2726"]:c4(),["SharedCodec526"]:c5(),["SharedCodec528"]:c6(),["SharedCodec529"]:c7()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeResolveShopLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

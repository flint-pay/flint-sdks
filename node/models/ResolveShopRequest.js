import { d11169 as c0, d11170 as c1, d11173 as c2, d11180 as c5 } from '../descriptors/data/532.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11828 as c3 } from '../descriptors/data/571.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d1932 as c4 } from '../descriptors/data/96.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11181 as c6 } from '../descriptors/data/533.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9402 as c7, d9403 as c8, d9404 as c9 } from '../descriptors/data/426.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d1932 as d1932 } from '../descriptors/data/96.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1932;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PaymentLinkResolvePrefillRequest"]:c0(),["PublicCatalogModifierRequest"]:c1(),["PublicCatalogTextModifierRequest"]:c2(),["ResolveShopLineItemRequest"]:c3(),["ResolveShopRequest"]:c4(),["SharedCodec2770"]:c5(),["SharedCodec2771"]:c6(),["SharedCodec553"]:c7(),["SharedCodec555"]:c8(),["SharedCodec556"]:c9()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeResolveShopRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

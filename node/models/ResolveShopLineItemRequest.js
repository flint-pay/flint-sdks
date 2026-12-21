import { d11170 as c0, d11173 as c1, d11180 as c3 } from '../descriptors/data/532.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11828 as c2 } from '../descriptors/data/571.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11181 as c4 } from '../descriptors/data/533.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9402 as c5, d9403 as c6, d9404 as c7 } from '../descriptors/data/426.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11828 as d11828 } from '../descriptors/data/571.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11828;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PublicCatalogModifierRequest"]:c0(),["PublicCatalogTextModifierRequest"]:c1(),["ResolveShopLineItemRequest"]:c2(),["SharedCodec2770"]:c3(),["SharedCodec2771"]:c4(),["SharedCodec553"]:c5(),["SharedCodec555"]:c6(),["SharedCodec556"]:c7()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeResolveShopLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

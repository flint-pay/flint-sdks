import { d1842 as c0 } from '../descriptors/data/92.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11179 as c1 } from '../descriptors/data/533.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9408 as c2 } from '../descriptors/data/427.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1842 as d1842 } from '../descriptors/data/92.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1842;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PublicCatalogModifierInputCatalog"]:c0(),["PublicCatalogTextModifierRequest"]:c1(),["SharedCodec553"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePublicCatalogModifierInputCatalog(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

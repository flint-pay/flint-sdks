import { d11745 as c0, d11746 as c1 } from '../descriptors/data/568.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8321 as c2 } from '../descriptors/data/352.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8321 as d8321 } from '../descriptors/data/352.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8321;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3320"]:c0(),["SharedCodec3321"]:c1(),["TaxSettingsRequest"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeTaxSettingsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

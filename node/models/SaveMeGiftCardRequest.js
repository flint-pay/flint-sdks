import { d2059 as c0 } from '../descriptors/data/103.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10397 as c1, d10398 as c2, d10399 as c3, d10400 as c4, d10401 as c5 } from '../descriptors/data/486.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d2059 as d2059 } from '../descriptors/data/103.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d2059;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SaveMeGiftCardRequest"]:c0(),["SharedCodec3096"]:c1(),["SharedCodec3097"]:c2(),["SharedCodec3098"]:c3(),["SharedCodec3099"]:c4(),["SharedCodec3100"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSaveMeGiftCardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

import { d11470 as c0, d11473 as c1, d11474 as c2, d11475 as c3 } from '../descriptors/data/551.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9896 as c4 } from '../descriptors/data/456.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11470 as d11470 } from '../descriptors/data/551.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11470;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ReturnSourceSystemRequest"]:c0(),["SharedCodec2955"]:c1(),["SharedCodec2956"]:c2(),["SharedCodec2957"]:c3(),["SharedCodec513"]:c4()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnSourceSystemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

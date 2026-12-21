import { d9421 as c0 } from '../descriptors/data/427.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9434 as c1, d9435 as c2, d9436 as c3, d9437 as c4, d9438 as c5 } from '../descriptors/data/428.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9421 as d9421 } from '../descriptors/data/427.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9421;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryProfileOriginPolicyRequest"]:c0(),["SharedCodec1114"]:c1(),["SharedCodec1115"]:c2(),["SharedCodec1117"]:c3(),["SharedCodec1118"]:c4(),["SharedCodec1119"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryProfileOriginPolicyRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

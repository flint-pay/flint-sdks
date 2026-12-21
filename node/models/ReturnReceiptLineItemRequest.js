import { d11565 as c0, d11566 as c2, d11567 as c3, d11568 as c4, d11569 as c5, d11570 as c6, d11571 as c7 } from '../descriptors/data/557.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11581 as c1 } from '../descriptors/data/558.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11565 as d11565 } from '../descriptors/data/557.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11565;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ReturnReceiptLineItemRequest"]:c0(),["ReturnUnverifiedItem"]:c1(),["SharedCodec3034"]:c2(),["SharedCodec3035"]:c3(),["SharedCodec3036"]:c4(),["SharedCodec3041"]:c5(),["SharedCodec3042"]:c6(),["SharedCodec3043"]:c7()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnReceiptLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

import { d11571 as c0, d11572 as c2, d11573 as c3, d11574 as c4, d11575 as c5, d11576 as c6, d11577 as c7 } from '../descriptors/data/558.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11587 as c1 } from '../descriptors/data/559.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11571 as d11571 } from '../descriptors/data/558.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11571;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ReturnReceiptLineItemRequest"]:c0(),["ReturnUnverifiedItem"]:c1(),["SharedCodec3034"]:c2(),["SharedCodec3035"]:c3(),["SharedCodec3036"]:c4(),["SharedCodec3041"]:c5(),["SharedCodec3042"]:c6(),["SharedCodec3043"]:c7()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnReceiptLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

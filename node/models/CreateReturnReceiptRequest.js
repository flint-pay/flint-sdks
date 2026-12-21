import { d434 as c0 } from '../descriptors/data/25.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11571 as c1, d11572 as c7, d11573 as c8, d11574 as c9, d11575 as c10, d11576 as c11, d11577 as c12 } from '../descriptors/data/558.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11476 as c2, d11479 as c4, d11480 as c5, d11481 as c6 } from '../descriptors/data/552.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11587 as c3 } from '../descriptors/data/559.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9902 as c13 } from '../descriptors/data/457.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d434 as d434 } from '../descriptors/data/25.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d434;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnReceiptRequest"]:c0(),["ReturnReceiptLineItemRequest"]:c1(),["ReturnSourceSystemRequest"]:c2(),["ReturnUnverifiedItem"]:c3(),["SharedCodec2955"]:c4(),["SharedCodec2956"]:c5(),["SharedCodec2957"]:c6(),["SharedCodec3034"]:c7(),["SharedCodec3035"]:c8(),["SharedCodec3036"]:c9(),["SharedCodec3041"]:c10(),["SharedCodec3042"]:c11(),["SharedCodec3043"]:c12(),["SharedCodec513"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnReceiptRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

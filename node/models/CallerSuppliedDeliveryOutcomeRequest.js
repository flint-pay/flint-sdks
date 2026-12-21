import { d9453 as c0, d9457 as c1, d9458 as c4, d9459 as c5, d9460 as c6, d9461 as c7, d9462 as c8, d9463 as c9, d9464 as c10, d9465 as c11 } from '../descriptors/data/430.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c2 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9475 as c3, d9466 as c12, d9467 as c13 } from '../descriptors/data/431.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9453 as d9453 } from '../descriptors/data/430.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9453;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CallerSuppliedDeliveryOutcomeRequest"]:c0(),["DeliveryWindowRequest"]:c1(),["MoneyValue"]:c2(),["SharedCodec229"]:c3(),["SharedCodec230"]:c4(),["SharedCodec231"]:c5(),["SharedCodec232"]:c6(),["SharedCodec233"]:c7(),["SharedCodec234"]:c8(),["SharedCodec235"]:c9(),["SharedCodec236"]:c10(),["SharedCodec237"]:c11(),["SharedCodec238"]:c12(),["SharedCodec239"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCallerSuppliedDeliveryOutcomeRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

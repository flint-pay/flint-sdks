import { d9447 as c0, d9451 as c1, d9452 as c4, d9453 as c5, d9454 as c6, d9455 as c7, d9456 as c8, d9457 as c9, d9458 as c10, d9459 as c11 } from '../descriptors/data/429.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c2 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9469 as c3, d9460 as c12, d9461 as c13 } from '../descriptors/data/430.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9447 as d9447 } from '../descriptors/data/429.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9447;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CallerSuppliedDeliveryOutcomeRequest"]:c0(),["DeliveryWindowRequest"]:c1(),["MoneyValue"]:c2(),["SharedCodec229"]:c3(),["SharedCodec230"]:c4(),["SharedCodec231"]:c5(),["SharedCodec232"]:c6(),["SharedCodec233"]:c7(),["SharedCodec234"]:c8(),["SharedCodec235"]:c9(),["SharedCodec236"]:c10(),["SharedCodec237"]:c11(),["SharedCodec238"]:c12(),["SharedCodec239"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCallerSuppliedDeliveryOutcomeRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

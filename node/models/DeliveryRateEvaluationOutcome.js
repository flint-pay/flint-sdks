import { d727 as c0 } from '../descriptors/data/41.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d734 as c1 } from '../descriptors/data/42.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8505 as c2 } from '../descriptors/data/374.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d2141 as c3, d2143 as c4, d2144 as c5, d2145 as c6, d2146 as c7, d2147 as c8 } from '../descriptors/data/105.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9389 as c9 } from '../descriptors/data/426.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9391 as c10, d9392 as c11, d9395 as c12 } from '../descriptors/data/427.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d727 as d727 } from '../descriptors/data/41.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d727;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryRateEvaluationOutcome"]:c0(),["DeliveryRateEvaluationWindow"]:c1(),["MoneyValue"]:c2(),["SharedCodec1129"]:c3(),["SharedCodec1130"]:c4(),["SharedCodec1131"]:c5(),["SharedCodec1132"]:c6(),["SharedCodec1133"]:c7(),["SharedCodec1134"]:c8(),["SharedCodec213"]:c9(),["SharedCodec215"]:c10(),["SharedCodec216"]:c11(),["SharedCodec219"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryRateEvaluationOutcome(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

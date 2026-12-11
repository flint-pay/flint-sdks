import { d726 as c0, d727 as c1 } from '../descriptors/data/41.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d734 as c2 } from '../descriptors/data/42.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8505 as c3 } from '../descriptors/data/374.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d2141 as c4, d2143 as c5, d2144 as c6, d2145 as c7, d2146 as c8, d2147 as c9 } from '../descriptors/data/105.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9389 as c10 } from '../descriptors/data/426.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9391 as c11, d9392 as c12, d9395 as c13 } from '../descriptors/data/427.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d726 as d726 } from '../descriptors/data/41.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d726;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryRateEvaluationMethodOutcome"]:c0(),["DeliveryRateEvaluationOutcome"]:c1(),["DeliveryRateEvaluationWindow"]:c2(),["MoneyValue"]:c3(),["SharedCodec1129"]:c4(),["SharedCodec1130"]:c5(),["SharedCodec1131"]:c6(),["SharedCodec1132"]:c7(),["SharedCodec1133"]:c8(),["SharedCodec1134"]:c9(),["SharedCodec213"]:c10(),["SharedCodec215"]:c11(),["SharedCodec216"]:c12(),["SharedCodec219"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryRateEvaluationMethodOutcome(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

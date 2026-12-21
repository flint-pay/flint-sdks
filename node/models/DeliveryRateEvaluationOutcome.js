import { d737 as c0 } from '../descriptors/data/41.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d744 as c1 } from '../descriptors/data/42.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c2 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d2199 as c3, d2200 as c4, d2202 as c5, d2203 as c6, d2204 as c7 } from '../descriptors/data/107.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d2205 as c8 } from '../descriptors/data/108.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9461 as c9, d9463 as c10, d9464 as c11 } from '../descriptors/data/430.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9467 as c12 } from '../descriptors/data/431.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d737 as d737 } from '../descriptors/data/41.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d737;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryRateEvaluationOutcome"]:c0(),["DeliveryRateEvaluationWindow"]:c1(),["MoneyValue"]:c2(),["SharedCodec1158"]:c3(),["SharedCodec1159"]:c4(),["SharedCodec1160"]:c5(),["SharedCodec1161"]:c6(),["SharedCodec1162"]:c7(),["SharedCodec1163"]:c8(),["SharedCodec233"]:c9(),["SharedCodec235"]:c10(),["SharedCodec236"]:c11(),["SharedCodec239"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryRateEvaluationOutcome(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

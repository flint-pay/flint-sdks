import { d736 as c0, d737 as c1 } from '../descriptors/data/41.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d744 as c2 } from '../descriptors/data/42.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c3 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d2201 as c4, d2202 as c5, d2204 as c6, d2205 as c7, d2206 as c8, d2207 as c9 } from '../descriptors/data/108.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9453 as c10, d9455 as c11, d9456 as c12 } from '../descriptors/data/429.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9459 as c13 } from '../descriptors/data/430.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d736 as d736 } from '../descriptors/data/41.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d736;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryRateEvaluationMethodOutcome"]:c0(),["DeliveryRateEvaluationOutcome"]:c1(),["DeliveryRateEvaluationWindow"]:c2(),["MoneyValue"]:c3(),["SharedCodec1158"]:c4(),["SharedCodec1159"]:c5(),["SharedCodec1160"]:c6(),["SharedCodec1161"]:c7(),["SharedCodec1162"]:c8(),["SharedCodec1163"]:c9(),["SharedCodec233"]:c10(),["SharedCodec235"]:c11(),["SharedCodec236"]:c12(),["SharedCodec239"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryRateEvaluationMethodOutcome(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

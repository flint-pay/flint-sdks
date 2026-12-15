import { d728 as c0, d729 as c1 } from '../descriptors/data/41.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d736 as c2 } from '../descriptors/data/42.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c3 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d2160 as c4, d2161 as c5, d2162 as c6, d2163 as c7, d2164 as c8, d2165 as c9 } from '../descriptors/data/106.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9424 as c10, d9426 as c11, d9427 as c12 } from '../descriptors/data/428.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9430 as c13 } from '../descriptors/data/429.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d728 as d728 } from '../descriptors/data/41.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d728;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryRateEvaluationMethodOutcome"]:c0(),["DeliveryRateEvaluationOutcome"]:c1(),["DeliveryRateEvaluationWindow"]:c2(),["MoneyValue"]:c3(),["SharedCodec1141"]:c4(),["SharedCodec1142"]:c5(),["SharedCodec1143"]:c6(),["SharedCodec1144"]:c7(),["SharedCodec1145"]:c8(),["SharedCodec1146"]:c9(),["SharedCodec213"]:c10(),["SharedCodec215"]:c11(),["SharedCodec216"]:c12(),["SharedCodec219"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryRateEvaluationMethodOutcome(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

import { d729 as c0 } from '../descriptors/data/41.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d736 as c1 } from '../descriptors/data/42.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c2 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d2160 as c3, d2161 as c4, d2162 as c5, d2163 as c6, d2164 as c7, d2165 as c8 } from '../descriptors/data/106.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9424 as c9, d9426 as c10, d9427 as c11 } from '../descriptors/data/428.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9430 as c12 } from '../descriptors/data/429.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d729 as d729 } from '../descriptors/data/41.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d729;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryRateEvaluationOutcome"]:c0(),["DeliveryRateEvaluationWindow"]:c1(),["MoneyValue"]:c2(),["SharedCodec1141"]:c3(),["SharedCodec1142"]:c4(),["SharedCodec1143"]:c5(),["SharedCodec1144"]:c6(),["SharedCodec1145"]:c7(),["SharedCodec1146"]:c8(),["SharedCodec213"]:c9(),["SharedCodec215"]:c10(),["SharedCodec216"]:c11(),["SharedCodec219"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryRateEvaluationOutcome(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

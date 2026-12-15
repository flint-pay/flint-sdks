import { d728 as c0, d729 as c1 } from '../descriptors/data/41.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d735 as c2, d736 as c3 } from '../descriptors/data/42.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c4 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d2160 as c5, d2161 as c6, d2162 as c7, d2163 as c8, d2164 as c9, d2165 as c10 } from '../descriptors/data/106.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9424 as c11, d9426 as c12, d9427 as c13 } from '../descriptors/data/428.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9430 as c14 } from '../descriptors/data/429.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d735 as d735 } from '../descriptors/data/42.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d735;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryRateEvaluationMethodOutcome"]:c0(),["DeliveryRateEvaluationOutcome"]:c1(),["DeliveryRateEvaluationResponse"]:c2(),["DeliveryRateEvaluationWindow"]:c3(),["MoneyValue"]:c4(),["SharedCodec1141"]:c5(),["SharedCodec1142"]:c6(),["SharedCodec1143"]:c7(),["SharedCodec1144"]:c8(),["SharedCodec1145"]:c9(),["SharedCodec1146"]:c10(),["SharedCodec213"]:c11(),["SharedCodec215"]:c12(),["SharedCodec216"]:c13(),["SharedCodec219"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryRateEvaluationResponse(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

import { d736 as c0, d737 as c1 } from '../descriptors/data/41.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d743 as c2, d744 as c3 } from '../descriptors/data/42.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c4 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d2201 as c5, d2202 as c6, d2204 as c7, d2205 as c8, d2206 as c9, d2207 as c10 } from '../descriptors/data/108.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9453 as c11, d9455 as c12, d9456 as c13 } from '../descriptors/data/429.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9459 as c14 } from '../descriptors/data/430.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d743 as d743 } from '../descriptors/data/42.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d743;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryRateEvaluationMethodOutcome"]:c0(),["DeliveryRateEvaluationOutcome"]:c1(),["DeliveryRateEvaluationResponse"]:c2(),["DeliveryRateEvaluationWindow"]:c3(),["MoneyValue"]:c4(),["SharedCodec1158"]:c5(),["SharedCodec1159"]:c6(),["SharedCodec1160"]:c7(),["SharedCodec1161"]:c8(),["SharedCodec1162"]:c9(),["SharedCodec1163"]:c10(),["SharedCodec233"]:c11(),["SharedCodec235"]:c12(),["SharedCodec236"]:c13(),["SharedCodec239"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryRateEvaluationResponse(value) { return modelFromCodec(value, {...codec(), constraints: true}); }

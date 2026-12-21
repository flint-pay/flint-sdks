import { d737 as c0 } from '../descriptors/data/41.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d744 as c1 } from '../descriptors/data/42.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c2 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d2201 as c3, d2202 as c4, d2204 as c5, d2205 as c6, d2206 as c7, d2207 as c8 } from '../descriptors/data/108.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9453 as c9, d9455 as c10, d9456 as c11 } from '../descriptors/data/429.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9459 as c12 } from '../descriptors/data/430.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d737 as d737 } from '../descriptors/data/41.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d737;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryRateEvaluationOutcome"]:c0(),["DeliveryRateEvaluationWindow"]:c1(),["MoneyValue"]:c2(),["SharedCodec1158"]:c3(),["SharedCodec1159"]:c4(),["SharedCodec1160"]:c5(),["SharedCodec1161"]:c6(),["SharedCodec1162"]:c7(),["SharedCodec1163"]:c8(),["SharedCodec233"]:c9(),["SharedCodec235"]:c10(),["SharedCodec236"]:c11(),["SharedCodec239"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryRateEvaluationOutcome(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
